/**
 * Ruts to Real — Central Editable Site Configuration
 *
 * Update brand logos, photography paths, contact details, social links,
 * and navigation labels from this single file without altering component code.
 * Every page hero and image subsection uses its own unique asset (zero repeated photos).
 */

export const SITE_CONFIG = {
  businessName: 'Ruts to Real',
  tagline: 'Where Personal Growth Meets Real Life.',
  footerTagline: '…Where Personal Growth Meets Real Life',
  websiteUrl: 'www.rutstoreal.com',
  canonicalBase: 'https://www.rutstoreal.com',
  copyrightYear: 2027,
  founder: {
    name: 'Valerie Iniobong Ogbodu',
    title: 'Certified Life Coach | Founder, Ruts to Real',
  },
  contact: {
    email: 'contact@rutstoreal.com',
    whatsappDisplay: '+1 (639) 999-7419',
    whatsappNumber: '16399997419',
    whatsappDefaultMessage:
      'Hello Ruts to Real. I would like to make an enquiry about your coaching services.',
    whatsappClarityMessage:
      'Hello Ruts to Real. I would like to book a paid Clarity Session.',
  },
  social: {
    facebookUrl: 'https://www.facebook.com/valerie.ogbodu',
    facebookConfigured: true,
    instagramUrl: '',
    linkedinUrl: '',
  },
  media: {
    // Brand logo attached by owner
    headerLogo: '/assets/aistudio/Ruts_to_Real_Logo_3cdabeab.png',
    footerLogo: '/assets/aistudio/Ruts_to_Real_logo_white_e903a187.png',
    // Unique page hero & subsection imagery (zero repeats across pages or subsections)
    homeHero: '/src/assets/images/hero_home_calm_1797397627358.jpg',
    homeIntro: '/src/assets/images/home_intro_space_1797399524322.jpg',
    aboutHero: '/src/assets/images/about_hero_warmth_1797399522007.jpg',
    founderPortrait: '/assets/aistudio/about_coach_portrait_0eb96dec.jpg',
    servicesHero: '/src/assets/images/coaching_conversation_1797397627520.jpg',
    serviceMindset: 'editorial:mindset',
    serviceClarity: 'editorial:clarity',
    serviceRelationship: '/src/assets/images/relationships_connection_1797397629128.jpg',
    serviceParenting: '/src/assets/images/family_parenting_warmth_1797397628410.jpg',
    serviceTransitions: 'editorial:transitions',
    serviceRooted: 'editorial:rooted',
    realFrameworkVisual: '/src/assets/images/real_framework_light_1797399522280.jpg',
    faqSupporting: '/src/assets/images/faq_serene_tea_1797399524513.jpg',
    bookSessionHero: 'editorial:book-session',
    resourcesHero: '/src/assets/images/journal_reflection_stilllife_1797397629474.jpg',
    contactHero: '/src/assets/images/contact_hero_horizon_1797399523308.jpg',
    articleRedFlags: 'editorial:red-flags',
    articleEffort: 'editorial:effort',
    articleStrongOnes: 'editorial:strong-ones',
  },
  disclaimer:
    'Coaching at Ruts to Real is intended to support personal development, self-awareness, goal-setting, and positive life changes. It is not a substitute for psychotherapy, mental health treatment, medical care, or other regulated professional services. Where appropriate, clients may be encouraged to seek support from a qualified healthcare or mental health professional.',
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(
    customMessage || SITE_CONFIG.contact.whatsappDefaultMessage
  );
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${text}`;
}

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Coaching Services', path: '/services' },
  { label: 'REAL Framework', path: '/real-framework' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Book A Session', path: '/book-a-session' },
  { label: 'Resources', path: '/resources' },
  { label: 'Contact', path: '/contact' },
] as const;

export const LEGAL_LINKS = [
  { label: 'Terms & Conditions', path: '/terms-and-conditions' },
  { label: 'Privacy Policy', path: '/privacy-policy' },
] as const;
