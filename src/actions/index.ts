import { ActionError, defineAction } from "astro:actions";
import { z } from "astro/zod";
import { env } from "cloudflare:workers";
import { escapeHtmlAttr } from "emdash/page";
import { centrixInbox, centrixSender, enquiryServices } from "../config/email.mjs";

export const server = {
  sendEnquiry: defineAction({
    accept: "form",
    input: z.object({
      name: z.string().trim().min(1).max(100),
      email: z.email().max(200),
      organisation: z.string().trim().max(120).optional(),
      service: z.enum(enquiryServices),
      message: z.string().trim().min(1).max(1200),
    }),
    handler: async (input, { request }) => {
      if (request.headers.get("Origin") !== new URL(request.url).origin) {
        throw new ActionError({
          code: "FORBIDDEN",
          message: "Open the Centrix contact page to send an enquiry.",
        });
      }

      const key = request.headers.get("CF-Connecting-IP") ?? "unknown";
      const { success } = await env.CONTACT_RATE_LIMIT.limit({ key });
      if (!success) {
        throw new ActionError({
          code: "TOO_MANY_REQUESTS",
          message: "Please wait a minute before sending another enquiry.",
        });
      }

      const text = [
        `Name: ${input.name}`,
        `Work email: ${input.email}`,
        `Organisation: ${input.organisation || "—"}`,
        `Service: ${input.service}`,
        "",
        input.message,
      ].join("\n");

      try {
        await env.EMAIL.send({
          from: centrixSender,
          to: centrixInbox,
          replyTo: input.email,
          subject: `Centrix website enquiry: ${input.service}`,
          text,
          html: `<pre style="white-space:pre-wrap;font:inherit">${escapeHtmlAttr(text)}</pre>`,
        });
      } catch (error) {
        const code = error instanceof Error && "code" in error ? error.code : "UNKNOWN";
        console.error("Centrix enquiry delivery failed", { code });
        throw new ActionError({
          code: "SERVICE_UNAVAILABLE",
          message: "We couldn’t send your enquiry. Please try again or email hello@centrix.ie.",
        });
      }
    },
  }),
};
