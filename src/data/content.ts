/**
 * ============================================================================
 * SINGLE SOURCE OF TRUTH: Guru Bakyesvara Pandiyan Portfolio Content
 * ============================================================================
 * All personal facts, verbatim biographical records, book information,
 * social links, and client-editable placeholders are centralized in this file.
 * 
 * PLACEHOLDERS:
 * - portraitSrc: Set to client's actual photo once provided (defaults to null / placeholder)
 * - bookCoverSrc: Set to the debut novel cover image (currently uses /images/book-cover-front.jpg)
 * - bookCoverBackSrc: Set to back cover image (currently uses /images/book-cover-back.jpg)
 * - purchaseLinks: Array of purchase links (Amazon, Flipkart, etc.) - empty array or empty URL shows "coming soon"
 * - contactEmail: Client email address - null or empty string shows "to be provided" placeholder
 * - canonicalUrl: Production website URL
 * - ogImage: Social sharing image
 */

export interface PurchaseLink {
  label: string;
  url: string;
}

export interface Milestone {
  role: string;
  duration: string;
  description: string;
}

export interface IntellectualInterest {
  name: string;
  iconName: 'Atom' | 'Landmark' | 'BookOpen' | 'Users' | 'Brain' | 'Lightbulb' | 'GitFork';
  description: string;
}

export interface AuthorContent {
  name: string;
  pageTitle: string;
  identity: string;
  location: string;
  heroHeadline: string;
  heroSupportingText: string;
  verbatimBio: string;
  
  // Debut Novel
  novel: {
    title: string;
    tagline: string;
    backCoverHeadline?: string;
    subtitle?: string;
    description: string;
    themes: string[];
    coverSrc: string | null;
    backCoverSrc: string | null;
    backCoverBlurb: string;
    aboutTheAuthor?: string;
    publisher: string;
    isbn: string;
    category: string;
    purchaseLinks: PurchaseLink[];
  };

  // Published Short Story
  shortStory: {
    title: string;
    tagline: string;
    subtitle: string;
    description: string;
    themes: string[];
    coverSrc: string;
    category: string;
    goodreadsUrl: string;
    purchaseLinks: PurchaseLink[];
  };

  // Career Milestones
  milestones: Milestone[];

  // Intellectual Interests
  interests: IntellectualInterest[];

  // Social & Contact
  social: {
    instagram: string;
    linkedin: string;
    facebook: string;
  };
  contactEmail: string;

  // SEO & OpenGraph Placeholders
  seo: {
    canonicalUrl: string;
    ogImage: string;
    metaDescription: string;
  };

  // Author Portrait Placeholder
  portraitSrc: string | null;
}

export const content: AuthorContent = {
  name: "Guru Bakyesvara Pandiyan",
  pageTitle: "Guru Bakyesvara Pandiyan | Indian Author, Copywriter & Chess Coach",
  identity: "Author | Copywriter | Chess Player & Coach",
  location: "Madurai, Tamil Nadu, India",
  
  heroHeadline: "Every Move Has a Story. Every Story Has a Strategy.",
  heroSupportingText: "An author, professional copywriter and chess coach exploring the fascinating relationship between human behaviour, strategy, psychology and the choices that shape our lives.",

  // Verbatim biographical record from source document (do not alter)
  verbatimBio: "Guru Bakyesvara Pandiyan is an Indian author, professional copywriter, chess player, and coach based in Madurai, Tamil Nadu. With nearly eight years of experience in banking and another eight years in professional copywriting, his career has brought him into contact with people from diverse backgrounds and given him opportunities to explore human behaviour, emotions, ambitions, and decision-making. As a passionate chess player and coach, he has spent years teaching students of different ages and exploring the relationship between strategy, psychology, and human choices. His intellectual interests extend to science, history, philosophy, and social issues. He is particularly interested in how societal expectations, personal circumstances, and individual choices shape people's lives.",

  // Debut Novel details
  novel: {
    title: "600 Seconds of Zugzwang",
    tagline: "She spent a lifetime chasing one move. Then time ran out.",
    backCoverHeadline: "65 years of struggle. 64 squares of freedom. 600 seconds to save what matters.",
    subtitle: "A Novel of Choice and Sacrifice",
    description: "A story exploring ambition, resilience, missed opportunities and the struggle to pursue dreams against societal expectations.",
    themes: ["Ambition", "Resilience", "Missed Opportunities"],
    // Real cover supplied by client copied into public/images/
    coverSrc: "/images/book-cover-front.jpg",
    backCoverSrc: "/images/book-cover-back.jpg",
    backCoverBlurb: "She spent a lifetime fighting for the right to choose her own path. Now, one move away from chess history, life forces Thilagam Ammal into the ultimate zugzwang — where she must move, yet cannot.\n\nAt seventy-three, in the final game of the World Chess Championship, she is moments away from making the winning move. Then everything turns against her: fate, time, even her own body.\n\nYet a companion who has been with her since her first breath refuses to let go. It cannot change the present or promise her a future. All it has left is a lifetime of memories — and perhaps 600 seconds.\n\nFrom the dusty streets of Madurai to the pinnacle of world chess, a hidden lifetime unfolds: of forbidden games, quiet rebellions, love, sacrifice, and choices that shaped far more lives than her own.\n\nEvery victory came at a price, and not every price was hers alone to pay.\n\nWhen the body surrenders, what is still worth saving?",
    aboutTheAuthor: "A former banker, copywriter and chess coach, Guru Bakyesvara Pandiyan brings together his fascination with chess, philosophy and human nature through storytelling. Based in Madurai, India, he explores the questions that lie beneath everyday human existence. 600 Seconds of Zugzwang is his debut novel.",
    publisher: "Literaire Milestone (LMBH)",
    isbn: "978-81-687748-7-2",
    category: "Sports Fiction",
    
    // Client purchase links placeholder:
    // Add real links when publisher makes them live; empty links cleanly render "Purchase links coming soon"
    purchaseLinks: [
      { label: "Amazon", url: "" },
      { label: "Flipkart", url: "" },
      { label: "Publisher Store", url: "" },
    ],
  },

  // Published Short Story: It Costs a Life
  shortStory: {
    title: "It Costs a Life",
    tagline: "Recklessness Leads to Regret",
    subtitle: "A Short Story by Guru Bakyesvara Pandiyan",
    description: "A poignant, high-stakes short story delving into the irreversible price of impulsive decisions. Centered on fatherhood, human vulnerability, and the tragic gravity of a momentary lapse in judgment, the narrative examines how split-second recklessness can permanently shatter families and leave a lifelong wake of regret.",
    themes: ["Consequence & Regret", "Fatherhood & Vulnerability", "Moral Responsibility", "Decision-Making"],
    coverSrc: "/images/it-costs-a-life-cover.jpg",
    category: "Dramatic Fiction / Cautionary Psychological Tale",
    goodreadsUrl: "https://www.goodreads.com/author/show/30043867.Guru_Bakyesvara_Pandiyan",
    purchaseLinks: [
      { label: "Goodreads", url: "https://www.goodreads.com/author/show/30043867.Guru_Bakyesvara_Pandiyan" },
    ],
  },

  // 3 Professional Journey Milestones
  milestones: [
    {
      role: "Banking",
      duration: "Nearly 8 years of experience",
      description: "Direct contact with people from diverse walks of life, gaining firsthand insights into financial ambition, systemic pressure, risk analysis, and real-world human decision-making under stress.",
    },
    {
      role: "Copywriting",
      duration: "8 years of professional experience",
      description: "Honing narrative architecture, behavioral psychology, and persuasive precision—distilling complex human emotions into clear, impactful, and resonant prose.",
    },
    {
      role: "Chess",
      duration: "Passionate player & coach",
      description: "Passionate player and coach who has spent years teaching students of different ages, analyzing the profound interplay between strategy, emotional composure, and human choices.",
    },
  ],

  // 7 Intellectual Interests
  interests: [
    {
      name: "Science",
      iconName: "Atom",
      description: "Empirical reasoning, chaos theory, and the fundamental patterns governing natural and physical systems.",
    },
    {
      name: "History",
      iconName: "Landmark",
      description: "The recurring cycles of civilization, power struggles, and generational shifts in human ambition.",
    },
    {
      name: "Philosophy",
      iconName: "BookOpen",
      description: "Existential agency, ethics, and the moral dilemmas surrounding determinism versus free will.",
    },
    {
      name: "Social Issues",
      iconName: "Users",
      description: "Societal expectations, cultural conditioning, and institutional barriers that constrain individuality.",
    },
    {
      name: "Human Behaviour",
      iconName: "Brain",
      description: "The hidden motives, emotional defense mechanisms, and subconscious currents that guide interpersonal actions.",
    },
    {
      name: "Psychology",
      iconName: "Lightbulb",
      description: "Cognitive endurance under pressure, coping with unchosen crises, and the architecture of personal resilience.",
    },
    {
      name: "Decision-Making",
      iconName: "GitFork",
      description: "Game theory, Zugzwang dilemmas where every move carries a cost, and the psychological burden of decisive action.",
    },
  ],

  // Verified social URLs
  social: {
    instagram: "https://www.instagram.com/gbpandiyan",
    linkedin: "https://www.linkedin.com/in/guru-bakyesvara-pandiyan-43343555",
    facebook: "https://www.facebook.com/gbpandiyan",
  },

  // Official direct email address
  contactEmail: "guru200773@gmail.com",

  // SEO & OpenGraph placeholders
  seo: {
    canonicalUrl: "https://gurubakyesvarapandiyan.in",
    ogImage: "/images/book-cover-front.jpg",
    metaDescription: "Official portfolio of Guru Bakyesvara Pandiyan—Indian author of '600 Seconds of Zugzwang', professional copywriter, and chess player & coach based in Madurai, Tamil Nadu.",
  },

  // Author Portrait: Set to client's high-res studio photograph
  portraitSrc: "/images/author-portrait-studio.jpg",
};
