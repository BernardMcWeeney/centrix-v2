import { assessments } from "./assessments";

interface NavLink {
  label: string;
  href: string;
  target?: string;
}

interface NavColumn {
  label: string;
  links: NavLink[];
}

interface NavGroup {
  label: string;
  href: string;
  description: string;
  overview: string;
  icon: string;
  tone: "microsoft" | "networking" | "security" | "ai";
  columns: NavColumn[];
}

const link = (label: string, href: string): NavLink => ({ label, href });
const offer = (id: string): NavLink => {
  const match = assessments.find((assessment) => assessment.id === id);
  if (!match) throw new Error(`Unknown assessment for navigation: ${id}`);
  return link(match.title, match.href);
};

export const megaNavigation: NavGroup[] = [
  {
    label: "Assessments",
    href: "/audits/",
    description: "Benchmark your controls, find weaknesses and get a clear plan for what to fix first.",
    overview: "All assessments",
    icon: "ph:clipboard-text",
    tone: "security",
    columns: [
      { label: "Microsoft & Azure", links: [offer("microsoft-365"), offer("azure"), offer("copilot")] },
      { label: "Networks", links: [offer("unifi"), offer("business-network"), offer("meraki")] },
      { label: "Security & technology", links: [offer("cybersecurity"), offer("website"), offer("complete-technology"), link("Sample assessment report", "/sample-assessment-report/")] },
    ],
  },
  {
    label: "Microsoft & Azure",
    href: "/microsoft/",
    description: "Plan, secure and manage Microsoft cloud, identity and devices.",
    overview: "Microsoft & Azure overview",
    icon: "ph:cloud",
    tone: "microsoft",
    columns: [
      {
        label: "Cloud & workplace",
        links: [
          link("Microsoft 365", "/services/microsoft-365/"),
          link("Microsoft Azure", "/azure/"),
          link("SharePoint & collaboration", "/sharepoint-consultancy/"),
          link("Cloud migration", "/services/microsoft-365/cloud-migration/"),
        ],
      },
      {
        label: "Identity & endpoints",
        links: [
          link("Entra ID & identity", "/services/identity/"),
          link("Intune & endpoint management", "/services/intune/"),
          link("Microsoft Defender", "/services/microsoft-365/defender-security-assessment/"),
        ],
      },
      {
        label: "Optimisation & adoption",
        links: [link("Licensing & cost optimisation", "/microsoft-licensing-optimisation/"), offer("microsoft-365"), offer("azure"), offer("copilot")],
      },
    ],
  },
  {
    label: "UniFi & Networking",
    href: "/networks/",
    description: "Design, install and support Ubiquiti UniFi networks across Ireland. Get help with existing Meraki and mixed environments too.",
    overview: "View UniFi and networking",
    icon: "ph:share-network",
    tone: "networking",
    columns: [
      {
        label: "Ubiquiti UniFi",
        links: [
          link("UniFi design and installation", "/unifi-installer-ireland/"),
          offer("unifi"),
          link("UniFi Wi-Fi installation", "/unifi-wifi-installation-ireland/"),
          link("UniFi network support", "/unifi-network-support-ireland/"),
          link("UniFi Protect CCTV", "/unifi-protect-cctv-ireland/"),
        ],
      },
      {
        label: "Network infrastructure",
        links: [
          link("Network design and installation", "/services/networking/business-networking/"),
          link("Business Wi-Fi", "/services/networking/business-wifi/"),
          link("Firewalls and VPN", "/services/networking/vpn-remote-access/"),
          link("Backup connectivity and resilience", "/services/networking/backup-resilience/"),
        ],
      },
      {
        label: "Other platforms and services",
        links: [
          offer("business-network"),
          link("Cisco Meraki consultancy", "/cisco-meraki/"),
          link("VoIP and business phones", "/services/networking/voip-business-phones/"),
        ],
      },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions/",
    description: "Choose the work that fits your situation, from exposure and resilience to implementation and ongoing ownership.",
    overview: "Explore solutions",
    icon: "ph:wrench",
    tone: "microsoft",
    columns: [
      {
        label: "Reduce risk",
        links: [
          link("Cybersecurity and readiness", "/security/"),
          link("NIS2 and GDPR readiness", "/services/security/nis2-gdpr-readiness/"),
          link("Incident response readiness", "/services/incident-response/"),
        ],
      },
      {
        label: "Deliver a change",
        links: [
          link("Centrix Projects", "/technology-projects/"),
          link("AI and business automation", "/ai/"),
          offer("copilot"),
        ],
      },
      {
        label: "Keep things running",
        links: [
          link("Centrix Care", "/managed-it/"),
          link("Managed security", "/services/managed-security/"),
          link("Business continuity and resilience", "/services/networking/backup-resilience/"),
        ],
      },
    ],
  },
  {
    label: "Company",
    href: "/about/",
    description: "Meet Centrix and see how we deliver Microsoft, UniFi and assessment work for organisations across Ireland.",
    overview: "About Centrix",
    icon: "ph:briefcase",
    tone: "ai",
    columns: [
      { label: "Centrix", links: [link("How we work", "/how-we-work/"), link("Case studies", "/case-studies/")] },
      { label: "Learn and explore", links: [link("Insights", "/news/"), link("Resources", "/resources/"), link("Sample assessment report", "/sample-assessment-report/")] },
      { label: "Get in touch", links: [link("Contact", "/contact/"), link("Book an assessment", "/contact/?service=audits")] },
    ],
  },
];

export const bookingHref = "/contact/?service=audits";
