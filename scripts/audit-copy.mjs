import { serviceHeroReplacements } from "./service-hero-copy.mjs";

// Match known imported copy exactly so later editorial changes are preserved.
const replacements = new Map([
  ["Know what’s exposed. Know what to fix.", "IT audits that find the gaps."],
  ["Independent technology assessments in Ireland.", "IT audits that find the gaps."],
  ["Independent IT audits in Ireland.", "IT audits that find the gaps."],
  ["A second opinion on Microsoft 365, Azure, business networks and cybersecurity. Get evidence, a risk register and a prioritised plan, while keeping your existing IT arrangements.",
    "Benchmark your Microsoft 365, Azure, networks and security against agreed controls. Find weaknesses, understand their impact and get a prioritised plan to fix them."],
  ["We confirm the tenants, sites, workloads, resources and documents to review. If your environment needs wider coverage or more reporting, we can discuss a tailored quote before starting.",
    "We agree the systems, evidence and benchmarks before work begins. For cybersecurity posture, we can benchmark against the NIST Cybersecurity Framework (CSF) 2.0. When NIS2 readiness is in scope, we map technical findings and evidence gaps to the relevant requirements. We agree a tailored quote for wider coverage or more detailed reporting."],
  ["The report includes an executive summary, technical findings and evidence, a risk register and a prioritised 30/60/90-day roadmap. Your IT team, your current provider or Centrix can implement the changes you approve.",
    "Your report shows where controls fall short, such as admin accounts without strong MFA or backups without a tested restore process. It includes an executive summary, supporting evidence, a risk register and a prioritised 30/60/90-day roadmap. Your IT team, your current provider or Centrix can implement the changes you approve."],
  ["See how Centrix supports organisations across Ireland with Microsoft 365 consultancy, UniFi installation and independent technical audits.",
    "See how Centrix helps organisations across Ireland secure Microsoft 365, build UniFi networks and identify weaknesses through technical audits."],
  ["Independent Microsoft 365 and Azure expertise for organisations across Ireland. Review, secure and improve cloud workloads, identities and devices.",
    "Specialist Microsoft 365 and Azure support for organisations across Ireland. Review, secure and improve cloud workloads, identities and devices."],
  ["Enterprise IT and cybersecurity for organisations across Ireland. Deep expertise in Microsoft 365, UniFi networks and independent technical audits.",
    "Secure Microsoft 365 and Azure, build reliable UniFi networks and get a clear plan for what to improve. Centrix works with organisations across Ireland."],
  ["Independent technology assessments, Microsoft 365 and Azure expertise, and secure business networking for organisations across Ireland.",
    "Secure Microsoft 365 and Azure, build reliable UniFi networks and get a clear plan for what to improve. Centrix works with organisations across Ireland."],
  ["Independent review for Irish businesses. Identity, MFA, Conditional Access, privileged access and application permissions.",
    "Benchmark identity controls across MFA, Conditional Access, privileged access and application permissions."],
  ["Independent review for Irish businesses. Endpoint and email protection coverage, policy exclusions, alerts and response readiness.",
    "Find weaknesses in endpoint and email protection coverage, policy exclusions, alerts and response readiness."],
  ["Independent review for Irish businesses. Device compliance, enrolment, security baselines, policy conflicts and app protection.",
    "Check enrolment, device compliance and app protection against agreed security baselines."],
  ["Independent review of cloud, firewall, identity, email, endpoint, and network configuration risk.",
    "Find configuration weaknesses across cloud, firewalls, identity, email, endpoints and networks."],
  ["Independent UniFi consultancy for Irish network projects.", "UniFi consultancy for Irish network projects."],
  ["Centrix is an independent Irish IT consultancy. Ubiquiti and UniFi are third-party product names; this page does not claim official distributor or authorised reseller status.",
    "Centrix designs, installs and supports UniFi networks across Ireland. Ubiquiti and UniFi are third-party product names."],
  ["Independent review before approving a supplier quote", "Technical review before approving a supplier quote"],
  ["Independent Ubiquiti UniFi consultant in Ireland for network audits, Wi-Fi design, switching, gateways, VLANs, CCTV, rollout planning, and support.",
    "UniFi consultancy in Ireland for network audits, Wi-Fi design, switching, gateways, VLANs, CCTV, rollout planning and support."],
  ["Independent UniFi installer in Ireland for secure Wi-Fi, switching, gateways, VLANs, guest networks, UniFi Protect CCTV, documentation, and managed support.",
    "UniFi installation in Ireland, including secure Wi-Fi, switching, gateways, VLANs, guest networks, UniFi Protect CCTV and ongoing support."],
  ["Get an independent view of your Azure architecture, access, costs and resiliency, from an initial review through to implementation.",
    "Review Azure architecture, access, costs and resilience. Identify risks and agree which improvements to make first."],
  ["Independent reviews, network design and practical support for Cisco Meraki environments across Ireland.",
    "Find security and configuration gaps, design upgrades and get practical support for Cisco Meraki networks across Ireland."],
  ["An independent review across network platforms", "Benchmark the networks you operate"],
  ["Get an independent review of Meraki architecture, dashboard policies, licensing and resilience.",
    "Find gaps in Meraki architecture, dashboard policies, licensing and resilience against the agreed network baseline."],
  ["Build a risk-based picture of your current defences across identity, endpoints, networks and recovery.",
    "Benchmark identity, endpoint, network and recovery controls against NIST CSF 2.0. Get evidence of weaknesses and a plan to reduce risk."],
  ["We agree the environments and evidence to review across user access, devices, network separation, backups and response procedures.",
    "We agree the environments, evidence and target controls across user access, devices, network separation, backups and response. We use NIST CSF 2.0 to compare your current cybersecurity outcomes with the agreed target."],
  ["Bring Microsoft, cloud, networking and security findings into one plan for leadership and IT.",
    "Benchmark how Microsoft, cloud, networking and security controls work together. Give leadership and IT one plan for closing the gaps."],
  ["Centrix helps Irish businesses review technical controls, strengthen security foundations, and build useful evidence for compliance, supplier, insurance, and management conversations.",
    "Review technical controls and evidence for NIS2 and GDPR readiness. See where identity, backups, incident response and supplier controls need attention."],
  ["Map current technical controls against practical security and governance expectations, then prioritise what matters.",
    "Map safeguards and evidence to the NIS2 and GDPR requirements in scope and prioritise the technical gaps."],
  ["Independent Microsoft 365 security assessments for Irish businesses", "Microsoft 365 Security Audit"],
  ["Centrix provides an independent second opinion on your Microsoft Entra ID, Defender and Intune configuration. Based in Duleek, County Meath, we help businesses across Ireland understand their exposure, review an existing provider’s setup and plan practical improvements. Choose a focused product assessment or an agreed combined tenant review.",
    "Benchmark your tenant’s identity, device and data controls. See what falls short and which changes to make first."],
  ["See how your tenant protects users, devices and data, and get a prioritised plan to close the gaps.",
    "Benchmark your tenant’s identity, device and data controls. See what falls short and which changes to make first."],
  ["Independent Microsoft 365 Security Assessment Ireland | Centrix", "Microsoft 365 Security Audit in Ireland | Centrix"],
  ["Independent Microsoft 365 security assessment in Ireland. Review Entra ID, Defender and Intune with evidence-backed findings and a prioritised remediation plan.",
    "Benchmark Microsoft 365 security controls in Entra ID, Defender and Intune. Identify gaps and get a prioritised remediation plan."],
  ["Independent Microsoft Defender assessment for Irish businesses. Review endpoint coverage, email protection, alerts, exclusions and response readiness.",
    "Find weaknesses in Microsoft Defender endpoint coverage, email protection, alerts and policy exclusions."],
  ["Review identity security, MFA, Conditional Access, privileged roles and guest access. Centrix provides independent Entra ID assessments for Irish businesses.",
    "Benchmark Entra ID identity controls, including MFA, Conditional Access, privileged roles and guest access."],
  ["Independent Intune assessment for Irish businesses. Review device compliance, security baselines, enrolment, app protection and policy conflicts.",
    "Benchmark Intune device compliance, enrolment, app protection and configuration against agreed security baselines."],
  ["Is this independent of our current managed service provider?", "Can you work with our current IT provider?"],
  ["Centrix can review an existing deployment as a second opinion and discuss the evidence with your current provider. You retain control over who implements the recommendations. This is a configuration assessment, not a compliance certification or intrusive penetration test.",
    "Yes. We can benchmark your existing setup and walk through the evidence with your IT provider. Your team chooses who implements the configuration changes."],
  ["Yes. Centrix can provide an independent second opinion on an existing configuration and share the findings with your internal team or current managed service provider. You do not need to move your ongoing support to Centrix.",
    "Yes. We can compare your existing configuration with an agreed baseline and walk through the gaps and priorities with your internal team or IT provider."],
  ["Yes. We include a hands-on training session and documentation so your team can manage Intune independently, plus post-deployment support.",
    "Yes. We include hands-on training and documentation so your team can manage Intune day to day, plus post-deployment support."],
  ["Independent UniFi network design, installation and managed support.", "UniFi network design, installation and managed support."],
  ["Independent UniFi network design, supply, installation, secure Wi-Fi, CCTV, guest networks, VLANs, cloud-managed infrastructure, documentation, and support for Irish organisations.",
    "UniFi design, installation and support across Ireland, covering secure Wi-Fi, guest networks, VLANs, CCTV and documentation."],
  ["Centrix provided a Microsoft 365 audit and consultancy for City of Dublin Education and Training Board. The engagement brought an independent technical perspective to the organisation’s Microsoft 365 environment.",
    "Centrix audited City of Dublin Education and Training Board’s Microsoft 365 environment and provided consultancy on the findings and priorities."],
  ["Centrix carried out a network audit and assessment for National Children’s Hospital School. The engagement centred on an independent review of the school’s network environment.",
    "Centrix audited and assessed the network environment used by National Children’s Hospital School."],
  ["An independent Microsoft 365 audit and consultancy engagement gave City of Dublin ETB an external technical perspective on its tenant.",
    "Centrix reviewed City of Dublin ETB’s Microsoft 365 environment and provided consultancy on the findings and priorities for its IT team."],
]);

const microsoftProducts = [
  ["Microsoft Defender", "Find gaps in Defender coverage, policy settings and alert handling. Get a prioritised plan for endpoint and email protection."],
  ["Microsoft Entra ID", "Benchmark identity controls in Microsoft Entra ID. Find weaknesses in admin access, Conditional Access and guest permissions."],
  ["Microsoft Intune", "Compare Intune enrolment, device policies and app protection with the agreed security baseline. See which gaps to fix first."],
];

for (const [product, summary] of microsoftProducts) {
  replacements.set(`Independent ${product} security assessment for Irish businesses`, `${product} security assessment for Irish businesses`);
  replacements.set(`Independent ${product} Security Assessment Ireland | Centrix`, `${product} Security Assessment in Ireland | Centrix`);
  replacements.set(
    `Centrix provides an independent review of your ${product} configuration, with evidence-backed findings and practical recommendations. Based in Duleek, County Meath, we help businesses across Ireland assess their existing setup, including work delivered by another IT provider.`,
    summary,
  );
}

export function updateAuditCopy(value) {
  if (typeof value === "string") {
    const auditCopy = replacements.get(value) ?? value;
    return serviceHeroReplacements.get(auditCopy) ?? auditCopy;
  }
  if (Array.isArray(value)) return value.map(updateAuditCopy);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([field, item]) => [field, updateAuditCopy(item)]));
  }
  return value;
}

function changedFields(fields) {
  return Object.fromEntries(Object.entries(fields ?? {}).flatMap(([field, value]) => {
    const updated = updateAuditCopy(value);
    return JSON.stringify(updated) === JSON.stringify(value) ? [] : [[field, updated]];
  }));
}

export async function refreshAuditCopy(seed, request) {
  for (const [collection, entries] of Object.entries(seed.content)) {
    for (const { slug } of entries) {
      const path = `/content/${collection}/${encodeURIComponent(slug)}`;
      const existing = await request(path, { optional: true });
      if (!existing || existing.item.status !== "published") continue;
      const { item, _rev } = existing;
      if (collection === "testimonials" && ![true, 1].includes(item.data.is_summary)) continue;
      const data = changedFields(item.data);
      const seo = changedFields(item.seo);
      if (!Object.keys(data).length && !Object.keys(seo).length) continue;
      if (item.draftRevisionId || item.scheduledAt || !_rev) {
        console.log(`Skipped ${collection}/${slug} (review draft, schedule or edit permissions)`);
        continue;
      }
      const idPath = `/content/${collection}/${encodeURIComponent(item.id)}`;
      const updated = await request(idPath, {
        method: "PUT",
        data: { data, _rev, ...(Object.keys(seo).length ? { seo } : {}) },
      });
      if (updated.item.draftRevisionId) {
        await request(`${idPath}/publish`, { method: "POST", data: { _rev: updated._rev } });
      }
      console.log(`Updated ${collection}/${slug}`);
    }
  }
}
