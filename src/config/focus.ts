export const featuredCases = [
  { slug: "greenberry", name: "Greenberry", category: "UniFi", image: "/images/centrix-case-networking.webp", logo: { src: "/logos/clients/greenberry.svg", width: 32, height: 32 } },
  { slug: "city-of-dublin-etb", name: "City of Dublin ETB", category: "Microsoft 365", image: "/images/centrix-case-microsoft.webp", logo: { src: "/logos/clients/cdetb.webp", width: 120, height: 109 } },
  { slug: "susi", name: "SUSI", category: "Microsoft 365", image: "/images/centrix-case-microsoft.webp", logo: { src: "/logos/clients/susi.webp", width: 157, height: 104 } },
  { slug: "national-childrens-hospital-school", name: "National Children’s Hospital School", category: "Network audit", image: "/images/centrix-case-networking.webp" },
  { slug: "solas", name: "SOLAS", category: "Website audit", image: "/images/centrix-case-security.webp", logo: { src: "/logos/clients/solas.webp", width: 220, height: 97 } },
] as const;

export const homepageProjects: Record<string, { title: string; description: string }> = {
  "city-of-dublin-etb": {
    title: "Microsoft 365 security assessment",
    description: "A Microsoft 365 security audit with consultancy on the findings and priorities for the IT team.",
  },
  greenberry: {
    title: "UniFi network setup and assessment",
    description: "A UniFi deployment paired with an assessment of how the network was set up and supported.",
  },
  solas: {
    title: "Website security audits",
    description: "Technical assessments of public-facing websites and the controls that support them.",
  },
};

export const exampleCaseSlugs = new Set(["ai-introduction", "microsoft-cloud", "networking-premises", "security-readiness"]);

type CardTone = "microsoft" | "networking" | "security" | "ai";
type CardLink = readonly [label: string, href: string];

export interface FocusCard {
  title: string;
  description: string;
  icon: string;
  tone: CardTone;
  links: readonly CardLink[];
}

interface Photo {
  src: string;
  small?: { src: string; width: number };
  width: number;
  height: number;
}

interface FocusPage {
  label: string;
  title: string;
  summary: string;
  previousTitles?: string[];
  photo?: Photo;
  image?: string;
  heroLinks?: readonly CardLink[];
  cards?: readonly FocusCard[];
  cardTitle?: string;
  caseSlug?: string;
}

export const campusPhoto: Photo = {
  src: "/images/centrix-business-campus.webp",
  small: { src: "/images/centrix-business-campus-small.webp", width: 800 },
  width: 1600,
  height: 900,
};
const cloudPhoto: Photo = {
  src: "/images/centrix-infrastructure.webp",
  small: { src: "/images/centrix-infrastructure-small.webp", width: 720 },
  width: 1400,
  height: 933,
};
const networkPhoto: Photo = { src: "/images/centrix-case-networking.webp", width: 724, height: 446 };
const reviewImage = "/images/centrix-case-security.webp";

const card = (title: string, description: string, icon: string, tone: CardTone, ...links: CardLink[]): FocusCard =>
  ({ title, description, icon: `ph:${icon}`, tone, links });

export const focusPages: Record<string, FocusPage> = {
  "/microsoft/": {
    label: "Microsoft & Azure",
    title: "Microsoft cloud with a clear plan.",
    previousTitles: ["Move to Microsoft, secure it properly, and manage it with confidence.", "Microsoft 365, secured and under control."],
    summary: "Secure Microsoft 365, manage user access and devices, and keep Azure costs under control. Get a clear plan for what to change and how to roll it out.",
    photo: cloudPhoto,
    heroLinks: [
      ["Microsoft 365 security audit", "/services/microsoft-365/security-assessment/"],
      ["Azure infrastructure and cost audit", "/azure-infrastructure-audit/"],
      ["Microsoft 365 cloud migration", "/services/microsoft-365/cloud-migration/"],
    ],
    cardTitle: "Explore Microsoft products and services",
    cards: [
      card("Microsoft 365 & collaboration", "Move email and files with a clear plan. Organise SharePoint and permissions around how your teams work.", "cloud", "microsoft",
        ["Microsoft 365 security", "/services/microsoft-365/"],
        ["SharePoint and collaboration", "/sharepoint-consultancy/"],
        ["Cloud migration", "/services/microsoft-365/cloud-migration/"]),
      card("Identity & endpoints", "Manage access, device compliance and protection with Entra ID, Intune and Defender.", "devices", "networking",
        ["Entra ID and identity", "/services/identity/"],
        ["Intune and endpoint management", "/services/intune/"],
        ["Microsoft Defender", "/services/microsoft-365/defender-security-assessment/"]),
      card("Azure & cloud costs", "Understand how Azure resources, resilience and spend map to the workloads you rely on.", "hard-drives", "security",
        ["Microsoft Azure consultancy", "/azure/"],
        ["Azure infrastructure and cost audit", "/azure-infrastructure-audit/"],
        ["Microsoft licensing and cost optimisation", "/microsoft-licensing-optimisation/"]),
      card("Tenant security & AI readiness", "Find gaps in your Microsoft 365 security and prepare permissions and data before rolling out Copilot.", "shield-check", "ai",
        ["Microsoft 365 security audit", "/services/microsoft-365/security-assessment/"],
        ["AI and Copilot readiness", "/services/ai-services/copilot-readiness/"]),
    ],
    caseSlug: "city-of-dublin-etb",
  },
  "/unifi-installer-ireland/": {
    label: "Ubiquiti UniFi",
    title: "UniFi networks built for real premises.",
    previousTitles: ["UniFi networks designed, installed and supported in Ireland."],
    summary: "Plan Wi-Fi coverage, switching and secure guest access before installation. Get a UniFi network your team can monitor, maintain and expand.",
    image: networkPhoto.src,
    cards: [
      card("Design & installation", "Plan coverage, gateways and switching around your building and daily traffic.", "wifi-high", "networking",
        ["UniFi Wi-Fi installation", "/unifi-wifi-installation-ireland/"],
        ["Switching, VLANs and gateways", "/services/networking/unifi/"]),
      card("Audit & ongoing support", "Review coverage, configuration and security on an existing network, then agree who handles changes.", "clipboard-text", "microsoft",
        ["UniFi network audit", "/unifi-network-audit/"],
        ["UniFi network support", "/unifi-network-support-ireland/"]),
      card("Cameras & recording", "Plan camera coverage, recording, retention and access for your premises.", "video-camera", "ai",
        ["UniFi Protect CCTV", "/unifi-protect-cctv-ireland/"]),
    ],
    caseSlug: "greenberry",
  },
  "/networks/": {
    label: "UniFi & Networking",
    title: "UniFi networks built around how you work.",
    previousTitles: ["Does your business need more than Wi-Fi from its network?", "Networks built around how you work."],
    summary: "Get reliable Wi-Fi, switching and segmentation across your sites. We design and support UniFi networks and improve existing Cisco Meraki or mixed setups.",
    photo: networkPhoto,
    heroLinks: [
      ["Ubiquiti UniFi installation", "/unifi-installer-ireland/"],
      ["UniFi network audit", "/unifi-network-audit/"],
      ["UniFi network support", "/unifi-network-support-ireland/"],
    ],
    cardTitle: "Explore UniFi and networking services",
    cards: [
      card("UniFi design & installation", "Build UniFi Wi-Fi, switching and gateway configurations around your building, users and equipment.", "wifi-high", "networking",
        ["UniFi installation in Ireland", "/unifi-installer-ireland/"],
        ["UniFi Wi-Fi installation", "/unifi-wifi-installation-ireland/"],
        ["UniFi switches, gateways and VLANs", "/services/networking/unifi/"]),
      card("UniFi audits & support", "Find what is limiting an existing UniFi network. Document the setup and give your team a plan for what to improve.", "clipboard-text", "microsoft",
        ["UniFi network audit", "/unifi-network-audit/"],
        ["UniFi network support", "/unifi-network-support-ireland/"],
        ["UniFi consultancy", "/ubiquiti-unifi-consultant-ireland/"]),
      card("Secure premises & connectivity", "Keep staff, guests and equipment on appropriate network segments. Plan cameras and backup internet with the same care.", "video-camera", "ai",
        ["UniFi Protect cameras", "/unifi-protect-cctv-ireland/"],
        ["Firewalls and VPN", "/services/networking/vpn-remote-access/"],
        ["Backup connectivity and resilience", "/services/networking/backup-resilience/"]),
      card("Business networks & other platforms", "Improve existing infrastructure with a review of topology, coverage, equipment and documentation across sites.", "share-network", "security",
        ["Business network audit", "/business-network-audit/"],
        ["Network design and installation", "/services/networking/business-networking/"],
        ["Cisco Meraki consultancy", "/cisco-meraki/"]),
    ],
    caseSlug: "greenberry",
  },
  "/azure/": {
    label: "Microsoft Azure",
    title: "Microsoft Azure consultancy",
    previousTitles: ["Microsoft Azure consultancy in Ireland."],
    summary: "Design, secure or improve Azure workloads. Get a plan for access, reliability and spending before you migrate or change what’s already running.",
    image: cloudPhoto.small?.src,
    cards: [
      card("Understand your Azure estate", "Review resource usage, architecture, access, costs and resilience.", "cloud", "microsoft",
        ["Azure infrastructure and cost audit", "/azure-infrastructure-audit/"],
        ["Entra ID and access", "/services/identity/"]),
      card("Plan the changes", "Turn the findings into practical work with agreed owners, tests and a handover.", "wrench", "networking",
        ["Centrix Projects", "/technology-projects/"],
        ["Microsoft licensing and cost optimisation", "/microsoft-licensing-optimisation/"]),
    ],
  },
  "/cisco-meraki/": {
    label: "Cisco Meraki",
    title: "Cisco Meraki networking consultancy",
    previousTitles: ["Cisco Meraki networking consultancy in Ireland."],
    summary: "Find coverage, security or configuration gaps in your Meraki network. Plan upgrades to switches, access points and gateways around the sites you operate.",
    image: networkPhoto.src,
    cards: [
      card("Review an existing network", "Assess dashboard access, licensing, configuration and failover.", "clipboard-text", "microsoft",
        ["Cisco Meraki network audit", "/meraki-network-audit/"]),
      card("Design or support a rollout", "Plan coverage, segmentation and maintenance for the premises you operate.", "share-network", "networking",
        ["Network design and installation", "/services/networking/business-networking/"],
        ["Centrix Care", "/managed-it/"]),
    ],
  },
  "/audits/": {
    label: "Centrix Assessments",
    title: "IT audits that find the gaps.",
    previousTitles: ["Know what’s exposed. Know what to fix.", "Independent technology assessments in Ireland.", "Independent IT audits in Ireland."],
    summary: "Benchmark your Microsoft 365, Azure, networks and security against agreed controls. Find weaknesses, understand their impact and get a prioritised plan to fix them.",
    photo: { src: reviewImage, width: 724, height: 446 },
    heroLinks: [
      ["Microsoft 365 security audit", "/services/microsoft-365/security-assessment/"],
      ["UniFi network audit", "/unifi-network-audit/"],
      ["Complete business technology audit", "/complete-technology-audit/"],
    ],
  },
  "/solutions/": {
    label: "Centrix solutions",
    title: "Solve the IT problem in front of you.",
    summary: "Reduce security risk, introduce AI with clear controls, deliver a technical change or bring in ongoing support. Start with the problem your team needs to solve.",
    photo: campusPhoto,
    cardTitle: "Find the right solution",
    cards: [
      card("Reduce security risk", "See where your controls need attention and work out who should own the response.", "shield-check", "security",
        ["Cybersecurity and readiness", "/security/"],
        ["Cybersecurity posture assessment", "/cybersecurity-posture-assessment/"],
        ["NIS2 and GDPR readiness", "/services/security/nis2-gdpr-readiness/"]),
      card("Introduce AI & automation", "Choose a useful pilot and put practical rules around access, data and human review.", "sparkle", "ai",
        ["AI and business automation", "/ai/"],
        ["AI and Copilot readiness", "/services/ai-services/copilot-readiness/"],
        ["Business process automation", "/services/ai-services/business-ai-automation/"]),
      card("Deliver a technical change", "Plan the migration, network installation or remediation with a clear scope, tests and a documented handover.", "wrench", "microsoft",
        ["Centrix Projects", "/technology-projects/"],
        ["Microsoft 365 cloud migration", "/services/microsoft-365/cloud-migration/"],
        ["UniFi design and installation", "/unifi-installer-ireland/"]),
      card("Keep systems running", "Agree day-to-day ownership, escalation, maintenance and what to do when a connection or service fails.", "lifebuoy", "networking",
        ["Centrix Care", "/managed-it/"],
        ["Managed security", "/services/managed-security/"],
        ["Business continuity and resilience", "/services/networking/backup-resilience/"]),
    ],
  },
  "/security/": {
    label: "Cybersecurity & readiness",
    title: "Find the risks your team needs to address.",
    previousTitles: ["Improve security, reduce risk, and prepare for compliance demands."],
    summary: "Review how you protect accounts, devices, networks and public services. Build a plan your team can use to reduce exposure, respond to incidents and evidence its controls.",
    photo: cloudPhoto,
    cardTitle: "Choose the security work you need",
    cards: [
      card("Assess your controls", "Check existing defences and identify priorities that will make a difference to your organisation.", "shield-check", "security",
        ["Cybersecurity posture assessment", "/cybersecurity-posture-assessment/"],
        ["Microsoft 365 security audit", "/services/microsoft-365/security-assessment/"],
        ["Website security audit", "/website-security-audit/"]),
      card("Prepare for disruption", "Review response ownership, evidence and recovery arrangements before they are needed.", "clipboard-text", "networking",
        ["Incident response readiness", "/services/incident-response/"],
        ["NIS2 and GDPR readiness", "/services/security/nis2-gdpr-readiness/"],
        ["AI-enabled threats", "/ai-enabled-threats/"]),
    ],
  },
  "/ai/": {
    label: "AI & automation",
    title: "Introduce AI with clear controls.",
    previousTitles: ["A simple, safe introduction to AI for your business."],
    summary: "Identify where Microsoft 365 Copilot and business automation can help. Review access and data before a pilot and agree how people will check the work.",
    image: reviewImage,
    cardTitle: "Start where AI can help your team",
    cards: [
      card("Get ready for Copilot", "Review permissions, information access and ownership before giving a tool access to company data.", "lock-key", "microsoft",
        ["AI and Copilot readiness", "/services/ai-services/copilot-readiness/"],
        ["AI strategy and governance", "/services/ai-services/ai-strategy/"]),
      card("Pilot a useful workflow", "Start with a defined task, an owner and a way to evaluate quality and effort.", "sparkle", "ai",
        ["AI advisory and adoption", "/services/ai-services/"],
        ["Business AI automation", "/services/ai-services/business-ai-automation/"]),
    ],
  },
  "/technology-projects/": {
    label: "Centrix Projects",
    title: "Deliver technical change with a clear handover.",
    previousTitles: ["Centrix Projects"],
    summary: "Plan the scope, milestones, tests and handover for a Microsoft 365 migration, UniFi rollout or security change.",
    image: campusPhoto.small?.src,
    cardTitle: "Projects Centrix can help deliver",
    cards: [
      card("Microsoft cloud projects", "Plan email, files and applications alongside identity and device changes.", "cloud", "microsoft",
        ["Microsoft 365 cloud migration", "/services/microsoft-365/cloud-migration/"],
        ["Microsoft Azure consultancy", "/azure/"]),
      card("Network & security projects", "Roll out agreed designs or put assessment recommendations into practice.", "wrench", "networking",
        ["Ubiquiti UniFi installation", "/unifi-installer-ireland/"],
        ["Network design and installation", "/services/networking/business-networking/"],
        ["IT and cybersecurity audits", "/audits/"]),
    ],
  },
  "/managed-it/": {
    label: "Centrix Care",
    title: "Give your team a clear plan for ongoing support.",
    previousTitles: ["Centrix Care"],
    summary: "Agree which Microsoft cloud, network and security systems we support, who owns escalation and how often your team reviews what has changed.",
    image: networkPhoto.src,
    cardTitle: "Agree what ongoing care covers",
    cards: [
      card("Look after your network", "Keep UniFi configuration, documentation and equipment changes under review.", "lifebuoy", "networking",
        ["UniFi network support", "/unifi-network-support-ireland/"],
        ["Connectivity and resilience", "/services/networking/backup-resilience/"]),
      card("Keep defences under review", "Agree who handles monitoring, corrective actions, exceptions and escalation.", "shield-check", "security",
        ["Managed security", "/services/managed-security/"],
        ["Incident response readiness", "/services/incident-response/"]),
    ],
  },
  "/ai-enabled-threats/": {
    label: "Cybersecurity",
    title: "AI is already in the attack chain.",
    summary: "Convincing phishing and impersonation are easier to scale. Review how your organisation verifies identity, controls access and responds when something slips through.",
    image: reviewImage,
    cards: [
      card("Verify access", "Review phishing-resistant authentication, privileged access and account recovery.", "lock-key", "microsoft",
        ["Microsoft 365 security audit", "/services/microsoft-365/security-assessment/"]),
      card("Limit the impact and prepare your response", "Check how systems are separated and how your team escalates incidents, restores service and confirms recovery.", "shield-check", "security",
        ["UniFi network audit", "/unifi-network-audit/"],
        ["Incident response readiness", "/services/incident-response/"]),
    ],
  },
  "/about/": {
    label: "About Centrix",
    title: "Practical expertise for the IT you rely on.",
    previousTitles: ["Irish business IT, technology, and consultancy since 2018."],
    summary: "Since 2018, Centrix has helped organisations across Ireland secure Microsoft cloud, build reliable UniFi networks and prioritise improvements to their IT.",
    cardTitle: "What we specialise in",
    cards: [
      card("Microsoft & Azure", "Secure how people sign in, manage devices and work together across Microsoft 365 and Azure.", "cloud", "microsoft",
        ["Microsoft and Azure consultancy", "/microsoft/"],
        ["Microsoft 365 security audit", "/services/microsoft-365/security-assessment/"]),
      card("UniFi & networking", "Design, install and support networks around the buildings, people and systems they serve.", "share-network", "networking",
        ["UniFi and networking services", "/networks/"],
        ["UniFi network audit", "/unifi-network-audit/"]),
    ],
  },
  "/resources/": {
    label: "Resources",
    title: "Guides for your next IT decision.",
    summary: "Explore assessment reports, migration guidance and technical resources for Microsoft, networking and security.",
    cardTitle: "Explore guides and examples",
    cards: [
      card("Plan an assessment", "See what a report contains and choose the scope that fits your organisation.", "clipboard-text", "microsoft",
        ["Sample assessment report", "/sample-assessment-report/"],
        ["Assessment catalogue", "/audits/"],
        ["How Centrix works", "/how-we-work/"]),
      card("Research a technical change", "Use the technical catalogue and case studies to see where to start.", "book-open", "ai",
        ["Service catalogue", "/services/"],
        ["Case studies", "/case-studies/"],
        ["Latest insights", "/news/"]),
    ],
  },
};

export function focusPageFor(path: string): FocusPage | undefined {
  return Object.hasOwn(focusPages, path) ? focusPages[path] : undefined;
}
