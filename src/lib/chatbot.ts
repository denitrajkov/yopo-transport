/**
 * Driver chatbot FAQ.
 *
 * To change what the bot says, edit the `answer` text below.
 * To add a new question, copy one block and give it a new `id`.
 * `keywords` are words a driver might type — if their message contains
 * one of them, the bot shows that answer.
 */

export type ChatFaq = {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
};

export const APPLY_URL = "/become-a-driver";

export const chatFaqs: ChatFaq[] = [
  {
    id: "pay",
    question: "How much do you pay?",
    answer:
      "Ask our recruiter about current owner operator rates, deductions and settlement schedules.",
    keywords: ["pay", "paid", "money", "salary", "cpm", "per mile", "percent", "%", "gross", "settlement", "rate", "earn", "weekly"],
  },
  {
    id: "requirements",
    question: "What are the requirements?",
    answer:
      "Owner operators need at least 2 years of driving experience. The application requires a copy of your CDL. Ask recruiting about license class and equipment requirements for your routes.",
    keywords: ["require", "requirement", "qualif", "cdl", "experience", "years", "year", "mvr", "record", "need to", "license", "newer", "how old"],
  },
  {
    id: "owner-operator",
    question: "Do you work with owner operators?",
    answer:
      "Yes. The driver application is for owner operators with at least 2 years of driving experience. It isn’t a company driver application.",
    keywords: ["owner", "operator", "o/o", "own truck", "lease", "my truck", "authority", "company driver", "company job"],
  },
  {
    id: "home-time",
    question: "What routes and schedules can I ask about?",
    answer:
      "Local, regional and over-the-road (OTR) opportunities depend on availability. Tell recruiting where you’re based and ask about schedules and home time for your preferred lanes.",
    keywords: ["home", "home time", "time off", "days off", "schedule", "weekend", "family", "route", "local", "regional", "otr"],
  },
  {
    id: "equipment",
    question: "What equipment do you run?",
    answer:
      "We run 53-foot dry vans. Ask recruiting about equipment requirements and trailer availability.",
    keywords: ["trailer", "equipment", "dry van", "van", "53", "rent", "reefer", "flatbed", "truck", "freightliner", "volvo"],
  },
  {
    id: "location",
    question: "Where are you based?",
    answer:
      "We're based in Markham, IL (Chicago area) — 15131 Kedzie Ave, Markham, IL 60428.",
    keywords: ["where", "location", "based", "chicago", "illinois", "address", "yard", "terminal", "markham"],
  },
  {
    id: "how-to-apply",
    question: "How do I apply?",
    answer:
      "Use the owner operator application to share your contact details, date of birth and driving experience. Upload a readable photo or PDF of your CDL through the form.",
    keywords: ["apply", "application", "sign up", "join", "start", "hire", "hiring", "job"],
  },
];

/**
 * True if `keyword` appears at the start of a word in `text`, so "lease"
 * doesn't match "please", "earn" doesn't match "learn" and "rate" doesn't
 * match "operator". Keywords still work as prefixes ("qualif" → "qualify").
 */
function containsKeyword(text: string, keyword: string) {
  if (!/^[a-z0-9]/.test(keyword)) return text.includes(keyword);
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^a-z0-9])${escaped}`).test(text);
}

/** Finds the best FAQ for a typed message, or null if nothing matches. */
export function matchFaq(message: string): ChatFaq | null {
  const text = message.toLowerCase();
  let best: ChatFaq | null = null;
  let bestScore = 0;

  for (const faq of chatFaqs) {
    let score = 0;
    for (const keyword of faq.keywords) {
      if (containsKeyword(text, keyword)) score += keyword.length;
    }
    if (score > bestScore) {
      bestScore = score;
      best = faq;
    }
  }

  return best;
}
