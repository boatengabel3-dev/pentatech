import type { BlockDef } from './types';
import { MEDIA } from './media';

const t = (group: string, key: string, label: string, def: string): BlockDef => ({
  group,
  key,
  label,
  type: 'text',
  default: def,
});
const p = (group: string, key: string, label: string, def: string): BlockDef => ({
  group,
  key,
  label,
  type: 'textarea',
  default: def,
});
const i = (group: string, key: string, label: string, def: string): BlockDef => ({
  group,
  key,
  label,
  type: 'image',
  default: def,
});

/**
 * Every editable piece of copy that is not part of a list.
 * Defaults live here; edits made in the admin are stored in the `blocks` table and override them.
 */
export const BLOCKS: BlockDef[] = [
  // ------------------------------------------------------------- site
  t('Site & contact', 'site.name', 'Organisation name', 'PentaTech'),
  t('Site & contact', 'site.tagline', 'Tagline', 'Building Tomorrow, Today.'),
  t('Site & contact', 'site.email', 'Contact email', 'contact@pentatech.org'),
  t('Site & contact', 'site.phone', 'Phone', '+233 30 000 0000'),
  p(
    'Site & contact',
    'site.address',
    'Headquarters address',
    'Pentatech Technology Innovation Hub, Accra / Nairobi / Global Virtual',
  ),
  t('Site & contact', 'site.location', 'Short location (footer & hero clock)', 'Accra, Ghana'),
  t('Site & contact', 'site.x', 'X / Twitter link', 'https://x.com/teampentatech'),
  t('Site & contact', 'site.linkedin', 'LinkedIn link', 'https://linkedin.com/company/teampentatech'),
  t('Site & contact', 'site.github', 'GitHub link', 'https://github.com/teampentatech'),
  t('Site & contact', 'site.youtube', 'YouTube link', 'https://youtube.com/@teampentatech'),
  i('Site & contact', 'site.logo', 'Logo', '/pentatech-emblem.png'),

  // ------------------------------------------------------------- home
  t('Home — hero', 'home.hero.eyebrow', 'Eyebrow', 'Pan-African Deeptech Collective'),
  t('Home — hero', 'home.hero.title', 'Headline', 'African innovation with international ambition.'),
  t('Home — hero', 'home.hero.highlight', 'Highlighted line (italic gold)', 'Building tomorrow, today.'),
  p(
    'Home — hero',
    'home.hero.subtitle',
    'Sub-headline',
    'An elite engineering and technology collective pioneering next-generation solutions in EdTech, AgriTech, FinTech, and artificial intelligence.',
  ),
  i('Home — hero', 'home.hero.image', 'Background image', MEDIA.heroHeadquarters),
  t('Home — hero', 'home.hero.cta1', 'Primary button text', 'View our projects'),
  t('Home — hero', 'home.hero.cta1Link', 'Primary button link', '/projects'),
  t('Home — hero', 'home.hero.cta2', 'Secondary button text', 'Explore innovation'),
  t('Home — hero', 'home.hero.cta2Link', 'Secondary button link', '/innovation'),

  t('Home — introduction', 'home.intro.label', 'Section label', 'The collective'),
  p(
    'Home — introduction',
    'home.intro.statement',
    'Big statement',
    "Team Pentatech was founded as an elite technological collective uniting Africa's foremost software engineers, computational researchers, robotics pioneers, and hardware builders into an interconnected frontier of innovation.",
  ),
  t('Home — introduction', 'home.intro.link', 'Link text', 'Read our profile'),

  t('Home — sections', 'home.work.label', 'Work: label', 'Featured portfolio'),
  t('Home — sections', 'home.work.title', 'Work: title', 'Selected work'),
  p(
    'Home — sections',
    'home.work.body',
    'Work: intro',
    'Live platforms and advanced technologies designed, manufactured, and evaluated by Pentatech engineering units.',
  ),
  t('Home — sections', 'home.innovation.label', 'Innovation: label', 'Frontier domains'),
  t('Home — sections', 'home.innovation.title', 'Innovation: title', 'Strategic pillars of technological mastery'),
  p(
    'Home — sections',
    'home.innovation.body',
    'Innovation: intro',
    'Our interdisciplinary research teams focus on high-impact deeptech domains that solve critical logistical, energetic, educational, and computational challenges.',
  ),
  t('Home — sections', 'home.community.label', 'Community: label', 'Collaborative ecosystem'),
  t('Home — sections', 'home.community.title', 'Community: title', 'A thriving network of makers & fellows'),
  p(
    'Home — sections',
    'home.community.body',
    'Community: intro',
    'Empowering the next generation of African builders through hands-on hackathons, intensive hardware cohorts, and continuous peer mentorship.',
  ),
  t('Home — sections', 'home.achievements.label', 'Achievements: label', 'Competitive accolades'),
  t('Home — sections', 'home.achievements.title', 'Achievements: title', 'Excellence proven in the field & global arenas'),
  p(
    'Home — sections',
    'home.achievements.body',
    'Achievements: intro',
    'Competitive victories and continental awards recognizing Team Pentatech for breakthroughs in sovereign artificial intelligence, software, and deeptech.',
  ),
  t('Home — sections', 'home.events.label', 'Events: label', 'Calendar'),
  t('Home — sections', 'home.events.title', 'Events: title', 'Summits, sprints & research gatherings'),
  p(
    'Home — sections',
    'home.events.body',
    'Events: intro',
    'Connect in person and digitally at our upcoming hackathons, technical symposiums, and engineering masterclasses.',
  ),
  t('Home — sections', 'home.partners.title', 'Partners: title', 'Supported by global technology & research alliances'),
  t('Home — sections', 'home.partners.link', 'Partners: link text', 'Inquire about strategic institutional partnerships'),
  t('Home — sections', 'home.members.label', 'Members: label', 'Collective Members'),
  t('Home — sections', 'home.members.title', 'Members: title', 'Builders across the *PentaTech* network'),
  p(
    'Home — sections',
    'home.members.body',
    'Members: intro',
    'Engineers, researchers, and hardware builders advancing sovereign prototypes across our regional chapters. Select any member to inspect their profile.',
  ),
  t('Home — closing', 'home.cta.title', 'Closing headline', "Building tomorrow, today."),
  p(
    'Home — closing',
    'home.cta.body',
    'Closing text',
    'Join our continental collective of hardware creators, machine learning architects, and innovative researchers building the sovereign technological pillars of tomorrow.',
  ),
  t('Home — closing', 'home.cta.button1', 'Primary button', 'Apply for membership'),
  t('Home — closing', 'home.cta.button2', 'Secondary button', 'Contact headquarters'),

  // ------------------------------------------------------------- pages
  t('Work page', 'projects.title', 'Title', 'Work that ships.'),
  p(
    'Work page',
    'projects.intro',
    'Intro',
    'Live platforms and advanced technologies designed, built, and field-tested by Pentatech engineering units across education, agriculture, finance, energy and autonomous systems.',
  ),
  t('Innovation page', 'innovation.title', 'Title', 'Eight frontiers, one collective.'),
  p(
    'Innovation page',
    'innovation.intro',
    'Intro',
    'Our interdisciplinary research teams focus on high-impact deeptech domains that solve critical logistical, energetic, educational, and computational challenges across Africa and beyond.',
  ),
  t('Achievements page', 'achievements.title', 'Title', 'Proven in the arena.'),
  p(
    'Achievements page',
    'achievements.intro',
    'Intro',
    'Competitive victories and continental awards recognizing Team Pentatech for breakthroughs in sovereign artificial intelligence, software, and deeptech.',
  ),

  t('About page', 'about.title', 'Title', "Building Tomorrow's African technological horizon."),
  p(
    'About page',
    'about.intro',
    'Intro',
    'Team Pentatech is an elite engineering and innovation collective dedicated to sovereign deeptech development across Africa and beyond.',
  ),
  t('About page', 'about.profile.label', 'Profile label', 'Organizational profile'),
  t('About page', 'about.profile.title', 'Profile headline', 'An interdisciplinary force for technological advancement'),
  p(
    'About page',
    'about.profile.p1',
    'Profile paragraph 1',
    'Operating at the confluence of autonomous robotics, smart energy systems, and high-performance computing, Team Pentatech operates as a hybrid research laboratory and innovation launchpad.',
  ),
  p(
    'About page',
    'about.profile.p2',
    'Profile paragraph 2',
    'Every project is designed to bridge the gap between academic exploration and tangible, scalable deployment. Through open collaboration and relentless prototyping, our fellows create systems that address critical infrastructure needs across Africa while establishing benchmarks of international standard.',
  ),
  i('About page', 'about.profile.image', 'Profile image', MEDIA.researchLab),
  p(
    'About page',
    'about.mission',
    'Mission',
    'To pioneer, build, and deploy world-class sovereign hardware and software systems that solve pressing societal and industrial bottlenecks across Africa, positioning our innovators at the forefront of the global deeptech economy.',
  ),
  p(
    'About page',
    'about.vision',
    'Vision',
    "A connected, technologically self-reliant continent where African institutions engineer the frontier technologies—from autonomous skies to clean intelligent grids—that shape humanity's sustainable future.",
  ),
  p(
    'About page',
    'about.values.body',
    'Values intro',
    'The foundational principles that guide every prototype we mill, every line of firmware we verify, and every fellowship we award.',
  ),

  t('Community page', 'community.title', 'Title', 'A pan-African collective of makers & researchers.'),
  p(
    'Community page',
    'community.intro',
    'Intro',
    'Connecting hundreds of hardware engineers, embedded developers, and deeptech researchers across university hubs and physical fabrication labs.',
  ),
  t('Community page', 'community.feature.title', 'Feature headline', 'Join a community that builds real hardware'),
  p(
    'Community page',
    'community.feature.body',
    'Feature text',
    'No empty discussions. We build physical drones, fabricate power electronics, and benchmark firmware that solves practical African challenges.',
  ),
  i('Community page', 'community.feature.image', 'Feature image', MEDIA.symposiumHall),

  t('Partnerships page', 'partnerships.title', 'Title', 'Stronger together.'),
  p(
    'Partnerships page',
    'partnerships.intro',
    'Intro',
    'Pentatech works with research institutions, foundations, venture builders and industry to turn frontier research into deployed technology across Africa.',
  ),
  t('Partnerships page', 'partnerships.cta.title', 'Closing headline', 'Partner with Team Pentatech'),
  p(
    'Partnerships page',
    'partnerships.cta.body',
    'Closing text',
    'Co-fund research, host a lab, sponsor a fellowship or co-develop a product with us. Tell us what you have in mind.',
  ),

  t('Join page', 'join.title', 'Title', 'Join the collective.'),
  p(
    'Join page',
    'join.intro',
    'Intro',
    'Tell us about yourself and what you want to build. Applications are reviewed by our fellowship team.',
  ),
  t('Join page', 'join.success', 'Success message', 'Application received. We will be in touch soon.'),

  t('Contact page', 'contact.title', 'Title', 'Connect with our engineering directorate.'),
  p(
    'Contact page',
    'contact.intro',
    'Intro',
    'Whether for institutional research inquiries, technology demonstrations, or media requests, we welcome correspondence.',
  ),
  t('Contact page', 'contact.form.title', 'Form headline', 'Send a message to Team Pentatech'),
  t('Contact page', 'contact.success', 'Success message', 'Message sent. The Pentatech team will respond within 48 hours.'),
];

export const BLOCK_DEFAULTS: Record<string, string> = Object.fromEntries(BLOCKS.map((b) => [b.key, b.default]));
export const BLOCK_GROUPS: string[] = Array.from(new Set(BLOCKS.map((b) => b.group)));
