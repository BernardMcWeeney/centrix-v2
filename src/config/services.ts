import { getMenu, sanitizeHref } from "emdash";

interface ServiceLink {
  label: string;
  href: string;
  description?: string;
  target?: string;
}

export interface ServiceGroup {
  id: string;
  label: string;
  navLabel: string;
  href: string;
  description: string;
  icon: string;
  featured: ServiceLink[];
  specialist: ServiceLink[];
}

function link(label: string, href: string, description: string): ServiceLink {
  return { label, href, description };
}

export const serviceGroups: ServiceGroup[] = [
  {
    id: "microsoft",
    label: "Microsoft & cloud",
    navLabel: "Microsoft",
    href: "/microsoft/",
    description: "Secure the accounts, devices and cloud platforms your teams use every day.",
    icon: "ph:cloud",
    featured: [
      link("Microsoft 365 security", "/services/microsoft-365/", "Strengthen email, collaboration, identity and data protection across your Microsoft tenant."),
      link("Microsoft 365 security assessment", "/services/microsoft-365/security-assessment/", "Review your tenant settings and get a prioritised remediation plan."),
      link("Microsoft 365 cloud migration", "/services/microsoft-365/cloud-migration/", "Plan the move of mail, files and identities with a tested cutover."),
      link("Identity, SSO & MFA", "/services/identity/", "Set up single sign-on, authentication and conditional access with Microsoft Entra ID."),
      link("Microsoft Intune", "/services/intune/", "Bring device configuration, compliance and endpoint management into one place."),
      link("Google Workspace & alternatives", "/services/google-workspace/", "Review, secure or migrate your organisation’s collaboration platform."),
    ],
    specialist: [
      link("Defender security assessment", "/services/microsoft-365/defender-security-assessment/", "Review endpoint protection, alerts and Microsoft Defender coverage."),
      link("Entra ID security assessment", "/services/microsoft-365/entra-id-security-assessment/", "Review identity risks, privileged access and conditional access policies."),
      link("Intune security assessment", "/services/microsoft-365/intune-security-assessment/", "Check endpoint security baselines and device compliance in Intune."),
      link("Intune setup & rollout", "/services/intune/intune-setup/", "Enrol devices and roll out policies with a documented deployment plan."),
      link("Zero Trust & device controls", "/services/intune/zero-trust/", "Use device health, identity and risk to make access decisions."),
    ],
  },
  {
    id: "networking",
    label: "Networking & infrastructure",
    navLabel: "Networking",
    href: "/networks/",
    description: "Design and support the connections that keep your premises running.",
    icon: "ph:share-network",
    featured: [
      link("Business networking", "/services/networking/business-networking/", "Design and support routing, switching and segmented networks across your sites."),
      link("UniFi installation in Ireland", "/unifi-installer-ireland/", "Plan and install a Ubiquiti UniFi network for your premises."),
      link("Business Wi-Fi", "/services/networking/business-wifi/", "Plan wireless coverage, secure guest access and reliable roaming."),
      link("VPN & secure remote access", "/services/networking/vpn-remote-access/", "Give people and sites secure, managed access to the systems they need."),
      link("VoIP & business phones", "/services/networking/voip-business-phones/", "Plan reliable calling, call routing and a move from legacy phone systems."),
      link("CCTV & IP cameras", "/services/networking/cctv-ip-cameras/", "Design and deploy business camera systems with secure recording and access."),
    ],
    specialist: [
      link("Networking & resilience", "/services/networking/", "Review your network design, equipment, internet connections and operational risks."),
      link("Backup & resilience", "/services/networking/backup-resilience/", "Prepare for outages with backup connectivity, power and recovery planning."),
      link("UniFi networks & devices", "/services/networking/unifi/", "Choose and configure Ubiquiti gateways, switches, Wi-Fi and cameras."),
      link("UniFi network audit", "/unifi-network-audit/", "Assess an existing UniFi deployment and prioritise improvements."),
      link("UniFi network support in Ireland", "/unifi-network-support-ireland/", "Troubleshoot, maintain or upgrade an existing UniFi network."),
      link("Ubiquiti UniFi consultancy", "/ubiquiti-unifi-consultant-ireland/", "Get help planning a new deployment or reviewing a proposed design."),
      link("UniFi Wi-Fi installation", "/unifi-wifi-installation-ireland/", "Survey, plan and install wireless coverage for your business."),
      link("UniFi Protect CCTV", "/unifi-protect-cctv-ireland/", "Plan UniFi Protect cameras, recording, retention and access."),
      link("UniFi for churches & community centres", "/unifi-for-churches-and-community-centres/", "Plan wireless coverage, guest access and cameras for shared venues."),
      link("UniFi for hotels", "/unifi-for-hotels/", "Design reliable guest and operational networks for hospitality premises."),
      link("UniFi for small businesses", "/unifi-for-small-business/", "Build a manageable network for an office, shop or small site."),
    ],
  },
  {
    id: "security",
    label: "Cybersecurity",
    navLabel: "Security",
    href: "/security/",
    description: "Find and reduce risk, improve technical controls and prepare for incidents.",
    icon: "ph:shield-check",
    featured: [
      link("Managed security", "/services/managed-security/", "Maintain and improve security controls across endpoints, cloud services and networks."),
      link("NIS2 & GDPR readiness", "/services/security/nis2-gdpr-readiness/", "Review technical controls, evidence and priorities for compliance readiness."),
      link("Incident response readiness", "/services/incident-response/", "Prepare response plans, escalation paths and recovery priorities."),
      link("Web application security", "/services/web-security/", "Protect public websites and applications with traffic, access and delivery controls."),
      link("Configuration reviews", "/services/configuration-reviews/", "Identify risky settings and gaps in your existing systems."),
    ],
    specialist: [],
  },
  {
    id: "ai",
    label: "AI & automation",
    navLabel: "AI",
    href: "/ai/",
    description: "Adopt AI with a clear use case, suitable controls and a plan for rollout.",
    icon: "ph:sparkle",
    featured: [
      link("AI advisory & adoption", "/services/ai-services/", "Plan practical uses of Copilot, Claude, ChatGPT and automation for your teams."),
      link("Microsoft Copilot readiness", "/services/ai-services/copilot-readiness/", "Review permissions, data exposure and controls before deployment."),
      link("AI strategy & governance", "/services/ai-services/ai-strategy/", "Set priorities, ownership and rules for safe AI adoption."),
      link("Business AI automation", "/services/ai-services/business-ai-automation/", "Identify repeatable tasks and pilot automation with clear approval steps."),
    ],
    specialist: [],
  },
];

export async function getServiceGroups(): Promise<ServiceGroup[]> {
  const menu = await getMenu("service_catalogue");
  if (!menu?.items.length) return serviceGroups;

  const configured = new Map<string, ServiceGroup>();
  for (const section of menu.items) {
    const group = serviceGroups.find(({ href }) => samePath(href, section.url));
    if (!group || !section.children.length) continue;

    const links = [...group.featured, ...group.specialist];
    const featured: ServiceLink[] = [];
    const specialist: ServiceLink[] = [];
    for (const item of section.children) {
      const href = sanitizeHref(item.url);
      if (!href) continue;
      const description = links.find((service) => samePath(service.href, href))?.description;
      const list = item.cssClasses?.split(/\s+/).includes("specialist") ? specialist : featured;
      list.push({ label: item.label, href, description, target: item.target });
    }
    if (featured.length || specialist.length) {
      configured.set(group.id, { ...group, label: section.label, featured, specialist });
    }
  }
  return [...configured.values(), ...serviceGroups.filter((group) => !configured.has(group.id))];
}

function samePath(first: string, second: string) {
  return first.replace(/\/$/, "") === second.replace(/\/$/, "");
}

export function practiceFor(groups: ServiceGroup[], path: string) {
  return groups.find((group) =>
    samePath(group.href, path) || [...group.featured, ...group.specialist].some((service) => samePath(service.href, path)),
  );
}

export const assessmentLinks = [
  { label: "Microsoft 365 security assessment", href: "/services/microsoft-365/security-assessment/", icon: "ph:cloud" },
  { label: "UniFi network audit", href: "/unifi-network-audit/", icon: "ph:share-network" },
  { label: "NIS2 & GDPR readiness", href: "/services/security/nis2-gdpr-readiness/", icon: "ph:shield-check" },
];
