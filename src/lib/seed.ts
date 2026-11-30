import type { Data, Item } from './types';
import { MEDIA } from './media';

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
        image: '/assets/aistudio/564f1538-fddb-4830-a3e1-b8b56efe9a61_e182414e.jpeg',
        imageFit: 'contain',
        imageBg: '#06150e',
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
        image: MEDIA.symposiumHall,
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
        image: '/assets/aistudio/agri_b04c03a5.png',
        imageFit: 'contain',
        imageBg: '#faf9f5',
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
        image: MEDIA.heroHeadquarters,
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
        image: MEDIA.autonomousEngineering,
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
        image: MEDIA.researchLab,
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
        image: MEDIA.researchLab,
        tags: ['Neural Models', 'African NLP', 'Vision SLAM', 'Edge Inference'],
      },
    },
    {
      data: {
        title: 'Software Engineering',
        description:
          'Architecting high-concurrency cloud and distributed systems, verifiable firmware pipelines, and resilient decentralized applications.',
        image: MEDIA.heroHeadquarters,
        tags: ['Distributed Systems', 'Cloud Native', 'API Protocols', 'RTOS'],
      },
    },
    {
      data: {
        title: 'Financial Technology',
        description:
          'Pioneering alternative credit algorithms, cross-border settlement protocols, and decentralized payment infrastructure for emerging markets.',
        image: MEDIA.symposiumHall,
        tags: ['Nano-Credit', 'Alternative Data', 'Sovereign Clearing', 'Web3 Rails'],
      },
    },
    {
      data: {
        title: 'Agricultural Technology',
        description:
          'Deploying sensor networks, satellite crop diagnostics, and algorithmic resource allocation systems to boost smallholder resilience.',
        image: MEDIA.precisionAgritech,
        tags: ['Precision Farming', 'Soil Sensors', 'Yield Forecasting', 'Agrifinance'],
      },
    },
    {
      data: {
        title: 'Educational Technology',
        description:
          'Engineering adaptive learning tools, intelligent tutor systems, and inclusive academic discovery platforms for African youth.',
        image: MEDIA.campusComputing,
        tags: ['Inclusive Learning', 'Adaptive Tutoring', 'Discovery AI', 'EdTech'],
      },
    },
    {
      data: {
        title: 'Climate Technology',
        description:
          'Designing modular renewable energy controllers, solid-state battery thermal systems, and microgrid management networks.',
        image: MEDIA.autonomousEngineering,
        tags: ['Microgrids', 'Clean Energy', 'Carbon Telemetry', 'Energy Storage'],
      },
    },
    {
      data: {
        title: 'Research & Development',
        description:
          'Conducting foundational inquiry into embedded cryptography, hardware enclaves, material science, and applied mathematics.',
        image: MEDIA.researchLab,
        tags: ['Cryptographic Hardware', 'Sensors', 'Patents', 'Applied Science'],
      },
    },
    {
      data: {
        title: 'Emerging Technologies',
        description:
          'Prototyping autonomous robotics, drone aerospace mechanics, spatial computing, and next-generation connectivity nodes.',
        image: MEDIA.autonomousEngineering,
        tags: ['Autonomous Flight', 'Robotics', 'Quantum Readiness', 'Spatial Tech'],
      },
    },
  ],

  achievements: [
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
        image: '/assets/aistudio/pan_d17b92a4.png',
        imageFit: 'contain',
        imageBg: '#000000',
        featured: true,
      },
    },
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
        image: '/assets/aistudio/Bold_White__alx__Logo_on_Blue_224fcdef.png',
        imageFit: 'cover',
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
        image: MEDIA.achievementLaureate,
        imageFit: 'cover',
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
        image: MEDIA.achievementMicrogrid,
        imageFit: 'cover',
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
        image: MEDIA.symposiumHall,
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
        image: MEDIA.partnerAlxFounders,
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
        image: MEDIA.partnerHorizonVentures,
        link: '/join',
      },
    },
  ],

  team: [
    {
      published: true,
      data: {
        name: 'Dr. Kwame Boateng',
        role: 'Executive Director & Systems Architect',
        department: 'Executive Leadership',
        bio: 'Architects PentaTech’s sovereign AI strategy, education platforms, and institutional engineering alliances across Africa.',
        fullBio:
          'Dr. Kwame Boateng leads PentaTech’s multi-disciplinary engineering directorate across Accra, Nairobi, and Lagos. Over the past decade, he has guided cross-border systems architecture, university talent residencies, and sovereign AI infrastructure programs built specifically for resilient deployment across African institutions.',
        contributions: [
          'Architected the Afriversity AI admissions intelligence engine across 40+ partner institutions',
          'Co-led PentaTech to 1st Place at the ALX Venture & Engineering Showcase (2025)',
          'Established 18 regional fabrication nodes and fellowship chapters across 4 African countries',
        ],
        email: 'kwame.boateng@pentatech.org',
        avatar: MEDIA.teamDirector,
        portfolio: '/projects',
        linkedin: 'https://linkedin.com/company/teampentatech',
        github: 'https://github.com/teampentatech',
      },
    },
    {
      published: true,
      data: {
        name: 'Eng. Ama Serwaa Mensah',
        role: 'Principal Autonomous Systems Fellow',
        department: 'Robotics & Hardware',
        bio: 'Leads embedded RTOS flight firmware, precision telemetry avionics, and autonomous logistics drone platforms.',
        fullBio:
          'Eng. Ama Serwaa Mensah specializes in deterministic flight-control firmware, rugged composite airframes, and beyond-visual-line-of-sight telemetry. She oversees PentaTech’s aeromechanical test range in Accra, turning field reliability requirements into verifiable autonomous hardware.',
        contributions: [
          'Principal architect of the Autonomous Logistics Drone System with fail-safe RTOS avionics',
          'Directed 2024 field cargo flight trials across remote rural healthcare corridors',
          'Authored PentaTech’s open-source KiCAD flight controller & telemetry firmware stack',
        ],
        email: 'ama.mensah@pentatech.org',
        avatar: MEDIA.teamRobotics,
        portfolio: '/projects',
        linkedin: 'https://linkedin.com/company/teampentatech',
        github: 'https://github.com/teampentatech',
      },
    },
    {
      published: true,
      data: {
        name: 'Dr. Chidi Okafor',
        role: 'Chief AI & Computational Scientist',
        department: 'AI & Computational Systems',
        bio: 'Directs low-resource African language foundation models, inclusive pedagogy AI, and applied edge computer vision.',
        fullBio:
          'Dr. Chidi Okafor heads computational research at PentaTech, focusing on quantized neural architectures that run offline on modest edge devices. His work bridges foundational machine learning research with inclusive educational tools and agricultural sensing.',
        contributions: [
          'Co-created EduBridge AI multimodal differentiation models for underserved classrooms',
          'Led sovereign AI submission earning 4th Place at the PanAfrica AI & Innovation Challenge (2026)',
          'Published quantized low-resource African NLP benchmarks for edge inference hardware',
        ],
        email: 'chidi.okafor@pentatech.org',
        avatar: MEDIA.teamAiScientist,
        portfolio: '/innovation',
        linkedin: 'https://linkedin.com/company/teampentatech',
        github: 'https://github.com/teampentatech',
      },
    },
    {
      published: true,
      data: {
        name: 'Nana Yaa Darko',
        role: 'Director of Energy & Climate Systems',
        department: 'Energy & Infrastructure',
        bio: 'Pioneers solid-state microgrid load controllers, modular solar storage networks, and climate telemetry systems.',
        fullBio:
          'Nana Yaa Darko directs PentaTech’s power electronics and climate hardware laboratory. Her engineering group builds fault-tolerant DC microgrids and intelligent battery storage nodes designed to deliver continuous clean power to off-grid research hubs and rural enterprises.',
        contributions: [
          'Lead inventor on the granted Modular Microgrid Topology Patent (2024)',
          'Commissioned Decentralized Solar Microgrid Architecture across off-grid industrial nodes',
          'Designed solid-state load-balancing inverters with real-time IoT carbon telemetry',
        ],
        email: 'nana.darko@pentatech.org',
        avatar: MEDIA.teamEnergy,
        portfolio: '/innovation',
        linkedin: 'https://linkedin.com/company/teampentatech',
      },
    },
    {
      published: true,
      data: {
        name: 'Tunde Adebayo',
        role: 'Lead Financial Intelligence Architect',
        department: 'FinTech & Distributed Systems',
        bio: 'Designs alternative-data credit scoring engines, agri-finance settlement rails, and resilient distributed APIs.',
        fullBio:
          'Tunde Adebayo leads distributed software engineering and financial intelligence at PentaTech’s Lagos prototyping center. He builds privacy-preserving credit scoring pipelines and cooperative clearing protocols that expand capital access for smallholder farmers and nano-merchants.',
        contributions: [
          'Engineered AgriTrust AI satellite-and-ledger credit underwriting pipelines',
          'Built the FinBridge alternative-data nano-loan scoring prototype',
          'Architected high-concurrency cryptographic settlement APIs for mobile-first cooperatives',
        ],
        email: 'tunde.adebayo@pentatech.org',
        avatar: MEDIA.teamFintech,
        portfolio: '/projects',
        linkedin: 'https://linkedin.com/company/teampentatech',
        github: 'https://github.com/teampentatech',
      },
    },
  ],

  members: [
    {
      published: true,
      data: {
        name: 'Abena Kwarteng',
        role: 'Hardware & PCB Design Member',
        department: 'Accra Chapter',
        bio: 'Designs multi-layer embedded sensor boards and rugged field enclosures for autonomous telemetry units.',
        fullBio:
          'Abena Kwarteng collaborates within PentaTech’s Accra hardware fabrication lab on mixed-signal sensor boards, low-power telemetry nodes, and modular battery management circuits engineered for rural deployment.',
        contributions: [
          'Laid out 4-layer KiCAD sensor telemetry PCBs for agricultural weather stations',
          'Built field-serviceable IP65 enclosures for autonomous relay hardware',
          'Mentored incoming maker cohorts during annual PCB fabrication sprints',
        ],
        email: 'abena.kwarteng@pentatech.org',
        avatar: MEDIA.memberOne,
        portfolio: '/projects',
        linkedin: 'https://linkedin.com/company/teampentatech',
        github: 'https://github.com/teampentatech',
      },
    },
    {
      published: true,
      data: {
        name: 'Brian Kiprop',
        role: 'Applied Machine Learning Member',
        department: 'Nairobi Chapter',
        bio: 'Builds edge-quantized inference pipelines and agricultural computer vision benchmarks in Nairobi.',
        fullBio:
          'Brian Kiprop works on edge-optimized neural networks and lightweight speech interfaces for low-bandwidth devices across PentaTech’s Nairobi chapter, turning research datasets into field-tested mobile tools.',
        contributions: [
          'Trained quantized crop-health vision classifiers for offline mobile inspection',
          'Contributed data curation pipelines to PentaTech’s African NLP initiative',
          'Co-facilitated Nairobi edge inference benchmarking workshops',
        ],
        email: 'brian.kiprop@pentatech.org',
        avatar: MEDIA.memberTwo,
        portfolio: '/innovation',
        linkedin: 'https://linkedin.com/company/teampentatech',
        github: 'https://github.com/teampentatech',
      },
    },
    {
      published: true,
      data: {
        name: 'Zainab Bello',
        role: 'Embedded Firmware & Avionics Member',
        department: 'Lagos Chapter',
        bio: 'Develops deterministic C++ telemetry routines and sensor fusion tests for autonomous flight platforms.',
        fullBio:
          'Zainab Bello focuses on real-time embedded diagnostics, IMU sensor calibration, and ground-control telemetry protocols within the Lagos engineering chapter, validating autonomous hardware under demanding field conditions.',
        contributions: [
          'Implemented redundant sensor-fusion checks for autonomous flight logging',
          'Built automated hardware-in-the-loop test rigs for telemetry verification',
          'Documented open-source avionics commissioning checklists for chapter builders',
        ],
        email: 'zainab.bello@pentatech.org',
        avatar: MEDIA.memberThree,
        portfolio: '/projects',
        linkedin: 'https://linkedin.com/company/teampentatech',
        github: 'https://github.com/teampentatech',
      },
    },
    {
      published: true,
      data: {
        name: 'Jean-Luc Habimana',
        role: 'Clean Energy & Microgrid Member',
        department: 'Kigali Chapter',
        bio: 'Engineers smart solar load-monitoring firmware and resilient off-grid storage controllers.',
        fullBio:
          'Jean-Luc Habimana advances power electronics telemetry and modular DC microgrid monitoring from PentaTech’s Kigali hub, helping regional fabrication studios and rural hubs maintain uninterrupted clean power.',
        contributions: [
          'Developed real-time MQTT power telemetry agents for modular solar inverters',
          'Benchmarked lithium-iron-phosphate thermal balancing modules in field trials',
          'Led community microgrid diagnostics clinics for East African maker hubs',
        ],
        email: 'jeanluc.habimana@pentatech.org',
        avatar: MEDIA.memberFour,
        portfolio: '/innovation',
        linkedin: 'https://linkedin.com/company/teampentatech',
      },
    },
    {
      published: true,
      data: {
        name: 'Amina Wanjiku',
        role: 'Distributed Systems & AgriTech Member',
        department: 'Nairobi Chapter',
        bio: 'Crafts offline-first cooperative software, farmer credit dashboards, and resilient backend APIs.',
        fullBio:
          'Amina Wanjiku builds reliable web and mobile infrastructure for agricultural cooperatives and student discovery platforms, prioritizing offline synchronization, accessibility, and clear UX in low-connectivity environments.',
        contributions: [
          'Built offline-resilient cooperative inventory sync modules for AgriTrust AI',
          'Engineered admissions pathway filtering interfaces for Afriversity pilot users',
          'Co-authored PentaTech’s distributed API reliability and schema guidelines',
        ],
        email: 'amina.wanjiku@pentatech.org',
        avatar: MEDIA.memberFive,
        portfolio: '/projects',
        linkedin: 'https://linkedin.com/company/teampentatech',
        github: 'https://github.com/teampentatech',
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
        logo: MEDIA.partnerScienceFoundation,
        website: '',
      },
    },
    {
      data: {
        name: 'ALX Ecosystem Partners',
        tier: 'Venture & Grants',
        description:
          'Collaborative partnership supporting early-stage technical innovation and high-growth African builders.',
        logo: MEDIA.partnerAlxFounders,
        website: 'https://alxafrica.com',
      },
    },
    {
      data: {
        name: 'PanAfrica AI Consortium',
        tier: 'Academic & Research',
        description:
          'Continental alliance accelerating practical AI research and inclusive educational technology across Africa.',
        logo: MEDIA.partnerAiConsortium,
        website: '',
      },
    },
    {
      data: {
        name: 'Future Horizon Ventures',
        tier: 'Industry Partner',
        description: 'Early-stage deeptech incubation and international commercialization support.',
        logo: MEDIA.partnerHorizonVentures,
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
