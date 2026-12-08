// One place for every project. The cards, the index and the articles all read
// from this list, so the view follows the data (see PLAN.md, section 2).
// Rule: only real links and claims that the linked repo backs up.

import tshirtShot from "../assets/shots/tshirt.jpg";
import careerShot from "../assets/shots/career.jpg";
import businessShot from "../assets/shots/business.jpg";
import portfolioShot from "../assets/shots/portfolio.jpg";

const GH = "https://github.com/Timothy-Bailey4-10";

export const projects = [
  {
    slug: "jersey-givers",
    title: "Jersey Givers",
    tagline: "T-shirt storefront and live style guide",
    badge: "Course project · Individual",
    status: "live",
    date: "Fall 2026",
    stack: ["html", "css", "javascript", "playwright", "axe"],
    skills: ["Discover", "Build", "Measure"],
    image: tshirtShot,
    imageAlt:
      "Jersey Givers storefront: the headline 'Pull it on, join the cause.' next to a white T-shirt, size buttons S to XL and an Add to demo bag button",
    audience: "New Jersey college students who volunteer in their city",
    summary:
      "A branded storefront and live style guide for a fictional volunteer T-shirt brand, built with an AI collaborator one decision at a time.",
    demoUrl: "https://timothy-bailey4-10.github.io/is117-t-shirt-assignment/",
    repoUrl: `${GH}/is117-t-shirt-assignment`,
    checksUrl: `${GH}/is117-t-shirt-assignment/blob/main/SPEC.md#evidence`,
    checksLabel: "Check results (SPEC.md)",
    thirtySeconds: {
      who: "Students who volunteer in New Jersey and want to show they're part of a crew without bragging.",
      built:
        "The brand (name, promise, voice), an original SVG logo, a storefront with a size picker and a demo bag, and a style guide that shares the same CSS.",
      checked:
        "npm run check passed on 2026-11-03: format, lint, 7 server tests and 10 Chromium tests, including axe accessibility scans on 3 pages. I also checked it with a keyboard and at phone width.",
    },
    contribution: {
      mine: [
        "Chose the audience, the name Jersey Givers, the promise and the three voice traits (impactful, local, connecting).",
        "Compared a modernist and a postmodernist hero, then picked and adjusted the postmodern one.",
        "Directed the logo (New Jersey outline, tilted yellow bar) and kept it after a review at small sizes.",
        "Reviewed the page myself in the browser, by keyboard and at phone width, and asked for the hero sentence to be rewritten.",
      ],
      team: null,
      ai: "An AI coach drafted options, code and tests. I made each decision, and my reasons are recorded in SPEC.md and LEARNING.md.",
    },
    sections: [
      {
        heading: "The problem",
        body: [
          "The same white T-shirt can mean very different things. The task was to give it a brand for one specific audience and make that brand show up in a real website and a live style guide.",
          "I picked college students who already volunteer in their city. Their worry: they don't want the shirt to look like bragging about helping.",
        ],
      },
      {
        heading: "How I decided",
        decisions: [
          {
            label: "Audience",
            text: "The class gave everyone the same white T-shirt. My first choice was who it's for: college students who volunteer in their own city. I wanted the shirt to stand for belonging, so wearing it shows you're part of a crew that shows up. I picked belonging over other goals because “it induces positive feelings for the interested volunteers due to catching the eye of someone.”",
          },
          {
            label: "Second visitor",
            text: "To test the same page against a different need, I added a first-timer: a student who has never volunteered and wonders whether the shirt is for them. My guess is that many New Jersey students are in that spot. It's a guess I haven't measured.",
          },
          {
            label: "Name",
            text: "I chose Jersey Givers out of two options because “it's about giving, a little catchy,” and it says where the brand is from.",
          },
          {
            label: "Archetype",
            text: "I chose Everyperson over Caregiver because it reaches more college students. My hunch was that Caregiver would appeal to a narrower group. That hunch isn't tested, so I wrote it down as an assumption.",
          },
          {
            label: "Voice",
            text: "I described the voice in three words of my own: impactful, local, connecting. The AI drafted a two-sentence line. I cut the first sentence and changed “crew” to “cause”, which gave “Pull it on, join the cause.”",
          },
          {
            label: "Look",
            text: "I compared two heroes with the same words and the same shirt. One was modernist, after a 1918 Kauffer poster. The other was postmodernist, after Martine Bedin's 1981 Super lamp for Memphis. I picked the postmodern one because I liked how it looked, and its ring of different-colored dots reads as many different people with one cause. Then I asked for a bigger name (twice), a shirt that fades in, size buttons and a bigger shirt. I thought about adding a real person to the hero and decided it wasn't needed.",
          },
          {
            label: "Logo",
            text: "I asked for a New Jersey outline in the same postmodern style, a bar color that goes with it, and the state on the right. After seeing it at small sizes, I kept it.",
          },
          {
            label: "Persuasion",
            text: "I chose “From Jersey, for Jersey” (unity) because the shirt helps volunteers “stand out on their resume and linkedin” and get noticed by classmates and professors. I kept the free tip card (reciprocity) and renamed it “First shift? Do this.”",
          },
          {
            label: "Who buys it",
            text: "In the research step I compared two positions: a crew shirt for students who already volunteer, or a first-shift shirt for newcomers. I chose the crew shirt: “People who are most likely to want the shirt are driven students who want to be marketable to colleges … or employers.” Newcomers are less likely to commit, so they stayed the second visitor.",
          },
          {
            label: "Honesty",
            text: "A partner asked how buying the shirt helps the cause. I could have promised a share of the money, but I turned that down because it “would be a little dishonest. We should only ethically persuade the audience.” The page will say plainly that no donation is claimed. For the same reason I won't name a fabric for a pretend shirt.",
          },
        ],
      },
      {
        heading: "What I built",
        body: [
          "A postmodern storefront with a tilted logo, bold dots and a headline that says what the shirt is for: “Pull it on, join the cause.”",
          "Two honest persuasion ideas: a “From Jersey, for Jersey” band (unity), and a free “First shift? Do this.” tip card (reciprocity). There are no fake reviews, no fake scarcity and no invented numbers. The price is labeled as a fictional demo price.",
        ],
      },
      {
        heading: "What I'd try next",
        body: [
          "Add a short brand story or a fit guide, but only with facts I can back up. A real checkout would be a separate project.",
        ],
      },
    ],
  },
  {
    slug: "ai-career-research",
    title: "AI Career Research",
    tagline: "Field guide to the Forward Deployed Engineer role",
    badge: "Course project · Individual",
    status: "live",
    date: "Nov 2026",
    stack: ["vitepress", "markdown", "python", "github actions"],
    skills: ["Discover", "Deploy", "Present"],
    image: careerShot,
    imageAlt:
      "AI Career Research home page: a violet-to-teal title above the headline 'Forward Deployed Engineer & the AI jobs around it' and four role cards",
    audience: "Students deciding whether to aim for AI engineering jobs",
    summary:
      "A six-section guide to the Forward Deployed Engineer role and the AI jobs around it. Each fact on the FDE pages links to the exact sentence in its source.",
    demoUrl: "https://timothy-bailey4-10.github.io/is117-ai-career-research/",
    repoUrl: `${GH}/is117-ai-career-research`,
    checksUrl: "https://timothy-bailey4-10.github.io/is117-ai-career-research/sources",
    checksLabel: "Sources page",
    thirtySeconds: {
      who: "Students, me first, who want to know what AI jobs really ask for and how to get there.",
      built:
        "A VitePress site with pages on the FDE role, similar roles, skills, the job search and a student roadmap. GitHub Actions deploys it on every push.",
      checked:
        "Each figure on the main role pages links to the sentence it came from, and every source is listed on the Sources page.",
    },
    contribution: {
      mine: [
        "Chose the FDE role as my target and decided what the guide should cover.",
        "Published it with a link from each figure on the role pages to its source sentence.",
        "Wrote a four-stage student roadmap. This portfolio follows its Stage 4: internships.",
      ],
      team: null,
      ai: "AI helped draft pages and build the citation script. The sources and quotes are listed so anyone can check them.",
    },
    sections: [
      {
        heading: "The problem",
        body: [
          "AI job titles are new and fuzzy. Postings for “Forward Deployed Engineer”, “AI Engineer” and “Solutions Engineer” overlap, and most ask for 2+ years of experience.",
        ],
      },
      {
        heading: "How I decided",
        decisions: [
          {
            label: "Start wide",
            text: "The first version (Nov 5) surveyed eight new AI jobs side by side: AI Engineer, Forward Deployed Engineer, Agent Engineer, AI Evaluation Engineer, AI Product Manager, AI Trust & Safety, AI Trainer and AI Operations. I wanted to see the whole field before picking one.",
          },
          {
            label: "Pick one",
            text: "A week later (Nov 12) I chose the Forward Deployed Engineer as my target and rebuilt the site around it. The other roles became a “Similar roles” page, and I added a skills checklist and a page on finding the jobs.",
          },
          {
            label: "Link every number",
            text: "The sources disagree. Three of them put the median FDE base pay at $173,816, $183,000 and $195,000. Instead of picking one, I show all three, and each figure links to the exact sentence it came from, so a reader can check it in one click.",
          },
          {
            label: "Turn it into a plan",
            text: "Most postings ask for 2+ years of experience, so I wrote the roadmap around one idea: a student's job is to build proof. Stage 4 is a portfolio and internships, which is why this site exists and why proof sits one click from every project.",
          },
        ],
      },
      {
        heading: "What I built",
        body: [
          "A short field guide: what the work is, who's hiring, which skills postings ask for, and a roadmap from foundations to internships. It's where my goal of an AI engineer internship comes from.",
        ],
      },
      {
        heading: "What I'd try next",
        body: ["Re-check the postings each semester, because this field changes fast."],
      },
    ],
  },
  {
    slug: "solo-software-research",
    title: "Solo Software Research",
    tagline: "Group research site on one-person software businesses",
    badge: "Course project · Group of 2",
    status: "live",
    date: "Nov 2026 – now",
    stack: ["html", "css", "javascript", "github pages"],
    skills: ["Discover", "Build", "Present"],
    image: businessShot,
    imageAlt:
      "Solo Software Research home page: the title 'Research: one-person software businesses', a version 0.1 status box and the research question",
    audience: "College students and new developers who want to start a small software business",
    summary:
      "The research stage of a group project: an 11-page site that compares competitors, simulated personas and sources, with labels on every claim.",
    demoUrl: "https://timothy-bailey4-10.github.io/is-117-business-research/",
    repoUrl: `${GH}/is-117-business-research`,
    checksUrl: "https://timothy-bailey4-10.github.io/is-117-business-research/review-log.html",
    checksLabel: "Review log",
    thirtySeconds: {
      who: "College students and new developers who want to start a small, one-person software business.",
      built:
        "The team's 11-page research site, plus the competitor captures for Starter Story and MicroConf.",
      checked:
        "Every claim is labeled Evidence, Analysis, Assumption, Simulated or Planned, and peer reviews go through GitHub issues. In progress.",
    },
    contribution: {
      mine: [
        "Built the 11-page research site (see the commit history).",
        "Chose and captured competitors: Starter Story and MicroConf.",
        "Opened the team's first peer-review issue (#1) for my teammate.",
      ],
      team: {
        name: "Cs",
        handle: "cs0759",
        work: "Teammate. Their contribution is still being recorded on the site's Team page.",
      },
      ai: "AI helped capture and summarize competitors. The site's AI use page says what it did.",
    },
    sections: [
      {
        heading: "The problem",
        body: [
          "Research question: what makes small software businesses run by one person profitable, and what do college students and new developers need to start one?",
        ],
      },
      {
        heading: "How I decided",
        decisions: [
          {
            label: "Competitors",
            text: "We compared three sites that serve people starting small software businesses: Starter Story, MicroConf and Indie Hackers. I captured the first two. Both lead with big numbers and walls of testimonials, and on the pages we captured I couldn't see how the revenue figures were checked.",
          },
          {
            label: "Labels on every claim",
            text: "Every claim on the site is tagged Evidence, Analysis, Assumption, Simulated or Planned. Anything not checked yet says [VERIFY] or [TODO]. A reviewer can see at a glance what we know and what we only believe.",
          },
          {
            label: "Two positions",
            text: "Position A is a free first-step guide for students. Position B is an honest-numbers guide where every success story is labeled verified or self-reported. Our current leaning is to combine them: A as the audience, B as the way we write. The team hasn't made the final call yet.",
          },
          {
            label: "Audience",
            text: "We proposed students, especially CS students, as the first audience, and new-grad developers second. MicroConf's own page already names employed developers working toward a launch, while we saw no path aimed at students. We can also test with classmates. This is still a proposal until my teammate agrees in an issue.",
          },
        ],
      },
      {
        heading: "What I built",
        body: [
          "A plain HTML/CSS site with 11 pages: competitors, positions, personas, audience, findings, sources, a review log, team contributions, AI use and change notes. Anything not yet checked is marked [VERIFY] or [TODO] instead of passed off as fact.",
        ],
      },
      {
        heading: "What I'd try next",
        body: ["Finish the Indie Hackers analysis and fill in the team contributions with my teammate."],
      },
    ],
  },
  {
    slug: "portfolio",
    title: "This portfolio",
    self: true, // title isn't linked: the demo is this site
    tagline: "Vite + React site you're looking at",
    badge: "Course project · Individual",
    status: "live",
    date: "Dec 2026",
    stack: ["react", "vite", "github actions"],
    skills: ["Build", "Deploy", "Measure"],
    image: portfolioShot,
    imageAlt:
      "This portfolio's home page: the name Timothy Bailey in large light type beside a Profile panel listing discipline, goal, GitHub, LinkedIn and résumé",
    audience: "Engineering leads screening internship candidates for AI teams",
    summary:
      "My course projects, what I did in each and the proof behind them, built from a written plan with checks a classmate can run.",
    demoUrl: "https://timothy-bailey4-10.github.io/is117-portfolio-build/",
    repoUrl: `${GH}/is117-portfolio-build`,
    checksUrl: `${GH}/is117-portfolio-build/blob/main/PLAN.md#user-stories-essential-features-and-checks`,
    checksLabel: "Planned checks (PLAN.md)",
    thirtySeconds: {
      who: "Engineering leads who skim portfolios on a phone and need to find real proof fast.",
      built:
        "A React site where one projects data file drives the index, the cards and these articles.",
      checked: "Five user-story checks (S1–S5) are written and Planned. The results will go in PLAN.md.",
    },
    contribution: {
      mine: [
        "Wrote the plan: reader, layout comparison, user stories and checks.",
        "Chose the dark layout, the Fira fonts, the teal accent and the profile panel.",
        "Decided to take contact through GitHub issues so no email or phone number is public.",
      ],
      team: null,
      ai: "Claude Code drafted the plan and the code from my decisions. Its role is listed in PLAN.md.",
    },
    sections: [
      {
        heading: "How I decided",
        decisions: [
          {
            label: "Reader",
            text: "I wrote for one simulated reader: Dana, an engineering lead screening internship candidates for an AI team. Dana skims on a phone between meetings and worries about one thing: “Is this just a group project where they watched?” That's why every article opens with “My contribution” and proof links.",
          },
          {
            label: "Layout",
            text: "I compared two layouts with the same content. A puts projects first. B starts with a map of the five FDE skills from my career research. B told a stronger story, but it added a step before a project, and a skill tile could look like a credential I don't have. I built A and kept B's idea as skill tags on each project.",
          },
          {
            label: "Archetype",
            text: "Sage + Creator. The Sage keeps the writing plain and specific, like my career site. The Creator shows the making: process, decisions and what I'd try next. The promise: a student who builds things for real users and shows his proof.",
          },
          {
            label: "Look",
            text: "Dark only, with Fira Sans and Fira Mono. The accent is the same teal as my career site so the two sites look related. The career site's violet only reaches 3.6:1 contrast on this background, so it's only used as a thin decorative line, never for text.",
          },
          {
            label: "Contact",
            text: "No email or phone number on the site or the public résumé. Visitors contact me through a GitHub issue or LinkedIn. The trade-off is that a visitor needs a GitHub account and the issue is public, so LinkedIn stays as a second route.",
          },
          {
            label: "Tools",
            text: "I chose Vite + React to practice the React idea from the course. Next.js was more than four or five pages need. VitePress, which my career site uses, would have been faster but gave less practice with components.",
          },
        ],
      },
      {
        heading: "The idea",
        body: [
          "React's big idea is that the view is a function of state. Here, a project's status (“live” or “in progress”) decides whether its card shows a demo link, so a dead link can't slip into one card.",
        ],
      },
      {
        heading: "What I'd try next",
        body: ["Run the S1–S5 checks with a classmate and fix whatever they get stuck on."],
      },
    ],
  },
];

export const findProject = (slug) => projects.find((p) => p.slug === slug);
