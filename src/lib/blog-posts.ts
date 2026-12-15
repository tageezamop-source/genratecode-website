export type BlogSection = {
  heading?: string;
  paragraphs: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  date: string;
  readingMinutes: number;
  sections: BlogSection[];
  cta: { text: string; href: string };
};

export const blogPosts: BlogPost[] = [
  {
    slug: "choosing-a-software-development-company-perth",
    title: "How to choose a software development company in Perth: 8 questions to ask",
    seoTitle: "How to Choose a Software Development Company in Perth",
    description:
      "Eight questions Greater Perth businesses should ask before hiring a software developer, from fixed pricing to who owns the code.",
    date: "2026-12-15",
    readingMinutes: 5,
    sections: [
      {
        paragraphs: [
          "Hiring a software team is one of the bigger decisions a growing business makes. The right partner saves you months and money. The wrong one leaves you with a half-built product and code nobody else can maintain. If you run a business anywhere in Greater Perth, from Joondalup to Rockingham, these eight questions will help you compare developers on the things that matter.",
        ],
      },
      {
        heading: "1. Have they built something like this before?",
        paragraphs: [
          "Ask for two or three examples close to your project: a customer portal, an internal tool, a booking system or an AI workflow. A team that has solved a similar problem already knows where the hard parts are, and your quote will reflect that.",
        ],
      },
      {
        heading: "2. Will they give you a fixed price, or only an hourly rate?",
        paragraphs: [
          "Hourly billing puts all the risk on you. A fixed-price quote for a clearly defined scope tells you the developer has thought the project through. At Genrate Code, every project starts with a scoping session and a fixed price, so Perth business owners know the cost before any work begins.",
        ],
      },
      {
        heading: "3. Who owns the code when the project ends?",
        paragraphs: [
          "Make sure the contract says the source code, designs and accounts are transferred to you. Ask where the code will live during the project, and whether you will have access to it from day one.",
        ],
      },
      {
        heading: "4. How will you see progress?",
        paragraphs: [
          "Good teams show working software every week or two, not just status reports. Ask how often you will see a demo and how you can give feedback between demos.",
        ],
      },
      {
        heading: "5. What happens after launch?",
        paragraphs: [
          "Software needs updates, security fixes and small improvements. Ask what support looks like after go-live, how quickly bugs are fixed and what ongoing help costs.",
        ],
      },
      {
        heading: "6. Can they work in Perth hours?",
        paragraphs: [
          "Time zones matter when something breaks. Check that the team will be reachable during the Western Australian business day and how quickly they reply to messages. Genrate Code replies to every enquiry within 24 hours.",
        ],
      },
      {
        heading: "7. How do they handle your data?",
        paragraphs: [
          "If your software stores customer or staff information, ask where it will be hosted, how it is backed up and who can access it. Australian businesses have obligations under the Privacy Act, so your developer should be comfortable answering these questions.",
        ],
      },
      {
        heading: "8. Can they start small?",
        paragraphs: [
          "The safest way to build software is to start with the smallest version that proves the idea, then grow it. Ask whether the developer can deliver a first working version in weeks rather than months.",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          "If you are comparing software developers for a project in Greater Perth, we are happy to answer these questions about our own work. Book a free call to talk through your idea and get a fixed-price quote.",
        ],
      },
    ],
    cta: { text: "Book a free call", href: "/contact" },
  },
  {
    slug: "ai-automation-perth-small-business",
    title: "7 practical ways Perth small businesses can use AI automation",
    seoTitle: "7 Practical AI Automation Ideas for Perth Small Businesses",
    description:
      "Seven ways small businesses across Greater Perth are using AI to save time on quotes, emails, bookings and admin, and how to start.",
    date: "2026-12-15",
    readingMinutes: 4,
    sections: [
      {
        paragraphs: [
          "AI is no longer only for large companies. Small businesses across Greater Perth, from trades in Midland to clinics in Subiaco, can now automate everyday admin for far less than the cost of a new hire. Here are seven practical places to start.",
        ],
      },
      {
        heading: "1. Answering common customer questions",
        paragraphs: [
          "A chat assistant trained on your own services, prices and policies can answer the questions your team hears every day, at any hour. It hands anything unusual to a person.",
        ],
      },
      {
        heading: "2. Drafting quotes and proposals",
        paragraphs: [
          "AI can turn a job description or site notes into a first-draft quote in your template, which your team checks and sends. This is useful for trades, construction and professional services.",
        ],
      },
      {
        heading: "3. Sorting and replying to emails",
        paragraphs: [
          "Automation can label incoming emails, pull out the key details and draft replies for common requests, so your inbox takes minutes instead of hours.",
        ],
      },
      {
        heading: "4. Booking and reminders",
        paragraphs: [
          "Connect your calendar to an assistant that books appointments, sends reminders and fills cancellations, which cuts no-shows for clinics, salons and service businesses.",
        ],
      },
      {
        heading: "5. Data entry between systems",
        paragraphs: [
          "If your team copies information from forms into spreadsheets or accounting software, an automated workflow can do it accurately and instantly.",
        ],
      },
      {
        heading: "6. Summarising documents",
        paragraphs: [
          "AI can read contracts, reports or tender documents and pull out dates, amounts and obligations, so you read the summary first and the detail only where it matters.",
        ],
      },
      {
        heading: "7. Reporting",
        paragraphs: [
          "Weekly sales, job or stock reports can be generated automatically and sent to your inbox every Monday morning.",
        ],
      },
      {
        heading: "Where to start",
        paragraphs: [
          "Pick the one task your team repeats most often and measure how long it takes today. That is usually the best first automation, because the time saved is easy to see. Genrate Code builds AI automations for businesses across Greater Perth, starting with a small, fixed-price project.",
        ],
      },
    ],
    cta: { text: "Talk to us about your first automation", href: "/contact" },
  },
  {
    slug: "build-an-mvp-perth-startup",
    title: "How Perth startups can build an MVP in 4 to 8 weeks",
    seoTitle: "How Perth Startups Can Build an MVP in 4 to 8 Weeks",
    description:
      "A step-by-step guide for Greater Perth founders on scoping, building and launching a minimum viable product in 4 to 8 weeks.",
    date: "2026-12-15",
    readingMinutes: 4,
    sections: [
      {
        paragraphs: [
          "A minimum viable product, or MVP, is the smallest version of your product that real customers can use and pay for. For founders in Perth, a focused MVP is the fastest way to test an idea, win early customers and show investors traction. Here is how to get one built in four to eight weeks.",
        ],
      },
      {
        heading: "Step 1: Write down the one problem you solve",
        paragraphs: [
          "Before any design or code, write one sentence: who your customer is and what problem you solve for them. Every feature in your MVP should serve that sentence.",
        ],
      },
      {
        heading: "Step 2: Cut the feature list in half, then again",
        paragraphs: [
          "List everything you want the product to do, then keep only what a customer needs to get value the first time they use it. Logins, payments and one core workflow are often enough.",
        ],
      },
      {
        heading: "Step 3: Choose proven technology",
        paragraphs: [
          "An MVP is not the place for experiments. Modern web frameworks and managed hosting let a small team build quickly, scale later and avoid large server bills.",
        ],
      },
      {
        heading: "Step 4: Build in short cycles",
        paragraphs: [
          "Work in one or two week cycles, with a working demo at the end of each. This keeps the project on track and lets you show progress to early users.",
        ],
      },
      {
        heading: "Step 5: Launch to a small group first",
        paragraphs: [
          "Invite 10 to 20 target customers to try the product. Watch how they use it, fix what confuses them and ask whether they would pay.",
        ],
      },
      {
        heading: "Step 6: Decide what comes next",
        paragraphs: [
          "After launch you will know which features matter. Some founders raise money at this point. Others grow from early revenue. Either way, you are deciding with real evidence instead of guesses.",
        ],
      },
      {
        heading: "Building your MVP with Genrate Code",
        paragraphs: [
          "Genrate Code builds MVPs for founders across Greater Perth, with a fixed price and a working product in four to eight weeks.",
        ],
      },
    ],
    cta: { text: "Book a free scoping call", href: "/contact" },
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
