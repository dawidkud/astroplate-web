export const contact = {
  email: 'hello@eranovumit.com',
  phone: '020 3355 2215',
  phoneHref: 'tel:+442033552215',
};

export const plans = [
  {
    name: 'Essential',
    audience: 'For small offices and startups',
    price: 'Custom quote',
    period: 'project-based pricing',
    featured: false,
    features: [
      'Device Monitoring',
      'Email and Phone Support',
      'Patching and Security Updates',
      'Backup Checks',
      'Quarterly Review',
    ],
    cta: { label: 'Ask for a Quote', href: '/contact' },
  },
  {
    name: 'Business',
    badge: 'Most Popular',
    audience: 'For growing businesses',
    price: 'Custom quote',
    period: 'project-based pricing',
    featured: true,
    features: [
      'Priority Response, Including Out of Hours',
      'Firewall & Network Management',
      'Remote Support',
      'On-Site Visits in London',
      'Phone and Broadband Supplier Management',
      'Backup Testing & Recovery Drills',
    ],
    cta: { label: 'Talk to Us', href: '/contact' },
  },
  {
    name: 'Custom',
    audience: 'For multi-site setups',
    price: 'Tailored',
    period: 'scoped per project',
    featured: false,
    features: [
      'A Named Lead Engineer',
      'Full Infrastructure Design & Rollout',
      'Network & Wi-Fi Design',
      'Security Audits',
      'Staff Training',
    ],
    cta: { label: 'Discuss Your Project', href: '/contact' },
  },
];

export const compareRows = [
  { label: 'Device and Network Monitoring', values: [true, true, true] },
  { label: 'Email and Phone Support', values: [true, true, true] },
  { label: 'Backups and Restore Checks', values: [true, true, true] },
  { label: 'Priority Response, Including Out of Hours', values: [false, true, true] },
  { label: 'Firewall and Network Management', values: [false, true, true] },
  { label: 'On-Site Visits in London', values: [false, true, true] },
  { label: 'A Named Lead Engineer', values: [false, false, true] },
  { label: 'Recovery Plan and Testing', values: [false, false, true] },
];

export const faqs = [
  {
    question: 'What types of businesses do you support?',
    answer:
      'Small and medium businesses, professional practices and independent hotels around London. Most of our clients are too small for an in-house IT department and too busy to manage contractors themselves.',
  },
  {
    question: 'How does your support differ from a standard MSP?',
    answer:
      'A large provider passes you between a ticket queue and a phone script. We are two people who know your building and your kit, so you get the same engineer each time.',
  },
  {
    question: 'Do you offer one-off projects or only ongoing support?',
    answer:
      'Both. Some clients want a monthly retainer. Others call us for one job, such as a Wi-Fi overhaul, a firewall replacement or a move to new premises.',
  },
  {
    question: 'What is your response time for support requests?',
    answer:
      'It depends on the plan, and we put the response time in writing before you sign anything. Outages come first.',
  },
  {
    question: 'Can you work alongside our existing internal staff?',
    answer:
      'Yes. We often work alongside in-house teams, taking on the network, security or project work they do not have time for.',
  },
];

export const testimonials = [
  {
    client: "RAIL (Rope Access In London)",
    name: "Artur",
    quote:
      "Most of my team is out on sites across London, so the office has to work without anyone watching it. Era Novum set up the Wi-Fi, the firewall and one shared place for quotes, job sheets and site photos. It backs up every day, and staff on site can reach it securely. We have been with them since 2017. When something breaks, I call an engineer who already knows our setup, and it gets fixed.",
    slug: "rail",
  },
  {
    client: "Treatments with Integrity",
    name: "Irek",
    quote:
      "The old internet dropped out during video calls and the far treatment rooms had no signal. Era Novum put in a business fibre line with a 4G backup, added UniFi access points across the studio, and gave me secure access to the practice system from home or while travelling. I use a MacBook and they look after it, updates and backups included. Sessions run without dropouts now, and when the main line fails the backup takes over.",
    slug: "twi",
  },
  {
    client: "D&D Movies",
    name: "Damian",
    quote:
      "We shoot on location across the UK — hotels, studios, remote fields — and the crew needs reliable internet for dailies upload, script sync and video calls to post. Era Novum built us a mobile kit: bonded 4G/5G router, a rack-mount NAS that travels with the DIT cart, and a WireGuard mesh so editorial in Soho sees footage the same day. They pre-stage the kit, configure the VLANs for guest Wi-Fi on set, and when we wrap they take it back, wipe it, and bill us only for the shoot days. No long-term contracts, no surprise invoices.",
    slug: "ddm",
  },
];

export type CaseStudy = {
  slug: 'rail' | 'twi' | 'ddm' | 'connectionhero';
  client: string;
  logo: string;
  title: string;
  subtitle: string;
  summary: string;
  cover: string;
  intro: string;
  sections: { heading: string; text?: string; items?: { lead: string; text: string }[] }[];
};

export const cases: CaseStudy[] = [
  {
    slug: 'rail',
    client: 'RAIL (Rope Access In London)',
    logo: '/clients/rail-logo.webp',
    title: 'RAIL: Reliable IT for a Business That Works at Height',
    subtitle: 'Supporting a London rope access specialist since 2017',
    summary:
      'Since 2017 we have looked after RAIL\'s entire IT estate: office Wi-Fi, firewalls, central file storage and backups, a fleet of Apple Macs, and secure remote access for staff working on site across London.',
    cover: '/images/case-studies/rail-cover.jpg',
    intro:
      'RAIL (Rope Access In London) provides industrial abseiling and building maintenance services across the capital. We have supported their IT since 2017 through growth, office moves, and an increasingly mobile workforce.',
    sections: [
      {
        heading: 'The Challenge',
        text:
          'RAIL\'s team rarely sits at a desk. Supervisors and technicians work on sites across London, while the office coordinates jobs, quotes, risk assessments, and photographs. IT had to work reliably in the office, on the road, and on site. Their Apple-based setup also needed a support partner who understood macOS as well as mainstream business systems.',
      },
      {
        heading: 'What We Do',
        items: [
          { lead: 'Wi-Fi & networking:', text: 'managed wireless and switching in the office so the whole team can work side by side without dropouts, with guest access kept separate from business systems.' },
          { lead: 'Firewalls & security:', text: 'a hardened perimeter firewall with content filtering and intrusion prevention, plus segmented networks that keep office systems protected from guest and contractor devices.' },
          { lead: 'File storage & backups:', text: 'a central file server giving the whole team one shared, versioned workspace for quotes, job sheets, and site photos. It is backed up automatically every day, with off-site copies, so a lost laptop never means lost work.' },
          { lead: 'Apple computers:', text: 'day-to-day support for the office Macs, including setup, updates, troubleshooting, and advice on Apple hardware, so the machines the team relies on just work.' },
          { lead: 'Remote user support:', text: 'secure remote access for staff on site and working from home, with fast, direct help from the engineers who know their setup. No ticket queue, no scripts.' },
        ],
      },
      {
        heading: 'Results',
        items: [
          { lead: 'Nine years and counting:', text: 'RAIL has trusted us with their IT since 2017, through growth and change.' },
          { lead: 'One shared workspace:', text: 'quotes, assessments and site photos live in one backed-up place, accessible from the office and from site.' },
          { lead: 'Issues fixed fast:', text: 'remote support from engineers who know the setup means problems are resolved in minutes, not days.' },
        ],
        text:
          'RAIL\'s work happens hundreds of feet in the air; their IT has to be the dependable part. Nine years on, we remain their IT team, one call away when they need us.',
      },
    ],
  },
  {
    slug: 'twi',
    client: 'Treatments with Integrity',
    logo: '/clients/twi-logo.png',
    title: 'Treatments with Integrity: Reliable IT for a Wellness Studio Near Liverpool Street',
    subtitle: 'ISP upgrades, treatment-room Wi-Fi, remote access & Apple laptop support for the business owner',
    summary:
      'We helped this multi-practitioner wellness studio upgrade their internet connection, cover their treatment rooms with reliable Wi-Fi, and give the owner secure remote access and Apple laptop support so they can focus on care, not connectivity.',
    cover: '/images/case-studies/twi-cover.jpg',
    intro:
      'Treatments with Integrity is a multi-practitioner wellness studio near Liverpool Street Station, offering Pilates, holistic therapies, and fully equipped treatment rooms for independent practitioners. Their IT needed to be invisible: reliable internet, solid Wi-Fi in every room, and simple remote access for the owner.',
    sections: [
      {
        heading: 'The Challenge',
        text:
          'The studio\'s existing ISP was unreliable and slow, causing dropped video calls and frustration for practitioners running hybrid sessions. Wi-Fi did not reach the far treatment rooms, and the business owner, who splits time between the studio, home, and travel, needed secure, simple remote access to the practice management system and files. Their primary device is a MacBook Pro, and they wanted support from someone who understands the Apple ecosystem.',
      },
      {
        heading: 'What We Do',
        items: [
          { lead: 'ISP upgrade & failover:', text: 'switched to a business-grade fibre line with a 4G/5G backup link on an OPNsense firewall, so the studio stays online even if the primary circuit drops.' },
          { lead: 'Full-coverage Wi-Fi:', text: 'deployed a multi-AP wireless system (UniFi) tuned for the studio layout so every treatment room has strong, stable coverage for video consultations, music streaming, and client devices.' },
          { lead: 'Secure remote access:', text: 'set up a WireGuard/Tailscale mesh so the owner connects to the studio network from anywhere. Practice management software, shared files, and printers all work as if they were on site.' },
          { lead: 'Apple laptop support:', text: 'ongoing macOS support for the owner\'s MacBook Pro, including macOS updates, security hardening, a Time Machine backup strategy, and rapid troubleshooting when issues arise.' },
          { lead: 'Proactive monitoring:', text: 'continuous monitoring on the firewall, APs and uplink so we spot ISP degradation or Wi-Fi issues before the studio notices.' },
        ],
      },
      {
        heading: 'Results',
        items: [
          { lead: 'No dropped sessions during ISP outages:', text: 'dual-WAN failover has kept the studio online each time the primary circuit dropped.' },
          { lead: 'Full coverage:', text: 'practitioners run hybrid sessions and stream treatment music without dropouts.' },
          { lead: 'Owner works from anywhere:', text: 'a mesh VPN means the MacBook Pro works like an office computer from anywhere, with no clunky corporate VPN client.' },
          { lead: 'Mac support from a Mac user:', text: 'the owner has direct access to an engineer who works on a Mac every day. No ticket queue, no Windows-only scripts.' },
        ],
        text:
          'The studio now stays online through ISP outages, every treatment room has coverage, and the owner can reach the practice system from wherever they are. When something does need attention, there is one number to call.',
      },
    ],
  },
  {
    slug: 'ddm',
    client: 'D&D Movies',
    logo: '/clients/ddm-logo.png',
    title: 'D&D Movies: Mobile IT for Film Production Across UK and Poland',
    subtitle: 'Bonded 4G/5G, travelling NAS, WireGuard mesh — IT that moves with the DIT cart',
    summary:
      'We built a mobile IT kit for on-location film shoots: bonded cellular router for uploads, a rack-mount NAS that travels with the DIT cart, and a WireGuard mesh so editorial in London sees footage the same day. Pre-staged, configured, and billed only for shoot days.',
    cover: '/images/case-studies/ddm-cover.jpg',
    intro:
      'D&D Movies is a film production company run by Damian Krupa, producing wedding films, event coverage, promotional videos, and drone cinematography across southern Poland and the UK. Their crews shoot on location — hotels, studios, remote fields — and need reliable internet for dailies upload, script sync, and video calls to post-production in Soho.',
    sections: [
      {
        heading: 'The Challenge',
        text:
          'On-location shoots have no fixed infrastructure. The crew needs bonded 4G/5G connectivity for large file uploads (RAW footage, ProRes dailies), a local NAS that travels with the DIT cart for immediate backup and proxy generation, and a secure mesh so editorial in London can pull footage the same day. The kit must be pre-staged, plug-and-play, and billed only for shoot days — no long-term contracts.',
      },
      {
        heading: 'What We Do',
        items: [
          { lead: 'Bonded 4G/5G router:', text: 'a multi-SIM router (Peplink / Teltonika) aggregating multiple cellular networks for maximum upload throughput, with automatic failover so uploads never stall.' },
          { lead: 'Travelling rack-mount NAS:', text: 'a compact, ruggedised NAS (Synology / QNAP short-depth) mounted in the DIT flight case, pre-configured with RAID, automated proxy generation, and incremental backup to a second drive.' },
          { lead: 'WireGuard mesh:', text: 'a site-to-site WireGuard tunnel from the on-location router to the London editorial network, so editors access the NAS shares directly — no cloud egress fees, no manual file transfers.' },
          { lead: 'On-set VLANs:', text: 'separate VLANs for crew Wi-Fi, DIT NAS, camera control, and guest/client devices, all managed from the router so the network is segmented and secure.' },
          { lead: 'Pre-staged & billed per shoot:', text: 'we configure, test, and ship the kit ready to plug in; when the shoot wraps we collect it, wipe drives, and bill only for the days used. No retainer, no surprise invoices.' },
        ],
      },
      {
        heading: 'Results',
        items: [
          { lead: 'Same-day dailies in Soho:', text: 'editorial pulls proxies from the travelling NAS over WireGuard while the crew is still on set.' },
          { lead: 'Zero lost footage:', text: 'RAID on the NAS plus incremental backup to a second drive means no single point of failure.' },
          { lead: 'No contract lock-in:', text: 'production pays only for shoot days; the kit returns to us, gets wiped, and waits for the next job.' },
          { lead: 'Works in Poland and the UK:', text: 'multi-carrier SIMs and roaming agreements keep the bond alive across borders.' },
        ],
        text:
          'From weddings in the Beskids to commercial shoots in London, D&D Movies gets a network that moves with them. One call, kit arrives pre-staged, footage flows — they focus on the story, we make the bits move.',
      },
    ],
  },
  {
    slug: 'connectionhero',
    client: 'Connection Hero',
    logo: '/clients/connectionhero-logo.svg',
    title: 'Connection Hero: Hospitality IT Infrastructure Deployments Across Hotel Portfolios',
    subtitle: 'Client onboarding, structured cabling, MikroTik routing, Ruckus Wi-Fi & switching — HSIA delivery at scale',
    summary:
      'We partner with Connection Hero to deliver the physical and logical network layer for their hospitality clients: new-site onboarding, structured cabling, MikroTik router configuration, Ruckus access point and switch deployment, and end-to-end HSIA testing and validation.',
    cover: '/images/case-studies/connectionhero-cover.jpg',
    intro:
      'Connection Hero is a hospitality-focused digital partner providing DORA-aligned IT oversight, project management, and guest connectivity/CRM delivery across hotel portfolios in Europe and beyond. They work with owners, operators, and developers who need independent, hardware-agnostic IT standardisation — from audit through to guest-facing Wi-Fi and loyalty integration.',
    sections: [
      {
        heading: 'The Challenge',
        text:
          'Connection Hero designs the strategy and selects the vendors, but every project needs boots on the ground: structured cabling pulled to spec, MikroTik routers configured for multi-WAN and VLAN segmentation, Ruckus access points and switches staged, adopted, and tuned, and the complete HSIA (High-Speed Internet Access) service validated end-to-end before guests arrive. They needed a delivery partner who could execute to their designs, on site, across multiple countries.',
      },
      {
        heading: 'What We Do',
        items: [
          { lead: 'New-client onboarding:', text: 'site surveys, cabling audits, and rack layout plans for each hotel joining the Connection Hero portfolio.' },
          { lead: 'Structured cabling:', text: 'Cat6a / fibre runs to every AP location, switch cabinet, and guest-room outlet — labelled, tested, and certified to spec.' },
          { lead: 'MikroTik router configuration:', text: 'multi-WAN failover, VLAN segmentation (guest, management, IoT, staff), QoS for voice/video, CAPsMAN or RoS scripting for centralised AP control, and VPN mesh back to Connection Hero monitoring.' },
          { lead: 'Ruckus deployment:', text: 'ICX switch stacking, SmartZone/VSZ adoption, AP mounting and RF tuning, WLAN profiles per brand/segment, DPSK or 802.1X for staff, captive portal integration for guest Wi-Fi.' },
          { lead: 'HSIA testing & validation:', text: 'end-to-end throughput, roaming, captive portal flow, VLAN isolation, and compliance checks — signed off before go-live.' },
        ],
      },
      {
        heading: 'Results',
        items: [
          { lead: 'Consistent rollout standard:', text: 'every hotel gets the same cabling, config, and test regime — no site-specific drift.' },
          { lead: 'Faster go-live:', text: 'pre-staged configs and on-site execution cut deployment time per property.' },
          { lead: 'Single accountability:', text: 'Connection Hero owns the design; we own the physical and logical delivery — one throat to choke.' },
          { lead: 'Multi-country capability:', text: 'deployed across UK, EU, and Middle East sites using the same playbook.' },
        ],
        text:
          'Connection Hero sells the strategy and the guest experience; we make the cables, configs, and radio waves behave. From a boutique hotel in London to a resort portfolio in Cyprus, the network layer is done right — tested, documented, and handed over clean.',
      },
    ],
  },
];