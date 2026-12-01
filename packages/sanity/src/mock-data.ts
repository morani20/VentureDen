/**
 * Local demo data — replaces Sanity so the whole site runs with NO API keys.
 * Every GROQ query exported from ./query is answered here from in-memory data.
 * Nothing is saved; edits made in the UI reset on the next server start.
 */
import * as q from "./query";

// biome-ignore lint/suspicious/noExplicitAny: demo data is loosely typed on purpose
type Any = any;

// ─── Portable-text helpers ───
let keyCounter = 0;
const key = () => `k${++keyCounter}`;

const span = (text: string, marks: string[] = []) => ({
  _type: "span",
  _key: key(),
  text,
  marks,
});

const block = (text: string, style = "normal") => ({
  _type: "block",
  _key: key(),
  style,
  markDefs: [] as Any[],
  children: [span(text)],
});

const linkBlock = (
  parts: Array<string | { text: string; href: string }>
): Any => {
  const markDefs: Any[] = [];
  const children = parts.map((part) => {
    if (typeof part === "string") {
      return span(part);
    }
    const defKey = key();
    markDefs.push({
      _type: "customLink",
      _key: defKey,
      openInNewTab: true,
      href: part.href,
    });
    return span(part.text, [defKey]);
  });
  return { _type: "block", _key: key(), style: "normal", markDefs, children };
};

// ─── Site-wide ───
const SITE_TITLE = "Mohamed Rani";
const SITE_DESCRIPTION =
  "A place where founders pitch ideas, get an instant score on clarity, market fit and uniqueness, and see what the community backs.";
const CONTACT_EMAIL = "mohamedrani2005@gmail.com";
const GITHUB = "https://github.com/morani20";
const INSTAGRAM = "https://www.instagram.com/codee_map/";

const settings = {
  _id: "settings",
  _type: "settings",
  siteTitle: SITE_TITLE,
  siteDescription: SITE_DESCRIPTION,
  logo: null,
  socialLinks: {
    linkedin: null,
    facebook: null,
    twitter: null,
    instagram: INSTAGRAM,
    youtube: null,
  },
};

const navbar = {
  _id: "navbar",
  columns: [
    {
      _key: "nav-explore",
      type: "column",
      title: "Explore",
      links: [
        {
          _key: "nav-explore-1",
          name: "All pitches",
          icon: "rocket",
          description: "Browse every startup idea shared by founders.",
          openInNewTab: false,
          href: "/startup",
        },
        {
          _key: "nav-explore-2",
          name: "Education",
          icon: "graduation-cap",
          description: "Ideas that change how people learn.",
          openInNewTab: false,
          href: "/category/education",
        },
        {
          _key: "nav-explore-3",
          name: "Fintech",
          icon: "wallet",
          description: "Money tools for people and small business.",
          openInNewTab: false,
          href: "/category/fintech",
        },
      ],
    },
    {
      _key: "nav-blog",
      type: "link",
      name: "Blog",
      description: "",
      openInNewTab: false,
      href: "/blog",
    },
    {
      _key: "nav-pitch",
      type: "link",
      name: "Pitch",
      description: "",
      openInNewTab: false,
      href: "/startup/create",
    },
  ],
  buttons: [
    {
      _key: "nav-btn-1",
      _type: "button",
      text: "Browse pitches",
      variant: "default",
      openInNewTab: false,
      href: "/startup",
    },
  ],
};

const footer = {
  _id: "footer",
  richText: [
    linkBlock([
      `© ${new Date().getFullYear()} ${SITE_TITLE}. Built by `,
      { text: "Mohamed Rani", href: GITHUB },
      " · ",
      { text: "GitHub", href: GITHUB },
      " · ",
      { text: "Instagram", href: INSTAGRAM },
      " · ",
      { text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
    ]),
  ],
};

// ─── Categories ───
const categories = [
  ["education", "Education", "Ideas that change how people learn and teach."],
  ["fintech", "Fintech", "Money tools for people and small business."],
  ["health", "Health", "Care that is faster, cheaper and easier to reach."],
  ["logistics", "Logistics", "Moving goods and people with less waste."],
  ["climate", "Climate", "Energy and sustainability for everyday life."],
  ["food", "Food", "From farm to table, with fewer steps in between."],
].map(([slug, title, description]) => ({
  _id: `category-${slug}`,
  _type: "category",
  _updatedAt: "2026-06-01T10:00:00Z",
  title,
  slug,
  description,
}));

const categoryBySlug = (slug: string) =>
  categories.find((c) => c.slug === slug) ?? null;

// ─── Authors ───
const authors = [
  {
    _id: "author-mohamed",
    name: "Mohamed Rani",
    username: "morani20",
    email: CONTACT_EMAIL,
    position: "Founder & Developer",
    bio: "Builds web products and shares what he learns on Instagram as Code Map.",
  },
  {
    _id: "author-lina",
    name: "Lina Haddad",
    username: "linahaddad",
    email: "",
    position: "Operations lead",
    bio: "Spent six years in last-mile delivery. Now fixing it for small shops.",
  },
  {
    _id: "author-omar",
    name: "Omar Nasser",
    username: "omarnasser",
    email: "",
    position: "Teacher turned founder",
    bio: "Taught maths for ten years and wants every student to have a good tutor.",
  },
  {
    _id: "author-dana",
    name: "Dana Khoury",
    username: "danakhoury",
    email: "",
    position: "Product designer",
    bio: "Designs health tools that respect people's time.",
  },
].map((a) => ({ ...a, _type: "author", image: null }));

const authorById = (id: string) => authors.find((a) => a._id === id) ?? null;

// ─── Startups ───
type Seed = {
  slug: string;
  title: string;
  description: string;
  category: string;
  author: string;
  views: number;
  upvotes: number;
  createdAt: string;
  scores: [number, number, number];
  problem: string;
  solution: string;
  market: string;
  model: string;
};

const seeds: Seed[] = [
  {
    slug: "souq-route",
    title: "Souq Route",
    description:
      "Delivery routes for small shops, planned from one phone and shared with customers over WhatsApp.",
    category: "logistics",
    author: "author-lina",
    views: 1840,
    upvotes: 214,
    createdAt: "2026-06-24T09:00:00Z",
    scores: [88, 81, 74],
    problem:
      "Small shops plan deliveries by hand. A driver wastes an hour a day on a bad route, and customers keep calling to ask where their order is.",
    solution:
      "The shop pastes in a list of addresses. Souq Route returns the shortest order of stops and sends each customer a live arrival time over WhatsApp.",
    market:
      "There are millions of independent shops that deliver locally. None of them can afford the software built for large fleets.",
    model:
      "A flat monthly fee per driver, with the first ten deliveries a day free.",
  },
  {
    slug: "tutor-loop",
    title: "Tutor Loop",
    description:
      "Peer tutoring where students earn credit by teaching a topic and spend it on one they find hard.",
    category: "education",
    author: "author-omar",
    views: 1522,
    upvotes: 187,
    createdAt: "2026-06-18T12:30:00Z",
    scores: [84, 76, 82],
    problem:
      "Private tutors are expensive, and students who struggle rarely have a friend who can explain a topic well.",
    solution:
      "Students pair up by subject. Teaching a topic earns credit that buys sessions on a topic they find hard.",
    market:
      "Every school has the same gap. Schools pay for a simple report showing who learned what.",
    model: "A per-school licence, free for students.",
  },
  {
    slug: "clinic-queue",
    title: "Clinic Queue",
    description:
      "Know your place in the clinic line without waiting in it. Patients get a message when their turn is near.",
    category: "health",
    author: "author-dana",
    views: 1310,
    upvotes: 162,
    createdAt: "2026-06-12T08:15:00Z",
    scores: [91, 79, 68],
    problem:
      "Waiting rooms are crowded, and people with a cold sit next to people who are seriously ill.",
    solution:
      "Patients check in from their phone and wait wherever they like. The clinic sees the day's load in one screen.",
    market:
      "Any clinic that runs on walk-ins. The first customers are private clinics with two to ten doctors.",
    model: "A monthly subscription per clinic.",
  },
  {
    slug: "solar-share",
    title: "Solar Share",
    description:
      "Neighbours split the cost and the output of one rooftop solar array, with billing handled for them.",
    category: "climate",
    author: "author-mohamed",
    views: 1104,
    upvotes: 149,
    createdAt: "2026-06-05T16:45:00Z",
    scores: [79, 86, 88],
    problem:
      "Most people rent or live in a building where installing panels is not their decision, so clean power stays out of reach.",
    solution:
      "One roof, many homes. Solar Share handles the contract, the metering and the monthly settlement between neighbours.",
    market:
      "Apartment blocks in cities with high power prices and strong sun.",
    model: "A small percentage of the energy sold inside each block.",
  },
  {
    slug: "craft-ledger",
    title: "Craft Ledger",
    description:
      "Bookkeeping for makers who sell at markets and online, from a photo of a receipt.",
    category: "fintech",
    author: "author-lina",
    views: 960,
    upvotes: 133,
    createdAt: "2026-05-29T11:00:00Z",
    scores: [86, 72, 70],
    problem:
      "Makers track sales in notebooks and lose money at tax time because costs are never recorded.",
    solution:
      "Snap a receipt or log a sale in two taps. Craft Ledger tracks stock, costs and tax so the monthly numbers are ready.",
    market:
      "Independent makers and market stall owners who find spreadsheets too heavy.",
    model: "Free for the first fifty entries a month, then a small subscription.",
  },
  {
    slug: "code-map",
    title: "Code Map",
    description:
      "A visual roadmap that shows beginner developers exactly what to learn next.",
    category: "education",
    author: "author-mohamed",
    views: 905,
    upvotes: 121,
    createdAt: "2026-05-21T14:20:00Z",
    scores: [82, 77, 85],
    problem:
      "New developers get lost between hundreds of tutorials and never know whether they are ready for a job.",
    solution:
      "Code Map draws one path from the first lesson to the first job, with a single clear next step at every point.",
    market:
      "Self-taught developers and bootcamp students, reached through short videos on social media.",
    model: "Free roadmap with paid projects and mentor reviews.",
  },
  {
    slug: "fresh-link",
    title: "Fresh Link",
    description:
      "Farms sell surplus produce straight to nearby restaurants before it spoils.",
    category: "food",
    author: "author-omar",
    views: 744,
    upvotes: 98,
    createdAt: "2026-05-14T07:50:00Z",
    scores: [80, 83, 72],
    problem:
      "Farms throw away produce they cannot sell in time, while restaurants pay more through middlemen.",
    solution:
      "Farms post what they have left. Restaurants within thirty kilometres reserve it and pay in the app.",
    market: "Restaurants and cafés that buy fresh produce every day.",
    model: "A small fee on every order, paid by the restaurant.",
  },
  {
    slug: "rent-pulse",
    title: "Rent Pulse",
    description:
      "Tenants and landlords agree on a fair rent using real prices from the same neighbourhood.",
    category: "fintech",
    author: "author-dana",
    views: 612,
    upvotes: 76,
    createdAt: "2026-05-02T10:10:00Z",
    scores: [75, 70, 66],
    problem:
      "Rent talks turn into arguments because nobody has the numbers.",
    solution:
      "Rent Pulse shows what similar homes nearby cost and suggests a range both sides can accept.",
    market: "Tenants in cities where rents have risen faster than wages.",
    model: "Free for tenants, paid reports for landlords and agents.",
  },
];

const buildPitch = (s: Seed) =>
  [
    "## The problem",
    "",
    s.problem,
    "",
    "## The solution",
    "",
    s.solution,
    "",
    "## Who it is for",
    "",
    s.market,
    "",
    "## How it makes money",
    "",
    s.model,
    "",
  ].join("\n");

const startups = seeds.map((s) => {
  const category = categoryBySlug(s.category) as Any;
  const author = authorById(s.author) as Any;
  const [clarity, market, uniqueness] = s.scores;
  return {
    _id: `startup-${s.slug}`,
    _type: "startup",
    _createdAt: s.createdAt,
    _updatedAt: s.createdAt,
    title: s.title,
    slug: s.slug,
    description: s.description,
    category: category.title as string,
    categoryRef: category._id as string,
    image: null,
    pitch: buildPitch(s),
    views: s.views,
    upvotes: s.upvotes,
    author,
    aiAnalysis: {
      overallScore: Math.round((clarity + market + uniqueness) / 3),
      clarity: {
        score: clarity,
        feedback:
          "The problem and the solution are both stated in plain words. A reader understands the idea after one pass.",
      },
      marketPositioning: {
        score: market,
        feedback:
          "The target customer is clear. Adding a rough size for that market would make the case stronger.",
      },
      uniqueness: {
        score: uniqueness,
        feedback:
          "Similar products exist, but the focus on this specific customer sets this one apart.",
      },
      suggestions: [
        "Add one number that proves people already feel this problem.",
        "Name the first ten customers you would approach and why.",
        "Explain what you would build first in the first four weeks.",
      ],
      analyzedAt: s.createdAt,
    },
  };
});

const cardFields = (s: Any) => ({
  _id: s._id,
  title: s.title,
  slug: s.slug,
  description: s.description,
  category: s.category,
  image: null,
  _createdAt: s._createdAt,
  views: s.views,
  upvotes: s.upvotes,
  author: {
    name: s.author.name,
    image: null,
    username: s.author.username,
  },
});

const byCreatedDesc = (a: Any, b: Any) =>
  b._createdAt.localeCompare(a._createdAt);
const byUpvotesDesc = (a: Any, b: Any) =>
  b.upvotes - a.upvotes || byCreatedDesc(a, b);
const byViewsDesc = (a: Any, b: Any) =>
  b.views - a.views || byCreatedDesc(a, b);

// ─── Comments ───
const comments = [
  {
    _id: "comment-1",
    _createdAt: "2026-06-25T10:00:00Z",
    content:
      "The WhatsApp part is the winning move. Shop owners already live in that app.",
    startupId: "startup-souq-route",
    authorId: "author-omar",
  },
  {
    _id: "comment-2",
    _createdAt: "2026-06-25T13:10:00Z",
    content: "How would you handle drivers with no data on their phone?",
    startupId: "startup-souq-route",
    authorId: "author-dana",
  },
  {
    _id: "comment-3",
    _createdAt: "2026-06-19T09:30:00Z",
    content: "I would have loved this at school. Does it work for university too?",
    startupId: "startup-tutor-loop",
    authorId: "author-mohamed",
  },
  {
    _id: "comment-4",
    _createdAt: "2026-06-13T18:00:00Z",
    content: "Doctors will ask about patient privacy first. Worth answering early.",
    startupId: "startup-clinic-queue",
    authorId: "author-lina",
  },
];

// ─── Blog ───
const blogAuthor = {
  _id: "author-mohamed",
  name: "Mohamed Rani",
  position: "Founder & Developer",
  image: null,
};

const blogs = [
  {
    slug: "how-to-write-a-pitch-in-one-page",
    title: "How to write a pitch in one page",
    description:
      "Four short sections are enough to explain almost any startup idea. Here is what goes in each one.",
    publishedAt: "2026-06-20T09:00:00Z",
    body: [
      ["h2", "Start with the problem"],
      [
        "normal",
        "Describe who has the problem and what it costs them today. If you cannot say it in two sentences, the idea is not ready yet.",
      ],
      ["h2", "Say what you will build"],
      [
        "normal",
        "Write the first version, not the dream version. A reader should be able to picture what a customer sees on day one.",
      ],
      ["h2", "Show who pays"],
      [
        "normal",
        "Name the customer and the price. Even a rough guess shows you have thought about it.",
      ],
    ],
  },
  {
    slug: "what-a-pitch-score-really-means",
    title: "What a pitch score really means",
    description:
      "A high score does not mean a good business. It means the idea is easy to understand and easy to compare.",
    publishedAt: "2026-06-08T09:00:00Z",
    body: [
      ["h2", "Clarity comes first"],
      [
        "normal",
        "If a reader cannot repeat your idea back to you, nobody else can either. Clarity is the cheapest thing to fix.",
      ],
      ["h2", "Market fit is a guess until you test it"],
      [
        "normal",
        "A score can tell you the market sounds big. Only talking to customers can tell you they will pay.",
      ],
    ],
  },
  {
    slug: "launching-in-a-weekend",
    title: "Launching a small idea in a weekend",
    description:
      "Pick one feature, one customer and one deadline. Everything else can wait until Monday.",
    publishedAt: "2026-05-27T09:00:00Z",
    body: [
      ["h2", "Cut the list in half, then again"],
      [
        "normal",
        "Most weekend projects fail because they try to ship five features. Ship the one that proves the idea.",
      ],
      ["h2", "Show it to ten people"],
      [
        "normal",
        "Send the link to ten people who have the problem. Their reaction tells you more than a month of planning.",
      ],
    ],
  },
].map((b, i) => ({
  _type: "blog",
  _id: `blog-${i + 1}`,
  _createdAt: b.publishedAt,
  _updatedAt: b.publishedAt,
  title: b.title,
  description: b.description,
  slug: `/blog/${b.slug}`,
  orderRank: `0|a${i}:`,
  image: null,
  publishedAt: b.publishedAt,
  authors: blogAuthor,
  richText: b.body.map(([style, text]) => block(text as string, style as string)),
  pageBuilder: [] as Any[],
  seoTitle: b.title,
  seoDescription: b.description,
}));

const blogCard = (b: Any) => ({
  _type: b._type,
  _id: b._id,
  title: b.title,
  description: b.description,
  slug: b.slug,
  orderRank: b.orderRank,
  image: null,
  publishedAt: b.publishedAt,
  authors: b.authors,
});

const blogIndex = {
  _id: "blogIndex",
  _type: "blogIndex",
  title: "Blog",
  description:
    "Short, practical notes on pitching ideas, testing them and shipping small.",
  displayFeaturedBlogs: false,
  featuredBlogsCount: 0,
  pageBuilder: [] as Any[],
  slug: "/blog",
  seoTitle: "Blog",
  seoDescription:
    "Short, practical notes on pitching ideas, testing them and shipping small.",
};

// ─── Home page ───
const homePage = {
  _id: "homePage",
  _type: "homePage",
  title: "Home",
  seoTitle: `${SITE_TITLE} — Pitch your startup idea`,
  seoDescription: SITE_DESCRIPTION,
  pageBuilder: [
    {
      _key: "hero",
      _type: "heroSection",
      badge: "Built by Mohamed Rani",
      title: "Pitch your idea. Get scored. Get backed.",
      subtitle:
        "Share a startup idea in a few lines, get an instant score for clarity, market fit and uniqueness, and see which ideas the community backs.",
      buttons: [
        {
          _key: "hero-b1",
          _type: "button",
          text: "Browse pitches",
          variant: "default",
          openInNewTab: false,
          href: "/startup",
        },
        {
          _key: "hero-b2",
          _type: "button",
          text: "Pitch your idea",
          variant: "secondary",
          openInNewTab: false,
          href: "/startup/create",
        },
      ],
      decorativeImages: [],
    },
    {
      _key: "top",
      _type: "topPitchesSection",
      eyebrow: "Trending",
      title: "Top pitches right now",
      count: 6,
    },
    {
      _key: "features",
      _type: "featureCardsIcon",
      eyebrow: "How it works",
      title: "From a rough idea to a clear pitch",
      cards: [
        {
          _key: "fc1",
          _type: "featureCardIcon",
          title: "Share your idea",
          animationVariant: "avatars",
          richText: [
            block(
              "Write the problem, the solution and who it is for. Four short sections are enough."
            ),
          ],
        },
        {
          _key: "fc2",
          _type: "featureCardIcon",
          title: "Get an instant score",
          animationVariant: "text-highlight",
          richText: [
            block(
              "Every pitch is scored for clarity, market positioning and uniqueness, with suggestions to improve it."
            ),
          ],
        },
        {
          _key: "fc3",
          _type: "featureCardIcon",
          title: "Collect feedback",
          animationVariant: "keyboard-keys",
          richText: [
            block(
              "Founders and readers upvote ideas and leave comments, so you know what is worth building."
            ),
          ],
        },
      ],
      features: [
        "Instant scoring",
        "Clear suggestions",
        "Upvotes",
        "Comments",
        "Founder profiles",
        "Light and dark mode",
      ],
    },
    {
      _key: "integrations",
      _type: "integrationsSection",
      eyebrow: "Categories",
      title: "Ideas from every corner",
      subtitle:
        "Education, fintech, health, logistics, climate and food. Pick a category and see what founders are building.",
      integrations: [
        ["Education", "Ideas that change how people learn and teach."],
        ["Fintech", "Money tools for people and small business."],
        ["Health", "Care that is faster, cheaper and easier to reach."],
        ["Logistics", "Moving goods and people with less waste."],
        ["Climate", "Energy and sustainability for everyday life."],
        ["Food", "From farm to table, with fewer steps in between."],
      ].map(([name, description], i) => ({
        _key: `int${i}`,
        name,
        description,
        icon: null,
      })),
    },
    {
      _key: "faq",
      _type: "faqSection",
      eyebrow: "FAQ",
      title: "Questions people ask",
      subtitle: "Short answers about how pitching works.",
      faqs: [
        [
          "How is a pitch scored?",
          "Each pitch is read for clarity, market positioning and uniqueness. You get a score for each one and a short list of ways to improve.",
        ],
        [
          "Do I need an account to browse?",
          "No. Anyone can read pitches. You only need to sign in to post a pitch or leave a comment.",
        ],
        [
          "Who built this?",
          "Mohamed Rani. You can find the code on GitHub and new work on Instagram as Code Map.",
        ],
        [
          "Is this a live product?",
          "This site runs in demo mode with sample pitches, so nothing you do here is saved.",
        ],
      ].map(([title, answer], i) => ({
        _id: `faq-${i}`,
        title,
        richText: [block(answer as string)],
      })),
    },
  ],
};

// ─── OG data ───
const ogFor = (d: Any) =>
  d
    ? {
        _id: d._id,
        _type: d._type,
        title: d.seoTitle ?? d.title ?? SITE_TITLE,
        description: d.seoDescription ?? d.description ?? SITE_DESCRIPTION,
        image: null,
        dominantColor: null,
        seoImage: null,
        logo: null,
        date: d._createdAt ?? d.publishedAt ?? "2026-06-01T00:00:00Z",
      }
    : null;

// ─── Dispatcher ───
export function mockQuery(query: string, params: Record<string, Any> = {}): Any {
  switch (query) {
    // Pages
    case q.queryHomePageData:
      return homePage;
    case q.querySlugPageData:
      return null;
    case q.querySlugPagePaths:
      return [];

    // Blog
    case q.queryBlogIndexPageData:
      return blogIndex;
    case q.queryBlogIndexPageBlogs: {
      const start = Number(params.start ?? 0);
      const end = Number(params.end ?? blogs.length);
      return blogs.slice(start, end).map(blogCard);
    }
    case q.queryAllBlogDataForSearch:
      return blogs.map(blogCard);
    case q.queryBlogIndexPageBlogsCount:
      return blogs.length;
    case q.queryBlogSlugPageData:
      return blogs.find((b) => b.slug === params.slug) ?? null;
    case q.queryBlogPaths:
      return blogs.map((b) => b.slug);

    // OG
    case q.queryHomePageOGData:
      return ogFor(homePage);
    case q.querySlugPageOGData:
      return null;
    case q.queryBlogPageOGData:
      return ogFor(blogs.find((b) => b._id === params.id));
    case q.queryGenericPageOGData:
      return (
        ogFor(startups.find((s) => s._id === params.id)) ??
        ogFor(blogs.find((b) => b._id === params.id)) ??
        ogFor(homePage)
      );

    // Site chrome
    case q.queryFooterData:
      return footer;
    case q.queryNavbarData:
      return navbar;
    case q.queryGlobalSeoSettings:
      return settings;
    case q.querySettingsData:
      return {
        _id: settings._id,
        _type: settings._type,
        siteTitle: settings.siteTitle,
        siteDescription: settings.siteDescription,
        logo: null,
        socialLinks: settings.socialLinks,
        contactEmail: CONTACT_EMAIL,
      };
    case q.queryRedirects:
      return [];
    case q.querySitemapData:
      return {
        slugPages: [],
        blogPages: blogs.map((b) => ({
          slug: b.slug,
          lastModified: b._updatedAt,
        })),
        startupPages: startups.map((s) => ({
          slug: s._id,
          lastModified: s._updatedAt,
        })),
        categoryPages: categories.map((c) => ({
          slug: c.slug,
          lastModified: c._updatedAt,
        })),
      };

    // Startups
    case q.queryStartups:
      return [...startups].sort(byCreatedDesc).map(cardFields);
    case q.queryStartupsByUpvotes:
      return [...startups].sort(byUpvotesDesc).map(cardFields);
    case q.queryStartupsByViews:
      return [...startups].sort(byViewsDesc).map(cardFields);
    case q.queryStartupById:
      return startups.find((s) => s._id === params.id) ?? null;
    case q.queryRelatedStartups:
      return startups
        .filter(
          (s) =>
            s.categoryRef === params.categoryRef && s._id !== params.excludeId
        )
        .sort(byUpvotesDesc)
        .slice(0, 6)
        .map(cardFields);
    case q.queryStartupsByAuthor:
      return startups
        .filter((s) => s.author._id === params.id)
        .sort(byCreatedDesc)
        .map((s) => ({
          _id: s._id,
          title: s.title,
          slug: s.slug,
          description: s.description,
          category: s.category,
          image: null,
          _createdAt: s._createdAt,
          views: s.views,
          upvotes: s.upvotes,
        }));
    case q.queryTopStartups:
      return [...startups]
        .sort(byUpvotesDesc)
        .slice(0, Number(params.count ?? 6))
        .map(cardFields);
    case q.queryStartupViews: {
      const s = startups.find((x) => x._id === params.id);
      return s ? { _id: s._id, views: s.views } : null;
    }
    case q.queryStartupsByCategory:
      return startups
        .filter((s) => {
          const c = categories.find((x) => x._id === s.categoryRef);
          return c?.slug === params.slug;
        })
        .sort(byCreatedDesc)
        .map(cardFields);

    // Categories
    case q.queryAllCategories:
      return [...categories]
        .sort((a, b) => a.title.localeCompare(b.title))
        .map(({ _id, title, slug, description }) => ({
          _id,
          title,
          slug,
          description,
        }));
    case q.queryCategoryBySlug: {
      const c = categoryBySlug(params.slug);
      return c
        ? {
            _id: c._id,
            title: c.title,
            slug: c.slug,
            description: c.description,
          }
        : null;
    }
    case q.queryCategoryPaths:
      return categories.map((c) => c.slug);
    case q.queryAllCategoriesWithCount:
      return [...categories]
        .sort((a, b) => a.title.localeCompare(b.title))
        .map(({ _id, title, slug, description }) => ({
          _id,
          title,
          slug,
          description,
          count: startups.filter((s) => s.categoryRef === _id).length,
        }));

    // Playlist (editor's picks)
    case q.queryPlaylistBySlug:
      return {
        title: "Editor's picks",
        select: [...startups].sort(byUpvotesDesc).slice(0, 3).map((s) => ({
          _id: s._id,
          title: s.title,
          slug: s.slug,
          description: s.description,
          category: s.category,
          image: null,
          author: { name: s.author.name, image: null },
          views: s.views,
          upvotes: s.upvotes,
        })),
      };

    // Authors
    case q.queryAuthorByGithubId:
      return null;
    case q.queryAuthorById:
      return authorById(params.id);

    // Comments
    case q.queryRecentActivityByAuthor:
      return comments
        .filter((c) => c.authorId === params.id)
        .sort(byCreatedDesc)
        .slice(0, 10)
        .map((c) => {
          const s = startups.find((x) => x._id === c.startupId);
          return {
            _id: c._id,
            _createdAt: c._createdAt,
            content: c.content,
            startup: s ? { _id: s._id, title: s.title } : null,
          };
        });
    case q.queryCommentsByStartup:
      return comments
        .filter((c) => c.startupId === params.id)
        .sort(byCreatedDesc)
        .map((c) => {
          const a = authorById(c.authorId) as Any;
          return {
            _id: c._id,
            _createdAt: c._createdAt,
            content: c.content,
            author: a
              ? { _id: a._id, name: a.name, username: a.username, image: null }
              : null,
          };
        });

    default:
      return null;
  }
}

/** Id of the demo user that "Sign in" logs in as. */
export const DEMO_USER_ID = "author-mohamed";
export const DEMO_USER = {
  id: DEMO_USER_ID,
  name: "Mohamed Rani",
  email: CONTACT_EMAIL,
};
export const MOCK_STARTUP_UPVOTES: Record<string, number> = Object.fromEntries(
  startups.map((s) => [s._id, s.upvotes])
);
