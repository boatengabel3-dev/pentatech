import type { Data, Item } from './types';

/**
 * Starter content, taken from the original Pentatech site.
 * - Shown automatically until the database has content.
 * - "Import starter content" in the admin copies it into Supabase.
 * Team profiles were sample placeholders in the original, so they start unpublished.
 */
type Seed = { data: Data; published?: boolean };

const S: Record<string, Seed[]> = {
  projects: [
    {
      data: {
        title: 'Afriversity',
        category: 'EdTech / Artificial Intelligence',
        status: 'In Development',
        year: '2026',
        summary:
          'An AI-powered platform helping African students discover universities, educational opportunities and academic pathways.',
        description:
          'Afriversity leverages tailored machine learning models to analyze student academic interests, geographic preferences, and scholarship eligibility to recommend optimal university admissions and higher education pathways across Africa and globally.',
        image: '',
        lead: 'Education Systems Lab',
        tags: ['EdTech', 'AI Recommender', 'Higher Education', 'Admissions'],
        featured: true,
      },
    },
    {
      data: {
        title: 'EduBridge AI',
        category: 'Inclusive Education / AI',
        status: 'Active R&D',
        year: '2026',
        summary:
          'An AI-assisted platform designed to support teachers and improve inclusive learning opportunities for children.',
        description:
          'EduBridge AI empowers educators with automated lesson differentiation, multimodal instructional prompts, and inclusive pedagogical assistance tailored for neurodiverse learners and underserved classrooms across the African continent.',
        image: '',
        lead: 'Inclusive Cognition Group',
        tags: ['Inclusive Learning', 'Assistive AI', 'Teacher Support', 'Accessibility'],
        featured: true,
      },
    },
    {
      data: {
        title: 'AgriTrust AI',
        category: 'AgriTech / FinTech',
        status: 'Field Testing',
        year: '2026',
        summary: 'A platform helping farmers access agricultural financing, inputs, tools and farming resources.',
        description:
          'AgriTrust AI bridges smallholder farming cooperatives with micro-lenders and supplier networks by synthesizing satellite remote sensing, weather telemetry, and verified farm output data to de-risk agricultural credit and input supply.',
        image: '',
        lead: 'Agri-Intelligence Unit',
        tags: ['AgriTech', 'Rural Credit', 'Input Sourcing', 'Farm Telemetry'],
        featured: true,
      },
    },
    {
      data: {
        title: 'FinBridge',
        category: 'FinTech',
        status: 'Prototype',
        year: '2025',
        summary:
          'An alternative-data financial intelligence concept exploring improved access to nano-loans and financial services.',
        description:
          'FinBridge explores non-traditional transaction signals and mobile ledger analytics to establish equitable credit scoring for unbanked entrepreneurs and nano-merchants, enabling instant, fair-rate micro-capital access.',
        image: '',
        lead: 'Financial Systems Division',
        tags: ['FinTech', 'Alternative Data', 'Nano-Loans', 'Financial Inclusion'],
        featured: true,
      },
    },
    {
      data: {
        title: 'Autonomous Logistics Drone System',
        category: 'Autonomous Systems',
        status: 'Field Testing',
        year: '2026',
        summary: 'Long-range cargo drone platform engineered for remote last-mile medical and infrastructure delivery.',
        description:
          'Autonomous vertical flight platform operating in remote corridors with fail-safe RTOS firmware and computer vision obstacle detection.',
        image: '',
        lead: 'Pentatech Hardware Lab',
        tags: ['Robotics', 'Aero', 'Telemetry'],
        featured: false,
      },
    },
    {
      data: {
        title: 'Decentralized Solar Microgrid Architecture',
        category: 'Clean Energy',
        status: 'Production',
        year: '2025',
        summary:
          'Intelligent high-efficiency battery storage and power redistribution network for off-grid industrial nodes.',
        description:
          'Modular renewable microgrid deployment with solid-state inverters and adaptive grid-forming load balancing.',
        image: '',
        lead: 'Pentatech Energy Group',
        tags: ['Renewable Energy', 'Microgrid', 'IoT'],
        featured: false,
      },
    },
  ],

  innovation: [
    {
      data: {
        title: 'Artificial Intelligence & Machine Learning',
        description:
          'Developing proprietary foundation models, natural language processing for African languages, and computer vision systems tailored for low-resource devices.',
        image: '',
        tags: ['Neural Models', 'African NLP', 'Vision SLAM', 'Edge Inference'],
      },
    },
    {
      data: {
        title: 'Software Engineering',
        description:
          'Architecting high-concurrency cloud and distributed systems, verifiable firmware pipelines, and resilient decentralized applications.',
        image: '',
        tags: ['Distributed Systems', 'Cloud Native', 'API Protocols', 'RTOS'],
      },
    },
    {
      data: {
        title: 'Financial Technology',
        description:
          'Pioneering alternative credit algorithms, cross-border settlement protocols, and decentralized payment infrastructure for emerging markets.',
        image: '',
        tags: ['Nano-Credit', 'Alternative Data', 'Sovereign Clearing', 'Web3 Rails'],
      },
    },
    {
      data: {
        title: 'Agricultural Technology',
        description:
          'Deploying sensor networks, satellite crop diagnostics, and algorithmic resource allocation systems to boost smallholder resilience.',
        image: '',
        tags: ['Precision Farming', 'Soil Sensors', 'Yield Forecasting', 'Agrifinance'],
      },
    },
    {
      data: {
        title: 'Educational Technology',
        description:
          'Engineering adaptive learning tools, intelligent tutor systems, and inclusive academic discovery platforms for African youth.',
        image: '',
        tags: ['Inclusive Learning', 'Adaptive Tutoring', 'Discovery AI', 'EdTech'],
      },
    },
    {
      data: {
        title: 'Climate Technology',
        description:
          'Designing modular renewable energy controllers, solid-state battery thermal systems, and microgrid management networks.',
        image: '',
        tags: ['Microgrids', 'Clean Energy', 'Carbon Telemetry', 'Energy Storage'],
      },
    },
    {
      data: {
        title: 'Research & Development',
        description:
          'Conducting foundational inquiry into embedded cryptography, hardware enclaves, material science, and applied mathematics.',
        image: '',
        tags: ['Cryptographic Hardware', 'Sensors', 'Patents', 'Applied Science'],
      },
    },
    {
      data: {
        title: 'Emerging Technologies',
        description:
          'Prototyping autonomous robotics, drone aerospace mechanics, spatial computing, and next-generation connectivity nodes.',
        image: '',
        tags: ['Autonomous Flight', 'Robotics', 'Quantum Readiness', 'Spatial Tech'],
      },
    },
  ],

  achievements: [
    {
      data: {
        title: 'First Place — ALX',
        position: '1st Place',
        issuer: 'ALX',
        category: 'Venture & Engineering Award',
        year: '2025',
        date: 'November 2025',
        tier: 'gold',
        description:
          'Awarded 1st Place in the prestigious ALX venture and engineering innovation showcase for outstanding technological execution and high-impact African product design.',
        image: '',
        featured: true,
      },
    },
    {
      data: {
        title: 'Fourth Place — PanAfrica AI & Innovation Challenge',
        position: '4th Place',
        issuer: 'PanAfrica AI & Innovation Challenge',
        category: 'Continental Competition',
        year: '2026',
        date: 'February 2026',
        tier: 'finalist',
        description:
          'Honored with 4th Place at the continental PanAfrica AI & Innovation Challenge 2026, recognized among elite technological initiatives across Africa for innovation in sovereign AI architectures.',
        image: '',
        featured: true,
      },
    },
    {
      data: {
        title: 'Continental Innovation Laureate',
        position: 'Honoree',
        issuer: 'African Technology Consortium',
        category: 'International Honor',
        year: '2025',
        date: 'June 2025',
        tier: 'silver',
        description:
          'Recognized for pioneering decentralized technology architectures engineered for regional industrial sovereignty.',
        image: '',
        featured: false,
      },
    },
    {
      data: {
        title: 'Modular Microgrid Topology Patent',
        position: 'Patent Granted',
        issuer: 'Regional Intellectual Property Organization',
        category: 'Patent Granted',
        year: '2024',
        date: 'December 2024',
        tier: 'bronze',
        description:
          'Patent secured for adaptive high-voltage solar DC bus architecture with solid-state load switching.',
        image: '',
        featured: false,
      },
    },
  ],

  events: [
    {
      data: {
        title: 'Pentatech Annual Innovation Symposium',
        category: 'Technical Summit',
        date: 'Oct 18 – 20, 2026',
        location: 'Innovation Campus Auditorium & Global Live Stream',
        description:
          'Flagship gathering uniting African researchers, software engineers, and international innovators to showcase upcoming breakthroughs.',
        status: 'Registration Open',
        image: '',
        link: '/join',
      },
    },
    {
      data: {
        title: 'AI & EdTech Hackathon Sprint',
        category: 'Hackathon',
        date: 'Nov 12 – 14, 2026',
        location: 'Pentatech Maker Hub Lab 4',
        description:
          '48-hour intensive engineering sprint focused on inclusive education models and agricultural telemetry datasets.',
        status: 'Upcoming',
        image: '',
        link: '/join',
      },
    },
    {
      data: {
        title: 'FinTech Financial Intelligence Masterclass',
        category: 'Maker Workshop',
        date: 'Dec 05, 2026',
        location: 'Virtual Workshop Series',
        description:
          'Hands-on masterclass in alternative data scoring, nano-credit architectures, and secure financial APIs.',
        status: 'Upcoming',
        image: '',
        link: '/join',
      },
    },
  ],

  team: [
    {
      published: false,
      data: {
        name: 'Executive Lead',
        role: 'Director of Technology & Strategy',
        department: 'Executive Leadership',
        bio: 'Replace this sample with a real biography, then tick "Published".',
        avatar: '',
      },
    },
    {
      published: false,
      data: {
        name: 'Lead Robotics Fellow',
        role: 'Principal Autonomous Systems Engineer',
        department: 'Robotics & Hardware',
        bio: 'Replace this sample with a real biography, then tick "Published".',
        avatar: '',
      },
    },
    {
      published: false,
      data: {
        name: 'Chief Scientist',
        role: 'Head of Computational AI Lab',
        department: 'AI & Computational Systems',
        bio: 'Replace this sample with a real biography, then tick "Published".',
        avatar: '',
      },
    },
    {
      published: false,
      data: {
        name: 'Head of Energy Systems',
        role: 'Director of Renewable Microgrid Infrastructure',
        department: 'Energy & Infrastructure',
        bio: 'Replace this sample with a real biography, then tick "Published".',
        avatar: '',
      },
    },
  ],

  partners: [
    {
      data: {
        name: 'Pan-African Science Foundation',
        tier: 'Strategic Partner',
        description:
          'Institutional research alliance co-funding advanced scientific infrastructure and compute clusters.',
        logo: '',
        website: '',
      },
    },
    {
      data: {
        name: 'ALX Ecosystem Partners',
        tier: 'Venture & Grants',
        description:
          'Collaborative partnership supporting early-stage technical innovation and high-growth African builders.',
        logo: '',
        website: 'https://alxafrica.com',
      },
    },
    {
      data: {
        name: 'PanAfrica AI Consortium',
        tier: 'Academic & Research',
        description:
          'Continental alliance accelerating practical AI research and inclusive educational technology across Africa.',
        logo: '',
        website: '',
      },
    },
    {
      data: {
        name: 'Future Horizon Ventures',
        tier: 'Industry Partner',
        description: 'Early-stage deeptech incubation and international commercialization support.',
        logo: '',
        website: '',
      },
    },
  ],

  chapters: [
    { data: { city: 'Accra Chapter', country: 'Ghana', focus: 'Autonomous Systems & Drone Aerodynamics', members: '120+ Fellows' } },
    { data: { city: 'Nairobi Chapter', country: 'Kenya', focus: 'Edge Neural Computing & IoT Telemetry', members: '145+ Fellows' } },
    { data: { city: 'Lagos Chapter', country: 'Nigeria', focus: 'Sovereign Fintech & Cryptographic Protocols', members: '160+ Fellows' } },
    { data: { city: 'Kigali Chapter', country: 'Rwanda', focus: 'Clean Energy Microgrids & Hardware Firmware', members: '95+ Fellows' } },
  ],

  programs: [
    {
      data: {
        title: 'Makerspace Open Lab Sessions',
        description:
          'Weekly community fabrication jams with access to precision CNC equipment, oscilloscope stations, and 3D printing farms.',
      },
    },
    {
      data: {
        title: 'Deeptech Residency Fellowships',
        description:
          'Three-month sponsored fellowships pairing high-aptitude African graduates with senior systems architects.',
      },
    },
    {
      data: {
        title: 'Open Source Hardware Repository',
        description:
          'Collaborative open-source CAD models, KiCAD PCB schematics, and C++ RTOS libraries maintained by our engineering working groups.',
      },
    },
    {
      data: {
        title: 'Pan-African Hackathons',
        description:
          'Intensive annual 48-hour hardware and AI prototyping challenges with direct project funding for winning prototypes.',
      },
    },
  ],

  community: [
    {
      data: {
        title: 'Maker Spaces & Hardware Hubs',
        description:
          'Physical prototyping labs equipped with PCB mills, 3D printers, laser cutters, and high-frequency RF testbenches accessible to active members.',
        linkLabel: 'Learn about lab access',
      },
    },
    {
      data: {
        title: 'Fellowship & Mentorship',
        description:
          'Structured technical mentorship pairing early-career fellows with senior staff engineers from global technology institutes and deeptech founders.',
        linkLabel: 'View mentorship pathways',
      },
    },
    {
      data: {
        title: 'Continental Sprints',
        description:
          'Fast-paced 72-hour engineering sprints tackling pressing regional problems in agricultural telemetry, renewable energy distribution, and logistics.',
        linkLabel: 'See upcoming hackathons',
      },
    },
  ],

  pillars: [
    {
      data: {
        title: 'Sovereign Engineering',
        tag: 'Hardware & Embedded OS',
        description:
          'Building full-stack hardware and autonomous software tailored specifically for African resilience, energy independence, and global technological competitiveness.',
      },
    },
    {
      data: {
        title: 'Borderless Fellowship',
        tag: 'Continental Network',
        description:
          'Bridging universities, research laboratories, and industry titans across Ghana, Kenya, Nigeria, Rwanda, and the worldwide African tech diaspora.',
      },
    },
    {
      data: {
        title: 'High-Impact Deployments',
        tag: 'Field Proven Solutions',
        description:
          'Transitioning research prototypes directly into field production deployments across agriculture telemetry, decentralized energy microgrids, and diagnostic platforms.',
      },
    },
  ],

  metrics: [
    { data: { value: '1st Place', label: 'ALX laurels' } },
    { data: { value: '4+ Systems', label: 'Deployed' } },
    { data: { value: 'Pan-Africa', label: 'Connected nodes' } },
    { data: { value: '100%', label: 'Sovereign core' } },
  ],

  values: [
    {
      data: {
        title: 'African Ingenuity',
        description:
          'Grounding high-tech innovation in real local constraints to build radically resilient systems that outperform conventional technology.',
      },
    },
    {
      data: {
        title: 'Engineering Rigor',
        description:
          'Adhering to world-class aerospace, electrical, and computational standards across all prototyping and production lines.',
      },
    },
    {
      data: {
        title: 'Radical Collaboration',
        description:
          'Breaking geographical borders across the African continent to share open-source telemetry, schematics, and discoveries.',
      },
    },
    {
      data: {
        title: 'Technological Sovereignty',
        description:
          'Creating indigenous capacity in silicon prototyping, robotics, and energy storage so our continent commands its own technological destiny.',
      },
    },
  ],

  milestones: [
    {
      data: {
        year: '2023',
        title: 'Genesis of Pentatech Collective',
        description:
          'Founded by five robotics and computer engineering fellows seeking a unified African technology research institute.',
      },
    },
    {
      data: {
        year: '2024',
        title: 'First Field Autonomous Flights',
        description:
          'Deployed initial long-range humanitarian cargo delivery drone prototypes across rural regional corridors.',
      },
    },
    {
      data: {
        year: '2025',
        title: 'Decentralized Microgrid Commissioning',
        description:
          'Successfully launched off-grid smart inverter architectures for clean industrial energy distribution.',
      },
    },
    {
      data: {
        year: '2026',
        title: 'Continental Hub Network & Global Alliances',
        description:
          'Expanded to 18 active fabrication nodes uniting hundreds of research fellows and international engineering partners.',
      },
    },
  ],

  hubs: [
    {
      data: {
        city: 'Accra Innovation Campus',
        country: 'Ghana (West Africa)',
        role: 'Headquarters & Aeromechanical Test Flight Ground',
        email: '',
      },
    },
    {
      data: {
        city: 'Nairobi Technology Hub',
        country: 'Kenya (East Africa)',
        role: 'Edge Computing & Distributed Sensor Networks',
        email: '',
      },
    },
    {
      data: {
        city: 'Lagos Prototyping Center',
        country: 'Nigeria (West Africa)',
        role: 'Hardware Security & Decentralized Fintech R&D',
        email: '',
      },
    },
    {
      data: {
        city: 'Global Virtual Operations',
        country: 'International',
        role: 'Open-Source Firmware & Academic Peer Review',
        email: '',
      },
    },
  ],

  nav: [
    { data: { label: 'Work', path: '/projects' } },
    { data: { label: 'Innovation', path: '/innovation' } },
    { data: { label: 'Achievements', path: '/achievements' } },
    { data: { label: 'About', path: '/about' } },
    { data: { label: 'Community', path: '/community' } },
    { data: { label: 'Partners', path: '/partnerships' } },
    { data: { label: 'Contact', path: '/contact' } },
  ],
};

export function buildSeed(): Item[] {
  const out: Item[] = [];
  for (const [collection, rows] of Object.entries(S)) {
    rows.forEach((row, index) => {
      out.push({
        id: `seed-${collection}-${index}`,
        collection,
        data: row.data,
        position: index,
        published: row.published ?? true,
      });
    });
  }
  return out;
}
