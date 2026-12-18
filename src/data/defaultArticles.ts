import { SITE_CONFIG } from './siteConfig';

export const ARTICLE_CATEGORIES = [
  'Personal Growth & Mindset',
  'Marriage & Relationships',
  'Parenting & Family Life',
  'Boundaries & Self-Worth',
  'Life Transitions & Cultural Experiences',
] as const;

export type ArticleCategory = (typeof ARTICLE_CATEGORIES)[number];

export interface TopicCategoryInfo {
  title: ArticleCategory;
  description: string;
  iconKey: 'mindset' | 'relationships' | 'parenting' | 'boundaries' | 'transitions';
}

export const TOPIC_CATEGORIES: TopicCategoryInfo[] = [
  {
    title: 'Personal Growth & Mindset',
    description:
      'Exploring self-awareness, limiting beliefs, confidence, and intentional choices for everyday life.',
    iconKey: 'mindset',
  },
  {
    title: 'Marriage & Relationships',
    description:
      'Reflections on communication, emotional safety, mutual respect, and unspoken expectations.',
    iconKey: 'relationships',
  },
  {
    title: 'Parenting & Family Life',
    description:
      'Navigating evolving parent-child dynamics, family values, and generational understanding.',
    iconKey: 'parenting',
  },
  {
    title: 'Boundaries & Self-Worth',
    description:
      'Recognising quiet emotional strain, building self-trust, and protecting your wellbeing.',
    iconKey: 'boundaries',
  },
  {
    title: 'Life Transitions & Cultural Experiences',
    description:
      'Honouring identity, cultural expectations, and steady navigation through new chapters.',
    iconKey: 'transitions',
  },
];

export interface ReflectionArticle {
  id: string;
  title: string;
  subtitle: string;
  slug: string;
  category: ArticleCategory;
  featuredImage: string;
  publishedAt: string;
  excerpt: string;
  content: string;
  takeaway: string;
  coachingInvitation: string;
  relatedSlugs: string[];
  status: 'published' | 'draft';
  isFeatured: boolean;
  isOwnerDraftCopy: boolean;
}

export const DEFAULT_FEATURED_ARTICLES: ReflectionArticle[] = [
  {
    id: 'not-every-red-flag-is-loud',
    title: 'Not Every Red Flag Is Loud.',
    subtitle: 'Recognizing the Quiet Patterns That Affect Emotional Well-Being.',
    slug: 'not-every-red-flag-is-loud',
    category: 'Marriage & Relationships',
    featuredImage: SITE_CONFIG.media.articleRedFlags,
    publishedAt: '2026-12-01',
    excerpt:
      'Not every unhealthy relationship pattern involves shouting, insults, or obvious conflict. Sometimes, the warning signs appear in repeated dismissals, emotional confusion, one-sided effort, or the way you begin to feel about yourself within a relationship. This reflection explores the importance of recognizing subtle patterns, trusting your experiences, and understanding that emotional safety matters.',
    content: [
      'Not every unhealthy relationship pattern involves shouting, insults, or obvious conflict.',
      'Sometimes, the warning signs appear in repeated dismissals, emotional confusion, one-sided effort, or the way you begin to feel about yourself within a relationship.',
      'This reflection explores the importance of recognizing subtle patterns, trusting your experiences, and understanding that emotional safety matters.',
      '[Editable Owner Draft — Awaiting Final Copy] When relational strain is quiet rather than dramatic, it is easy to talk yourself out of what you notice. You may find yourself explaining away moments that leave you feeling small, walking on eggshells to preserve surface harmony, or carrying the emotional weight of keeping the connection alive on your own.',
      '[Editable Owner Draft — Awaiting Final Copy] Paying attention to these quiet signals is not about keeping score or assuming bad intent. It is about noticing how consistently you feel heard, respected, and safe to express your honest thoughts.',
    ].join('\n\n'),
    takeaway:
      '[Editable Owner Draft] Pause this week and ask yourself: Where do I regularly silence my honest perspective just to avoid tension, and what would respectful clarity look like there?',
    coachingInvitation:
      'If you recognise quiet patterns that have left you uncertain or drained, a supportive coaching conversation can help you gain perspective and explore healthier boundaries.',
    relatedSlugs: [
      'dont-believe-words-watch-the-effort',
      'check-on-the-strong-ones-too',
    ],
    status: 'published',
    isFeatured: true,
    isOwnerDraftCopy: true,
  },
  {
    id: 'dont-believe-words-watch-the-effort',
    title: "Don't Believe Words. Watch the Effort.",
    subtitle: 'Why Consistency Matters More Than Promises.',
    slug: 'dont-believe-words-watch-the-effort',
    category: 'Boundaries & Self-Worth',
    featuredImage: SITE_CONFIG.media.articleEffort,
    publishedAt: '2026-12-03',
    excerpt:
      'Words can be comforting, reassuring, and full of good intentions. But meaningful relationships require more than what people say. This reflection explores the difference between promises and consistent actions, why follow-through builds trust, and how to recognize when words and behaviour no longer align.',
    content: [
      'Words can be comforting, reassuring, and full of good intentions. But meaningful relationships require more than what people say.',
      'This reflection explores the difference between promises and consistent actions, why follow-through builds trust, and how to recognize when words and behaviour no longer align.',
      '[Editable Owner Draft — Awaiting Final Copy] Promises can soothe a difficult moment, yet trust is built slowly in ordinary, unscripted follow-through. When assurances are repeated without meaningful change in behaviour, people often begin doubting their own discernment rather than evaluating the pattern in front of them.',
      '[Editable Owner Draft — Awaiting Final Copy] Observing consistent effort brings clarity without bitterness. It invites honest decisions about boundaries, expectations, and what healthy mutual commitment truly looks like in everyday life.',
    ].join('\n\n'),
    takeaway:
      '[Editable Owner Draft] Notice where repeated explanations have replaced consistent follow-through, and clarify for yourself what steady action would need to look like moving forward.',
    coachingInvitation:
      'Exploring boundaries, relational trust, and clear expectations is central to both individual and relationship coaching at Ruts to Real.',
    relatedSlugs: [
      'not-every-red-flag-is-loud',
      'check-on-the-strong-ones-too',
    ],
    status: 'published',
    isFeatured: true,
    isOwnerDraftCopy: true,
  },
  {
    id: 'check-on-the-strong-ones-too',
    title: 'Check on the Strong Ones, Too.',
    subtitle: 'Understanding the Emotional Weight People Carry Silently.',
    slug: 'check-on-the-strong-ones-too',
    category: 'Personal Growth & Mindset',
    featuredImage: SITE_CONFIG.media.articleStrongOnes,
    publishedAt: '2026-12-06',
    excerpt:
      'Some people become so accustomed to being dependable that others forget they may also need encouragement, understanding, and support. This reflection explores the quiet pressures people carry, particularly those expected to remain strong for everyone else, and why emotional support should never be reserved only for those who openly ask for it.',
    content: [
      'Some people become so accustomed to being dependable that others forget they may also need encouragement, understanding, and support.',
      'This reflection explores the quiet pressures people carry, particularly those expected to remain strong for everyone else, and why emotional support should never be reserved only for those who openly ask for it.',
      '[Editable Owner Draft — Awaiting Final Copy] Being the capable one—in a family, a marriage, a workplace, or a community—often brings unspoken expectations. Over time, strength can turn into quiet isolation when there seems to be no room to admit fatigue, uncertainty, or grief.',
      '[Editable Owner Draft — Awaiting Final Copy] Making space to be honest about what you are carrying does not diminish your resilience. It gives you room to breathe, reflect, and choose sustainable ways of caring for both yourself and the people you love.',
    ].join('\n\n'),
    takeaway:
      '[Editable Owner Draft] If you are usually the steady support for everyone else, identify one area where you can allow yourself space to pause, speak honestly, and receive support.',
    coachingInvitation:
      'If you have been carrying heavy responsibilities quietly and need a non-judgmental space to pause and reflect, consider booking a Free Discovery Call or a focused Clarity Session.',
    relatedSlugs: [
      'not-every-red-flag-is-loud',
      'dont-believe-words-watch-the-effort',
    ],
    status: 'published',
    isFeatured: true,
    isOwnerDraftCopy: true,
  },
];

export const RESOURCES_CONTENT = {
  eyebrow: 'Resources & Reflections',
  heading: 'Featured Reflections',
  supportingHeading: 'Reflections Worth Exploring.',
  headerIntro:
    "Sometimes, a single story or perspective can help us recognize something we've overlooked, reconsider a familiar belief, or approach a situation with greater understanding. Here are some reflections to begin with.",
  latestSection: {
    eyebrow: 'SECTION 4: LATEST REFLECTIONS',
    heading: 'Fresh Perspectives for Everyday Life',
    paragraphs: [
      'Personal growth is an ongoing journey, and new experiences often bring new lessons.',
      "Here, you'll find my latest reflections, practical insights, and thought-provoking articles on the challenges and opportunities that shape everyday life.",
      'From relationships and parenting to personal growth, boundaries, and navigating change, each reflection is intended to encourage greater awareness, understanding, and intentional choices.',
    ],
    buttonLabel: 'VIEW ALL REFLECTIONS',
  },
  fromReflectionToAction: {
    heading: 'Reflection Is a Beginning. Growth Happens Through Action.',
    paragraphs: [
      'Reading something meaningful can help us recognize a pattern, understand an experience, or see a situation from a different perspective.',
      'But lasting personal growth often requires us to go beyond understanding and begin making intentional choices.',
      'As you explore these resources, I encourage you to consider how the insights connect with your own experiences, values, and relationships.',
      "You don't have to change everything at once. Sometimes, meaningful progress begins with one honest conversation, one healthier boundary, or one intentional decision.",
      'Because awareness creates possibilities, but our choices shape what comes next.',
    ],
  },
  coachingSupport: {
    heading: 'Looking for More Personalized Support?',
    subheading: "You Don't Have to Navigate Every Challenge Alone.",
    paragraphs: [
      "Sometimes, a reflection resonates because it connects with something we're currently experiencing.",
      'You may recognize a familiar relationship pattern, feel uncertain about a decision, or realize that a particular area of your life deserves more attention.',
      'While articles and reflections can offer helpful perspectives, personalized coaching provides an opportunity to explore your experiences, goals, and choices more deeply.',
      'At Ruts to Real, I offer supportive, reflective coaching for individuals, couples, and families seeking greater clarity, healthier relationships, stronger boundaries, and more intentional ways of living.',
      "If you're curious about coaching, a free Discovery Call is an opportunity to connect and explore whether it may be a suitable fit for you.",
    ],
    primaryLabel: 'BOOK A FREE DISCOVERY CALL',
    secondaryLabel: 'EXPLORE COACHING SERVICES',
  },
  stayConnected: {
    heading: 'Continue the Conversation.',
    subheading: "Real Conversations Don't Have to End Here.",
    paragraphs: [
      'Personal growth is shaped by the everyday moments that encourage us to pause, think, learn, and see life differently.',
      'I regularly share reflections, relationship insights, and practical encouragement through the Ruts to Real Facebook community.',
      "You're welcome to connect, explore new perspectives, and continue the conversation.",
    ],
    buttonLabel: 'FOLLOW RUTS TO REAL ON FACEBOOK',
    closingLine: 'Thoughtful reflections. Real-life experiences. Meaningful conversations.',
  },
  disclaimer: {
    heading: 'A Note About These Resources',
    paragraphs: [
      'The articles, reflections, and information shared on this page are intended for general education, personal reflection, and awareness.',
      'They are not individualized coaching advice and do not replace therapy, counselling, medical care, legal advice, or other professional services.',
      "Every person's circumstances are unique, and readers are encouraged to seek appropriate professional support when needed.",
    ],
    linkLabel: 'Read the full Coaching Disclaimer in our Terms & Conditions',
    linkPath: '/terms-and-conditions#section-4',
  },
};
