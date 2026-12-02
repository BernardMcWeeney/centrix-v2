export const standardAssessmentFee = 4999;
export const assessmentCurrency = "EUR";
export const formattedAssessmentFee = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: assessmentCurrency,
  maximumFractionDigits: 0,
}).format(standardAssessmentFee);
export const assessmentTaxLabel = "including VAT";
export const assessmentQuoteNote = `Standard scope, ${assessmentTaxLabel}. Ask for a tailored quote for a different scope.`;
export const customAssessmentLabel = "Custom quote";
export const customAssessmentNote = "We agree which systems and sites to review, then quote for that scope.";

interface Assessment {
  id: string;
  href: string;
  title: string;
  category: string;
  icon: string;
  description: string;
  scope: string[];
  pricing?: "custom";
}

export const assessments: Assessment[] = [
  {
    id: "microsoft-365",
    href: "/services/microsoft-365/security-assessment/",
    title: "Microsoft 365 Security Audit",
    category: "Microsoft 365",
    icon: "ph:shield-check",
    description: "Benchmark Entra ID, Defender and Intune against agreed controls. Find gaps in admin access, device protection and data sharing, then see what to fix first.",
    scope: ["Entra ID, privileged access and Conditional Access", "Intune device policies and Microsoft Defender coverage", "Exchange, SharePoint and Microsoft 365 sharing controls"],
  },
  {
    id: "azure",
    href: "/azure-infrastructure-audit/",
    title: "Azure Infrastructure & Cost Audit",
    category: "Microsoft Azure",
    icon: "ph:cloud",
    description: "Check for unused or oversized resources and find gaps in access, backups and recovery. Get a prioritised plan to reduce Azure spend and risk.",
    scope: ["Subscriptions, workloads, architecture and access", "Cost allocation, resource usage and optimisation opportunities", "Backup, resilience and operational configuration"],
  },
  {
    id: "business-network",
    href: "/business-network-audit/",
    title: "Business Network Audit",
    category: "Business networking",
    icon: "ph:share-network",
    description: "Review switching, Wi-Fi, firewalls and site resilience across UniFi, Cisco Meraki or mixed environments.",
    scope: ["Network topology, coverage and equipment lifecycle", "Switching, VLANs, firewall policies and remote access", "Documentation, configuration backups and failover"],
  },
  {
    id: "unifi",
    href: "/unifi-network-audit/",
    title: "UniFi Network Audit",
    category: "Ubiquiti UniFi",
    icon: "ph:share-network",
    description: "Find gaps in Wi-Fi coverage, network segmentation, firewall rules and admin access. See which UniFi changes will improve security and reliability first.",
    scope: ["UniFi gateways, switches and access points", "Coverage, segmentation and administrative access", "Controller configuration, firmware and backups"],
  },
  {
    id: "meraki",
    href: "/meraki-network-audit/",
    title: "Cisco Meraki Network Audit",
    category: "Cisco Meraki",
    icon: "ph:share-network",
    description: "Find gaps in Meraki architecture, dashboard policies, licensing and resilience against the agreed network baseline.",
    scope: ["Meraki dashboard access, roles and organisation structure", "MX, MS and MR configuration and network segmentation", "Licence inventory, WAN failover and operational documentation"],
  },
  {
    id: "cybersecurity",
    href: "/cybersecurity-posture-assessment/",
    title: "Cybersecurity Posture Assessment",
    category: "Cybersecurity",
    icon: "ph:shield-check",
    description: "Benchmark identity, endpoint, network and recovery controls against NIST CSF 2.0. Get evidence of weaknesses and a plan to reduce risk.",
    scope: ["Identity, device protection and exposure of key systems", "Logging, alert ownership and incident response readiness", "Backups, recovery dependencies and evidence for decisions"],
  },
  {
    id: "copilot",
    href: "/services/ai-services/copilot-readiness/",
    title: "AI & Copilot Readiness Assessment",
    category: "AI and automation",
    icon: "ph:sparkle",
    description: "Identify useful AI workflows and review the data, permissions and governance needed to introduce them safely.",
    scope: ["Use cases, licences and readiness for Microsoft 365 Copilot", "SharePoint permissions, sharing and data governance", "Pilot scope, adoption priorities and human review"],
  },
  {
    id: "website",
    href: "/website-security-audit/",
    title: "Website Security Audit",
    category: "Web infrastructure",
    icon: "ph:file-text",
    description: "Review the public website and the controls around hosting, traffic, access and recovery.",
    scope: ["Public-facing configuration, HTTPS and delivery controls", "Hosting and CMS administration within the agreed scope", "Ownership, backup and recovery arrangements"],
  },
  {
    id: "complete-technology",
    href: "/complete-technology-audit/",
    title: "Complete Business Technology Audit",
    category: "Technology consultancy",
    icon: "ph:briefcase",
    description: "Benchmark how Microsoft, cloud, networking and security controls work together. Give leadership and IT one plan for closing the gaps.",
    pricing: "custom",
    scope: ["Agreed Microsoft 365, cloud and business network environments", "Shared security, governance and resilience dependencies", "Executive priorities and a coordinated improvement roadmap"],
  },
];

export const specialistAssessments: Assessment[] = [
  {
    id: "defender",
    href: "/services/microsoft-365/defender-security-assessment/",
    title: "Microsoft Defender Security Assessment",
    category: "Microsoft 365",
    icon: "ph:shield-check",
    description: "Review Defender coverage, security policies and how alerts are handled.",
    scope: ["Defender products in the agreed scope", "Coverage, protection settings and alert handling", "Evidence and prioritised recommendations"],
  },
  {
    id: "entra",
    href: "/services/microsoft-365/entra-id-security-assessment/",
    title: "Microsoft Entra ID Security Assessment",
    category: "Microsoft 365",
    icon: "ph:shield-check",
    description: "Review identity, privileged access and Conditional Access across the Microsoft tenant.",
    scope: ["Authentication, Conditional Access and privileged roles", "Guest access and account lifecycle", "Evidence and prioritised recommendations"],
  },
  {
    id: "intune",
    href: "/services/microsoft-365/intune-security-assessment/",
    title: "Microsoft Intune Security Assessment",
    category: "Microsoft 365",
    icon: "ph:shield-check",
    description: "Review device management and the policies that protect access to company data.",
    scope: ["Enrolment, configuration and compliance", "Endpoint security policies and access controls", "Evidence and prioritised recommendations"],
  },
  {
    id: "compliance",
    href: "/services/security/nis2-gdpr-readiness/",
    title: "NIS2 & GDPR Technical Readiness Assessment",
    category: "Compliance readiness",
    icon: "ph:file-text",
    description: "Review evidence and map technical control gaps to the NIS2 and GDPR requirements in scope.",
    scope: ["Access controls, logging and resilience evidence", "Technical responsibilities and documentation", "Priorities to discuss with your compliance advisers"],
  },
  {
    id: "configuration",
    href: "/services/configuration-reviews/",
    title: "Technical Configuration Assessment",
    category: "Technology consultancy",
    icon: "ph:file-text",
    description: "Compare system settings with an agreed baseline and identify weaknesses in access, configuration and recovery.",
    scope: ["Configuration and administrative access in the agreed environment", "Documentation, recovery arrangements and operational risks", "Findings and corrective recommendations"],
  },
];

export const allAssessments = [...assessments, ...specialistAssessments];
export const flagshipAssessments = assessments.filter(({ id }) => ["microsoft-365", "azure", "unifi"].includes(id));

export const assessmentFor = (path: string) => allAssessments.find(({ href }) => href === path);
export const assessmentContact = (assessment: Assessment, quote = false) =>
  `/contact/?assessment=${assessment.id}${quote ? "&intent=quote" : ""}`;

export const reportDeliverables = [
  ["Executive summary", "The findings leadership needs to act on."],
  ["Technical findings and risk register", "Documented weaknesses, supporting evidence, business impact and suggested owners."],
  ["30/60/90-day roadmap", "A practical order for completing the work."],
  ["Findings walkthrough", "A discussion with the people who will make the decisions."],
] as const;
