import { allAssessments } from "./assessments";

export const generalEnquiries = [
  "General enquiry",
  "Cybersecurity and readiness",
  "Microsoft 365 and cloud",
  "Networks and premises",
  "Technical audit",
  "AI and automation",
] as const;

export const enquiryBySlug = {
  microsoft: generalEnquiries[2],
  unifi: generalEnquiries[3],
  audits: generalEnquiries[4],
  security: generalEnquiries[1],
  ai: generalEnquiries[5],
};

export const enquiryServices = [...generalEnquiries, ...allAssessments.map(({ title }) => title)];
