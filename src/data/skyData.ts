export type PropertyCategory = 'Residential' | 'Commercial' | 'Industrial' | 'Agricultural';

export interface SolutionItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  suggestedCapacity: string;
  systemType: string;
  suitableFor: string;
  keyBenefit: string;
  defaultCategory: PropertyCategory;
  defaultBillPkr: number;
  highlights: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: 'hardware' | 'monitoring';
  image: string;
  description: string;
  specLabel: string;
}

export interface ProjectItem {
  id: string;
  kicker: string;
  title: string;
  image: string;
  span: 'wide' | 'standard';
  location: string;
  capacity: string;
  sector: PropertyCategory;
  summary: string;
  annualOutput: string;
  co2Saved: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface CertificationItem {
  code: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  company: string;
  initials: string;
  system: string;
}

export interface OfficeLocation {
  id: 'lahore' | 'gujranwala' | 'sialkot';
  label: string;
  city: string;
  address: string;
  phone: string;
  phoneHref: string;
  whatsapp: string;
  whatsappHref: string;
}

export const HERO_STATS = [
  { value: '25+', label: 'Cities covered' },
  { value: '2,000+', label: 'Hybrid systems installed' },
  { value: '100+', label: 'Skilled professionals' },
  { value: '50+', label: 'R&D team' },
];

export const IMPACT_STATS = [
  { value: '200+', label: 'Residential projects' },
  { value: '80+', label: 'Commercial projects' },
  { value: '50+', label: 'Industrial projects' },
  { value: '50+ MW', label: 'Installed capacity' },
];

export const CORE_VALUES = [
  { title: 'Quality', description: 'Reliable products and professional workmanship.' },
  { title: 'Integrity', description: 'Honest, transparent, and responsible service.' },
  { title: 'Innovation', description: 'Smart and efficient solar solutions.' },
  { title: 'Customer Focus', description: 'Solutions built around real customer needs.' },
  { title: 'Sustainability', description: 'Clean energy for a better future.' },
  { title: 'Safety', description: 'Strict safety standards in every project.' },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Engr. Atiq Ur Rehman',
    role: 'Chief Executive Officer',
    bio: 'Bridging cutting-edge solar technology with local energy needs across Pakistan for long-term energy independence.',
    image: '/assets/sky/ceo-atiq.jpg',
  },
  {
    name: 'Muhammad Shafiq',
    role: 'Owner',
    bio: 'Leading the company toward reliable, transparent, and sustainable solar energy solutions since 2001.',
    image: '/assets/sky/owner-shafiq.jpg',
  },
  {
    name: 'Mujeeb Ur Rehman',
    role: 'Director',
    bio: 'Overseeing national business operations and ensuring disciplined, on-schedule solar project delivery.',
    image: '/assets/sky/director-mujeeb.jpg',
  },
  {
    name: 'Usman Mehar',
    role: 'Chief Engineer',
    bio: 'Directs technical site assessments, engineering designs, and system sizing for code-compliant peak performance.',
    image: '/assets/sky/chief-usman.jpg',
  },
  {
    name: 'Ehtisham Ishtiaq',
    role: 'Solar Engineer',
    bio: 'Leads solar system engineering, structural evaluation, and technical quality assurance on site.',
    image: '/assets/sky/eng-ehtisham.jpg',
  },
  {
    name: 'Hafiz Abdullah',
    role: 'Software Engineer',
    bio: 'Develops digital monitoring solutions and smart analytics to elevate customer visibility and operational efficiency.',
    image: '/assets/sky/eng-abdullah.jpg',
  },
];

export const SOLAR_SOLUTIONS: SolutionItem[] = [
  {
    id: 'residential',
    number: '01',
    title: 'Residential solar',
    shortDesc: 'Reliable, carefully sized systems for the way your home uses energy.',
    suggestedCapacity: '10 – 30 kW',
    systemType: 'On-Grid / Hybrid',
    suitableFor: 'Modern homes, villas, farmhouses, and small clinics',
    keyBenefit: 'Lower electricity cost and reliable backup power',
    defaultCategory: 'Residential',
    defaultBillPkr: 65000,
    highlights: [
      'Detailed home load assessment and roof shadow analysis',
      'Seamless WAPDA net metering (Green Meter) filing and approval',
      'Real-time mobile monitoring app for daily generation & savings',
    ],
  },
  {
    id: 'commercial',
    number: '02',
    title: 'Commercial systems',
    shortDesc: 'Practical rooftop solar that helps businesses manage daytime energy costs.',
    suggestedCapacity: '30 – 75 kW',
    systemType: 'On-Grid / Hybrid',
    suitableFor: 'Restaurants, offices, retail plazas, clinics, and schools',
    keyBenefit: 'High daytime savings with optional battery backup',
    defaultCategory: 'Commercial',
    defaultBillPkr: 280000,
    highlights: [
      'Engineered to offset peak commercial daytime tariff hours',
      'Zero Export Device and Export Power Manager (EPM) ready',
      'Minimal disruption to daily operations during installation',
    ],
  },
  {
    id: 'industrial',
    number: '03',
    title: 'Industrial solutions',
    shortDesc: 'Engineered systems for factories, hospitals, schools, and larger facilities.',
    suggestedCapacity: '75 kW – 1 MW+',
    systemType: 'On-Grid / Industrial Max',
    suitableFor: 'Manufacturing units, cold storages, hospitals, and textile mills',
    keyBenefit: 'Large-scale operational savings and fast ROI',
    defaultCategory: 'Industrial',
    defaultBillPkr: 1400000,
    highlights: [
      'Custom structural mounting for flat concrete or shed roofs',
      'SCADA remote telemetry, AMI metering, and load balancing',
      'PEC-certified engineering drawings and industrial safety compliance',
    ],
  },
  {
    id: 'agricultural',
    number: '04',
    title: 'Agricultural solar',
    shortDesc: 'Solar energy for tube wells, farms, and agricultural operations.',
    suggestedCapacity: '200 – 500 kW',
    systemType: 'On-Grid / Solar Pumping',
    suitableFor: 'Tube wells, dairy farms, poultry farms, and rural estates',
    keyBenefit: 'Eliminate diesel dependency and cut production energy cost',
    defaultCategory: 'Agricultural',
    defaultBillPkr: 450000,
    highlights: [
      'Heavy-duty weather-resistant structures built for open terrain',
      'High-efficiency VFD solar pumping and farm power integration',
      'Dependable daytime irrigation without fuel price volatility',
    ],
  },
  {
    id: 'hybrid',
    number: '05',
    title: 'Hybrid & off-grid',
    shortDesc: 'Battery-backed configurations for dependable power when the grid is limited.',
    suggestedCapacity: '10 – 100 kW',
    systemType: 'Hybrid + Lithium Storage',
    suitableFor: 'Homes, healthcare facilities, and offices needing 24/7 uptime',
    keyBenefit: 'Uninterrupted power during load-shedding or outages',
    defaultCategory: 'Residential',
    defaultBillPkr: 95000,
    highlights: [
      'Smart lithium-ion battery banks with intelligent BMS protection',
      'Automatic sub-second switchover during grid interruptions',
      'Time-of-use discharge scheduling to avoid peak evening rates',
    ],
  },
  {
    id: 'maintenance',
    number: '06',
    title: 'Maintenance & support',
    shortDesc: 'Panel cleaning, system checks, net billing support, and ongoing assistance.',
    suggestedCapacity: 'All System Sizes',
    systemType: 'O&M / Net Billing Care',
    suitableFor: 'Existing residential, commercial, and industrial solar plants',
    keyBenefit: 'Sustained peak generation and protected warranty compliance',
    defaultCategory: 'Commercial',
    defaultBillPkr: 150000,
    highlights: [
      'Scheduled professional solar panel cleaning to prevent dust losses',
      'Thermal inspection, inverter diagnostics, and torque verification',
      'Complete net billing documentation and performance optimization',
    ],
  },
];

export const PROJECT_PROCESS: ProcessStep[] = [
  {
    number: '01',
    title: 'Consultation',
    description: 'Understanding your electricity bills, backup goals, and site requirements.',
  },
  {
    number: '02',
    title: 'Site Assessment',
    description: 'Detailed physical survey, shadow analysis, and structural evaluation.',
  },
  {
    number: '03',
    title: 'Customized Proposal',
    description: 'Tailored engineering design with transparent costing and clear timeline.',
  },
  {
    number: '04',
    title: 'Installation',
    description: 'Clean, code-compliant installation by PEC-guided certified technical teams.',
  },
  {
    number: '05',
    title: 'Testing & Handover',
    description: 'Full commissioning, safety testing, net metering sync, and app training.',
  },
  {
    number: '06',
    title: 'After-Sales Support',
    description: 'Ongoing remote monitoring, scheduled cleaning, and rapid technical care.',
  },
];

export const PRODUCTS_CATALOG: ProductItem[] = [
  {
    id: 'solar-panels',
    name: 'Solar Panels',
    category: 'hardware',
    image: '/assets/sky/prod-panels.jpg',
    description: 'Tier-1 high-efficiency monocrystalline and bifacial panels for maximum energy generation.',
    specLabel: 'Tier-1 Mono & Bifacial · 25-Yr Performance',
  },
  {
    id: 'inverters',
    name: 'Inverters',
    category: 'hardware',
    image: '/assets/sky/prod-inverter.jpg',
    description: 'Reliable on-grid and hybrid inverters for stable, high-yield power conversion.',
    specLabel: 'On-Grid & Hybrid · Smart MPPT Tracking',
  },
  {
    id: 'batteries',
    name: 'Batteries',
    category: 'hardware',
    image: '/assets/sky/prod-battery.jpg',
    description: 'Advanced lithium battery storage for seamless backup and long-cycle energy security.',
    specLabel: 'LiFePO4 Storage · Deep Cycle Backup',
  },
  {
    id: 'mounting',
    name: 'Mounting Systems',
    category: 'hardware',
    image: '/assets/sky/prod-mounting.jpg',
    description: 'Durable weather-resistant galvanized and aluminum mounting structures engineered for wind load.',
    specLabel: 'Hot-Dip Galvanized & Aluminum · Anti-Corrosion',
  },
  {
    id: 'equipment',
    name: 'Protection Equipment',
    category: 'hardware',
    image: '/assets/sky/prod-equipment.jpg',
    description: 'Complete AC/DC surge arresters, breakers, and earthing devices for safe plant operation.',
    specLabel: 'DC/AC Breakers · SPD & Earthing',
  },
  {
    id: 'accessories',
    name: 'Cables & Accessories',
    category: 'hardware',
    image: '/assets/sky/prod-accessories.jpg',
    description: 'UV-resistant DC solar cables, original MC4 connectors, and weatherproof conduit accessories.',
    specLabel: 'TUV-Rated DC Cable · IP68 Connectors',
  },
  {
    id: 'green-meter',
    name: 'Green Meter',
    category: 'monitoring',
    image: '/assets/sky/prod-green-meter.jpg',
    description: 'Bi-directional net metering solutions for accurate electricity import and export measurement.',
    specLabel: 'Bi-Directional · Net Billing Ready',
  },
  {
    id: 'ami-meter',
    name: 'AMI Meter',
    category: 'monitoring',
    image: '/assets/sky/prod-ami-meter.jpg',
    description: 'Advanced Metering Infrastructure for smart monitoring, remote data collection, and billing accuracy.',
    specLabel: 'Remote Telemetry · Smart Grid Sync',
  },
  {
    id: 'zero-export',
    name: 'Zero Export Device',
    category: 'monitoring',
    image: '/assets/sky/prod-zero-export.jpg',
    description: 'Prevents excess solar power from feeding into the grid for controlled facility energy management.',
    specLabel: 'Dynamic Feed-In Limiting · Commercial Grade',
  },
  {
    id: 'scada',
    name: 'SCADA System',
    category: 'monitoring',
    image: '/assets/sky/prod-scada.jpg',
    description: 'Real-time plant monitoring with remote access to live performance data, reports, and alerts.',
    specLabel: 'Multi-Site Telemetry · Automated Alerts',
  },
  {
    id: 'energy-mgmt',
    name: 'Energy Monitoring & Management',
    category: 'monitoring',
    image: '/assets/sky/prod-energy-mgmt.jpg',
    description: 'Intelligent tracking of solar production, load distribution, and grid interaction in one dashboard.',
    specLabel: 'Cloud & Mobile Sync · Fault Diagnostics',
  },
  {
    id: 'epm',
    name: 'EPM — Export Power Manager',
    category: 'monitoring',
    image: '/assets/sky/prod-epm.jpg',
    description: 'Monitors and regulates solar power export to the grid for balanced, compliant industrial operation.',
    specLabel: 'Active Export Control · Multi-Inverter',
  },
];

export interface CertificationItem {
  code: string;
  title: string;
  description: string;
  logo: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    code: 'SECP',
    title: 'Securities & Exchange Commission of Pakistan',
    description: 'Registered with SECP demonstrating legal corporate status and transparent operations.',
    logo: '/assets/sky/certs/cert-secp.png',
  },
  {
    code: 'FBR / NTN',
    title: 'Federal Board of Revenue',
    description: 'Registered with FBR and compliant with national tax regulations.',
    logo: '/assets/sky/certs/cert-fbr.png',
  },
  {
    code: 'PEC',
    title: 'Pakistan Engineering Council',
    description: 'PEC registration reflecting adherence to professional engineering standards.',
    logo: '/assets/sky/certs/cert-pec.png',
  },
  {
    code: 'GCCI',
    title: 'Gujranwala Chamber of Commerce & Industry',
    description: 'Active membership supporting regional business and industrial development.',
    logo: '/assets/sky/certs/cert-gcci.png',
  },
  {
    code: 'Quality & Safety',
    title: 'Quality & Safety Compliance',
    description: 'Commitment to quality workmanship, operational safety, and reliable installation.',
    logo: '/assets/sky/certs/cert-quality-safety.png',
  },
  {
    code: 'Authorized Partner',
    title: 'Authorized Solar Partner',
    description: 'Partnership with trusted global solar technology and equipment brands.',
    logo: '/assets/sky/certs/cert-solar-partner.png',
  },
];

export const INTERNATIONAL_STANDARDS: CertificationItem[] = [
  {
    code: 'ISO',
    title: 'Quality Management Standards',
    description: 'Structured project delivery and quality management discipline.',
    logo: '/assets/sky/certs/cert-iso.png',
  },
  {
    code: 'IEC',
    title: 'International Electrotechnical Standards',
    description: 'Compliant solar PV modules, inverters, and grid protection hardware.',
    logo: '/assets/sky/certs/cert-iec.png',
  },
  {
    code: 'CE',
    title: 'Conformity with European Standards',
    description: 'Certified electrical safety and electromagnetic compatibility.',
    logo: '/assets/sky/certs/cert-ce.png',
  },
  {
    code: 'TÜV',
    title: 'Product Safety & Performance',
    description: 'Independently tested durability under harsh weather conditions.',
    logo: '/assets/sky/certs/cert-tuv.png',
  },
  {
    code: 'RoHS',
    title: 'Hazardous Substances Compliance',
    description: 'Environmentally responsible, lead-free electronics manufacturing.',
    logo: '/assets/sky/certs/cert-rohs.png',
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'solar-farm',
    kicker: 'Utility-scale installation',
    title: 'Solar farm',
    image: '/assets/sky/project-solar-farm.jpg',
    span: 'wide',
    location: 'Punjab Agricultural & Utility Belt',
    capacity: '500 kW Ground-Mount Array',
    sector: 'Agricultural',
    summary: 'High-yield ground-mounted bifacial solar installation engineered to power continuous agricultural irrigation and rural operations without diesel reliance.',
    annualOutput: '780,000+ kWh / year',
    co2Saved: '490 tonnes CO₂ / year',
  },
  {
    id: 'city-rooftop',
    kicker: 'Commercial solar',
    title: 'City rooftop',
    image: '/assets/sky/project-city-rooftop.jpg',
    span: 'standard',
    location: 'Lahore Commercial District',
    capacity: '120 kW On-Grid Rooftop',
    sector: 'Commercial',
    summary: 'Elevated urban rooftop array maximizing constrained commercial roof space with high-efficiency inverters and net metering integration.',
    annualOutput: '178,000+ kWh / year',
    co2Saved: '112 tonnes CO₂ / year',
  },
  {
    id: 'home-solar',
    kicker: 'Residential installation',
    title: 'Home solar',
    image: '/assets/sky/project-home-solar.jpg',
    span: 'standard',
    location: 'Model Town, Gujranwala',
    capacity: '15 kW Hybrid + Lithium Backup',
    sector: 'Residential',
    summary: 'Flush-mounted architectural residential array delivering round-the-clock household comfort and zero monthly grid bills via net metering.',
    annualOutput: '22,500+ kWh / year',
    co2Saved: '14 tonnes CO₂ / year',
  },
  {
    id: 'rooftop-system',
    kicker: 'Commercial installation',
    title: 'Rooftop system',
    image: '/assets/sky/project-commercial-rooftop.jpg',
    span: 'wide',
    location: 'Sialkot Industrial Estate',
    capacity: '350 kW Industrial Shed Array',
    sector: 'Industrial',
    summary: 'Non-penetrating clamped mounting solution across a large manufacturing shed, slashing daytime production energy overhead with SCADA telemetry.',
    annualOutput: '530,000+ kWh / year',
    co2Saved: '335 tonnes CO₂ / year',
  },
];

export interface ClientLogoItem {
  name: string;
  sector: string;
  logo: string;
}

export const HAPPY_CLIENTS: ClientLogoItem[] = [
  { name: 'The Bank of Punjab', sector: 'Banking', logo: '/assets/sky/clients/client-bop.png' },
  { name: 'Pakistan State Oil (PSO)', sector: 'Energy', logo: '/assets/sky/clients/client-pso.png' },
  { name: 'Kinara Hotel', sector: 'Hospitality', logo: '/assets/sky/clients/client-kinara.png' },
  { name: 'AK Plastics', sector: 'Manufacturing', logo: '/assets/sky/clients/client-ak-plastics.png' },
  { name: 'New Al-Hilal Flour Mills', sector: 'Agro Industry', logo: '/assets/sky/clients/client-nafm.png' },
  { name: 'Ittefaq Foods', sector: 'Food & Poultry', logo: '/assets/sky/clients/client-ittefaq.png' },
  { name: 'Shelton Hotel', sector: 'Hospitality', logo: '/assets/sky/clients/client-shelton.png' },
  { name: 'Sublime', sector: 'Food & Beverage', logo: '/assets/sky/clients/client-sublime.png' },
  { name: 'Al-Rai Flour Mills', sector: 'Agro Industry', logo: '/assets/sky/clients/client-al-rai.png' },
  { name: 'Cheema Rice Mill', sector: 'Agro Industry', logo: '/assets/sky/clients/client-cheema.png' },
  { name: 'SK Fans', sector: 'Manufacturing', logo: '/assets/sky/clients/client-sk-fans.png' },
  { name: 'Commercial Partner', sector: 'Enterprise', logo: '/assets/sky/clients/client-tariq.png' },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote: 'Excellent solar installation with reliable performance and professional service.',
    author: 'Asif Mughal',
    company: 'Sufi Metal Industry',
    initials: 'A',
    system: 'Industrial Solar Plant',
  },
  {
    quote: 'Efficient solar solution, smooth installation, and outstanding technical support.',
    author: 'Zahid Hussain Butt',
    company: 'Pak Plastic Industry',
    initials: 'Z',
    system: 'Commercial Manufacturing Array',
  },
  {
    quote: 'Quality workmanship, dependable service, and excellent project management.',
    author: 'Ch Kashif Shahzad',
    company: 'Life Care PPRC',
    initials: 'C',
    system: 'Industrial Facility System',
  },
  {
    quote: 'Reliable solar system with professional installation and great customer support.',
    author: 'CH Zaka Ullah',
    company: 'Cheema Poultry Group',
    initials: 'C',
    system: 'Agricultural & Farm Solar',
  },
];

export const OFFICES: OfficeLocation[] = [
  {
    id: 'lahore',
    label: 'Head Office',
    city: 'Lahore',
    address: 'Darogha Wala, Basi Chowk, Lahore',
    phone: '042 6660 213',
    phoneHref: 'tel:+92426660213',
    whatsapp: '0321-7122400',
    whatsappHref: 'https://wa.me/923217122400',
  },
  {
    id: 'gujranwala',
    label: 'Gujranwala Office',
    city: 'Gujranwala',
    address: 'GBC, 2nd Floor, opposite Chamber of Commerce, Trust Plaza, Model Town',
    phone: '055-3252256',
    phoneHref: 'tel:+92553252256',
    whatsapp: '0300-8200656',
    whatsappHref: 'https://wa.me/923008200656',
  },
  {
    id: 'sialkot',
    label: 'Sialkot Office',
    city: 'Sialkot',
    address: 'SBC, 5th Floor, Office #505, Paris Road',
    phone: '052 4260 546',
    phoneHref: 'tel:+92524260546',
    whatsapp: '0310-9607000',
    whatsappHref: 'https://wa.me/923109607000',
  },
];

export type FaqCategory = 'All' | 'Residential' | 'Commercial' | 'Maintenance';

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'All'>;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-sizing',
    category: 'Residential',
    question: 'How do I know what kW solar system size my home needs?',
    answer:
      'Every SKY Solar Energy installation starts with a load assessment of your past 12 months of electricity bills, peak air-conditioning or appliance usage, and available unshaded roof space. Most residential systems in Pakistan range between 10 kW and 30 kW depending on household load.',
  },
  {
    id: 'faq-hybrid-vs-ongrid',
    category: 'Residential',
    question: 'Should I choose an On-Grid or a Hybrid solar system?',
    answer:
      'An On-Grid system feeds surplus daytime power to the utility grid via a Green Meter to maximize bill savings at the lowest upfront cost. A Hybrid system adds lithium battery storage so essential home or clinic loads continue running seamlessly during grid outages or load-shedding.',
  },
  {
    id: 'faq-commercial-roi',
    category: 'Commercial',
    question: 'How do commercial and industrial solar systems cut daytime operating costs?',
    answer:
      'Offices, restaurants, hospitals, and factories consume the majority of their electricity during peak sunlight hours (30 kW to 1 MW+). Generating your own solar power directly offsets high commercial daytime tariffs, while Export Power Managers (EPM) or Zero Export Devices keep facility distribution balanced and compliant.',
  },
  {
    id: 'faq-net-metering',
    category: 'Commercial',
    question: 'Does SKY Solar Energy handle Green Meter and net billing approvals?',
    answer:
      'Yes. Our engineering and compliance desk manages the complete net metering lifecycle—from PEC-compliant technical drawings and bi-directional Green Meter or AMI Meter installation to utility documentation and grid synchronization.',
  },
  {
    id: 'faq-timeline',
    category: 'Commercial',
    question: 'How long does a typical installation take from site survey to handover?',
    answer:
      'Following consultation and physical site assessment, residential installations are typically mounted, wired, and commissioned within 3 to 5 working days. Larger commercial and industrial rooftop or ground-mount plants follow a scheduled milestone timeline agreed in your customized proposal.',
  },
  {
    id: 'faq-roof-safety',
    category: 'Residential',
    question: 'Will solar mounting damage my home roof or industrial factory shed?',
    answer:
      'No. Our structural team evaluates roof type before selecting hot-dip galvanized or anodized aluminum mounting systems. Flat concrete roofs use waterproofed anchoring, and metal industrial sheds use non-penetrating standing-seam clamps engineered for local wind loads.',
  },
  {
    id: 'faq-monitoring',
    category: 'Maintenance',
    question: 'How can I track daily solar production and savings after installation?',
    answer:
      'Every system connects to the SKY Mobile Monitoring App (for homes and businesses) or our SCADA telemetry platform (for large commercial and industrial plants), letting you view real-time solar generation, battery state of charge, and grid export from anywhere.',
  },
  {
    id: 'faq-cleaning-care',
    category: 'Maintenance',
    question: 'What ongoing maintenance and panel cleaning do solar systems require?',
    answer:
      'Dust accumulation can noticeably reduce panel output across Punjab and urban centers. SKY Solar Energy provides scheduled professional solar panel cleaning, inverter diagnostics, electrical torque checks, and rapid support from our Lahore, Gujranwala, and Sialkot service teams.',
  },
];

export type GalleryCategory =
  | 'All'
  | 'Residential'
  | 'Commercial'
  | 'Industrial'
  | 'Agricultural'
  | 'Maintenance';

export interface GalleryProject {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  location: string;
  capacity: string;
  systemType: string;
  image: string;
  annualOutput: string;
  co2Saved: string;
  suggestedBillPkr: number;
  summary: string;
}

export const GALLERY_PROJECTS: GalleryProject[] = [
  {
    id: 'gal-solar-farm',
    title: 'Utility-Scale Agricultural Solar Farm',
    category: 'Agricultural',
    location: 'Punjab Rural Belt',
    capacity: '500 kW',
    systemType: 'Ground-Mount On-Grid',
    image: '/assets/sky/project-solar-farm.jpg',
    annualOutput: '780,000 kWh / yr',
    co2Saved: '490 tonnes / yr',
    suggestedBillPkr: 900000,
    summary:
      'High-yield ground-mounted bifacial solar installation engineered to power continuous agricultural irrigation, tube wells, and rural operations without diesel reliance.',
  },
  {
    id: 'gal-industrial-shed',
    title: 'Sialkot Industrial Shed Rooftop Plant',
    category: 'Industrial',
    location: 'Sialkot Industrial Estate',
    capacity: '350 kW',
    systemType: 'Non-Penetrating Shed Array + SCADA',
    image: '/assets/sky/project-commercial-rooftop.jpg',
    annualOutput: '530,000 kWh / yr',
    co2Saved: '335 tonnes / yr',
    suggestedBillPkr: 1200000,
    summary:
      'Clamped galvanized mounting across a large manufacturing shed, cutting daytime production overhead with live SCADA monitoring and Export Power Management.',
  },
  {
    id: 'gal-city-rooftop',
    title: 'Lahore Commercial Plaza Rooftop',
    category: 'Commercial',
    location: 'Gulberg, Lahore',
    capacity: '120 kW',
    systemType: 'On-Grid + Green Meter',
    image: '/assets/sky/project-city-rooftop.jpg',
    annualOutput: '178,000 kWh / yr',
    co2Saved: '112 tonnes / yr',
    suggestedBillPkr: 420000,
    summary:
      'Elevated commercial array maximizing urban rooftop footprint with high-efficiency inverters and bi-directional net metering.',
  },
  {
    id: 'gal-skyline-complex',
    title: 'Corporate Complex Sunset Array',
    category: 'Commercial',
    location: 'Lahore Business District',
    capacity: '200 kW',
    systemType: 'On-Grid + AMI Telemetry',
    image: '/assets/sky/project-skyline-sunset.jpg',
    annualOutput: '305,000 kWh / yr',
    co2Saved: '192 tonnes / yr',
    suggestedBillPkr: 650000,
    summary:
      'Multi-roof commercial complex utilizing Tier-1 monocrystalline panels and remote AMI metering for peak daytime HVAC load reduction.',
  },
  {
    id: 'gal-home-hybrid',
    title: 'Model Town Hybrid Residence',
    category: 'Residential',
    location: 'Model Town, Gujranwala',
    capacity: '15 kW',
    systemType: 'Hybrid + Lithium Backup',
    image: '/assets/sky/project-home-solar.jpg',
    annualOutput: '22,500 kWh / yr',
    co2Saved: '14 tonnes / yr',
    suggestedBillPkr: 65000,
    summary:
      'Flush-mounted architectural residential array delivering round-the-clock household backup and near-zero grid electricity bills via net metering.',
  },
  {
    id: 'gal-townhouse-row',
    title: 'Modern Residential Villa Cluster',
    category: 'Residential',
    location: 'DHA, Lahore',
    capacity: '25 kW',
    systemType: 'Hybrid + Mobile App Monitoring',
    image: '/assets/sky/project-townhouse.jpg',
    annualOutput: '37,800 kWh / yr',
    co2Saved: '24 tonnes / yr',
    suggestedBillPkr: 110000,
    summary:
      'High-efficiency pitched-roof solar deployment engineered for multi-AC summer demand with real-time SKY Mobile Monitoring App tracking.',
  },
  {
    id: 'gal-urban-tower',
    title: 'High-Rise Commercial Tower Deck',
    category: 'Industrial',
    location: 'Central Punjab',
    capacity: '180 kW',
    systemType: 'On-Grid + Zero Export Control',
    image: '/assets/sky/project-urban-tower.jpg',
    annualOutput: '270,000 kWh / yr',
    co2Saved: '170 tonnes / yr',
    suggestedBillPkr: 580000,
    summary:
      'Wind-tested high-elevation rooftop system integrated with Zero Export protection and automated inverter load balancing.',
  },
  {
    id: 'gal-panel-cleaning',
    title: 'Commercial Array Cleaning & O&M',
    category: 'Maintenance',
    location: 'Gujranwala & Sialkot',
    capacity: 'All Plant Sizes',
    systemType: 'Preventive O&M & Cleaning',
    image: '/assets/sky/cleaning-1.jpg',
    annualOutput: '+18% Yield Recovery',
    co2Saved: 'Full Warranty Care',
    suggestedBillPkr: 150000,
    summary:
      'Scheduled deionized water-brush panel cleaning, thermal diagnostics, and electrical torque verification to keep commercial arrays at peak output.',
  },
  {
    id: 'gal-field-commissioning',
    title: 'Site Survey & Field Commissioning',
    category: 'Agricultural',
    location: 'Across 25+ Cities',
    capacity: '250 kW',
    systemType: 'Engineering & Handover',
    image: '/assets/sky/project-field-survey.jpg',
    annualOutput: '385,000 kWh / yr',
    co2Saved: '242 tonnes / yr',
    suggestedBillPkr: 500000,
    summary:
      'On-site structural evaluation, string voltage testing, and formal handover led by PEC-registered SKY Solar Energy engineers.',
  },
];
