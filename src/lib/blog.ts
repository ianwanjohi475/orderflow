export type BlogCategory = "ops" | "ai" | "erp" | "product";

export const CATEGORIES: Record<
  BlogCategory,
  { label: string; chipBg: string; chipColor: string }
> = {
  ops: { label: "OPERATIONS", chipBg: "rgba(245,115,30,0.1)", chipColor: "#C4560A" },
  ai: { label: "AI & EXTRACTION", chipBg: "rgba(22,160,133,0.1)", chipColor: "#0E7D68" },
  erp: { label: "ERP", chipBg: "rgba(27,77,177,0.08)", chipColor: "#1B4DB1" },
  product: { label: "PRODUCT NEWS", chipBg: "rgba(18,40,75,0.08)", chipColor: "#12284B" },
};

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
}

export interface CostBar {
  label: string;
  amount: string;
  w: string;
  color: string;
}

export interface BlogPost {
  slug: string;
  category: BlogCategory;
  title: string;
  excerpt: string;
  author: string;
  authorRole: string;
  initials: string;
  avatarBg: string;
  date: string;
  readMinutes: number;
  imgHint: string;
  lede: string;
  sections: BlogSection[];
  /** Only the featured cost-analysis post renders the bar chart. */
  costBars?: CostBar[];
  featured?: boolean;
}

export const POSTS: BlogPost[] = [
  {
    slug: "true-cost-of-a-mistyped-po",
    category: "ops",
    title: "The true cost of a mistyped purchase order (it isn't the retyping)",
    excerpt:
      "A wrong SKU costs 11 minutes to type — and €340 on average once returns, re-shipping, and the credit memo land. We traced 1,200 order errors to find where the money actually goes.",
    author: "Elena Ruiz",
    authorRole: "Co-founder & CEO",
    initials: "ER",
    avatarBg: "#1B4DB1",
    date: "Jul 14, 2026",
    readMinutes: 8,
    imgHint: "Hero image — order desk with paper POs and a monitor",
    featured: true,
    lede: "We pulled 1,200 order-entry errors from three distributors' ERP histories — every credit memo, return, and correction traceable to a mistyped PO. The typing was never the expensive part.",
    sections: [
      {
        id: "s1",
        heading: "Eleven minutes, €340",
        paragraphs: [
          "The average manual PO takes about four minutes to enter. When a line goes in wrong — wrong SKU, wrong quantity, wrong unit — fixing it takes eleven more. But the correction time is a rounding error next to what follows: the wrong pallet gets picked, shipped, refused, returned, restocked, and credited. Across our sample, a single mistyped line averaged €340 in downstream cost.",
        ],
      },
      {
        id: "s2",
        heading: "Where the money actually goes",
        paragraphs: [
          "Break the €340 down and the shape is consistent across all three companies:",
        ],
      },
      {
        id: "s3",
        heading: "The error types that repeat",
        paragraphs: [
          "Nearly two-thirds of errors came from just two patterns: customer part numbers translated to the wrong internal SKU, and unit confusion (pieces vs. boxes vs. pallets). Both are exactly the kind of translation work humans do worst at 4:45pm on a Friday — and pattern-matching software does best.",
        ],
      },
      {
        id: "s4",
        heading: "What to do about it",
        paragraphs: [
          "You can't proofread your way out — the same studies that produced these numbers all had double-check policies. The fix is structural: stop translating orders by hand. Validate every line against the catalog and the customer's pricing before a human ever sees it, and reserve people for the orders that genuinely need judgment.",
          "That's the whole thesis behind OrderFlow — but even if you build it yourself, measure the €340, not the eleven minutes.",
        ],
      },
    ],
    costBars: [
      { label: "Return freight & handling", amount: "€ 128", w: "92%", color: "#1B4DB1" },
      { label: "Warehouse re-pick & restock", amount: "€ 86", w: "62%", color: "#16A085" },
      { label: "Credit memo processing", amount: "€ 54", w: "39%", color: "#F5731E" },
      { label: "Customer service time", amount: "€ 47", w: "34%", color: "#1B4DB1" },
      { label: "Correction & re-entry", amount: "€ 25", w: "18%", color: "#7A8AA3" },
    ],
  },
  {
    slug: "accuracy-needs-confidence-scores",
    category: "ai",
    title: 'Why "95% accuracy" means nothing without a confidence score',
    excerpt:
      "Accuracy averages hide the lines that matter. What to ask any document-AI vendor before you trust it with real orders.",
    author: "Tomás Almeida",
    authorRole: "Co-founder & CTO",
    initials: "TA",
    avatarBg: "#16A085",
    date: "Jul 8, 2026",
    readMinutes: 6,
    imgHint: "Photo — spreadsheet on a laptop",
    lede: "Every document-AI vendor quotes an accuracy number. Almost none of them tell you which 5% they got wrong — and that's the only number an order desk actually needs.",
    sections: [
      {
        id: "s1",
        heading: "Averages hide the damage",
        paragraphs: [
          "95% line accuracy sounds excellent until you process 2,000 lines a week — that's 100 wrong lines, silently mixed in with the right ones. If the system can't tell you which lines it's unsure about, a human has to re-check all 2,000. The automation saved nothing.",
        ],
      },
      {
        id: "s2",
        heading: "Confidence turns errors into a queue",
        paragraphs: [
          "A calibrated per-field confidence score changes the economics completely. The 95% of lines the model is sure about post automatically; the 5% it flags become a short review queue with the original document alongside. Now a person checks 100 lines instead of 2,000 — and the model's mistakes almost always live inside the flagged set.",
        ],
      },
      {
        id: "s3",
        heading: "What to ask a vendor",
        paragraphs: [
          "Ask three questions: Does every extracted field carry a confidence score? Is that score calibrated — does 90% confidence actually mean right 90% of the time? And can you set the auto-post threshold yourself? A vendor that can't answer all three is selling you an average, not a system you can trust with orders.",
        ],
      },
    ],
  },
  {
    slug: "staffing-the-7am-order-rush",
    category: "ops",
    title: "The 7am order rush: staffing an order desk without burning people out",
    excerpt:
      "Order volume isn’t flat, but headcount is. How distributors handle the Monday-morning PO pile without weekend shifts.",
    author: "Elena Ruiz",
    authorRole: "Co-founder & CEO",
    initials: "ER",
    avatarBg: "#1B4DB1",
    date: "Jun 30, 2026",
    readMinutes: 7,
    imgHint: "Photo — warehouse aisle",
    lede: "Half a week's purchase orders arrive between Sunday evening and Monday 9am. Staffing for the peak means idle afternoons; staffing for the average means a permanent Monday backlog.",
    sections: [
      {
        id: "s1",
        heading: "The Monday pile is structural",
        paragraphs: [
          "Customers batch their ordering the same way you batch your purchasing — end of week, end of month, before holidays. No amount of pleading changes when POs arrive. The desks we studied received 3–4x their average hourly volume between 7am and 10am on Mondays.",
        ],
      },
      {
        id: "s2",
        heading: "Overtime is the expensive answer",
        paragraphs: [
          "The traditional fixes all cost morale or money: weekend shifts to pre-clear the inbox, temp staff who don't know the catalog, or simply letting Monday orders slip to Tuesday — which pushes delivery promises and triggers where-is-my-order calls all week.",
        ],
      },
      {
        id: "s3",
        heading: "Automation absorbs the peak",
        paragraphs: [
          "Extraction software doesn't care that 400 POs arrived in one hour. When the clean 95% post themselves, the Monday pile shrinks to a 20-minute exception review — the same shape as a Wednesday. The desks that automated didn't cut headcount; they stopped dreading Mondays and put the hours into customers instead.",
        ],
      },
    ],
  },
  {
    slug: "draft-orders-vs-direct-posting",
    category: "erp",
    title: "Draft orders vs. direct posting: where automation should stop in SAP",
    excerpt:
      "Posting straight to a confirmed sales order feels efficient — until it isn’t. Where we draw the line, and why.",
    author: "Priya Nair",
    authorRole: "Head of Connectors",
    initials: "PN",
    avatarBg: "#F5731E",
    date: "Jun 22, 2026",
    readMinutes: 6,
    imgHint: "Photo — SAP screen close-up",
    lede: "The most common question in every connector call: can you post directly to a confirmed sales order? Yes. Should you? Almost never on day one.",
    sections: [
      {
        id: "s1",
        heading: "Drafts are a safety boundary",
        paragraphs: [
          "A draft sales order in SAP triggers nothing: no ATP check commits stock, no output determination sends confirmations, no delivery is scheduled. It's a staging area your team already knows how to review, edit, and release. Automation that stops at drafts can be wrong occasionally without ever shipping a wrong pallet.",
        ],
      },
      {
        id: "s2",
        heading: "When direct posting earns its place",
        paragraphs: [
          "After a few weeks you have real numbers: auto-post rate, correction rate per customer, which validation rules actually fire. When a customer segment runs clean for a month, promote it to direct posting — customer by customer, not all at once. The data decides, not the demo.",
        ],
      },
      {
        id: "s3",
        heading: "The hybrid most desks land on",
        paragraphs: [
          "Mature OrderFlow desks typically run 70–80% direct-confirmed, with drafts reserved for new customers, unusual quantities, and flagged lines. That split keeps the speed win while preserving the one thing an ERP must never lose: trust in what's inside it.",
        ],
      },
    ],
  },
  {
    slug: "whatsapp-handwritten-orders-ocr",
    category: "ai",
    title: "Reading handwritten orders from WhatsApp photos: what actually works",
    excerpt:
      "Field customers won’t stop sending photos of paper lists. The OCR pipeline that gets them into Odoo anyway.",
    author: "Tomás Almeida",
    authorRole: "Co-founder & CTO",
    initials: "TA",
    avatarBg: "#16A085",
    date: "Jun 15, 2026",
    readMinutes: 7,
    imgHint: "Photo — phone with WhatsApp order",
    lede: "A tradesperson in a van photographs a handwritten list and sends it to your WhatsApp number. Eleven items, three abbreviations, one coffee stain. Here's how that becomes a priced ERP draft.",
    sections: [
      {
        id: "s1",
        heading: "OCR is the easy half",
        paragraphs: [
          "Modern vision models read most handwriting better than most humans — rotation, shadows, and coffee stains included. The hard part isn't reading 'Kugelhahn 2\"' off the paper; it's knowing that this customer means VLV-2200 when they write it.",
        ],
      },
      {
        id: "s2",
        heading: "The alias memory does the real work",
        paragraphs: [
          "Every correction an order desk makes becomes a per-customer alias rule. After a dozen orders, the system knows each field customer's private shorthand — 'the usual clips', '12er Schlauch', 'small gaskets' — and matches it with higher confidence than a new employee would. Handwriting recognition gets the text; alias memory gets the order.",
        ],
      },
      {
        id: "s3",
        heading: "Design for the retry, not the miss",
        paragraphs: [
          "Some photos are genuinely unreadable. The pipeline that works treats those as first-class: an automatic WhatsApp reply asks for a clearer photo of the flagged lines only, and the order waits in the exception queue instead of a personal inbox. Customers get an answer in seconds either way — which is more than a busy order desk could ever promise.",
        ],
      },
    ],
  },
  {
    slug: "june-release-duplicate-detection-sage-x3",
    category: "product",
    title: "June release: duplicate detection across channels, Sage X3 connector",
    excerpt:
      "The same PO arriving twice by email and WhatsApp is now caught automatically — plus per-site stock checks for X3.",
    author: "Priya Nair",
    authorRole: "Head of Connectors",
    initials: "PN",
    avatarBg: "#F5731E",
    date: "Jun 5, 2026",
    readMinutes: 4,
    imgHint: "Photo — team at whiteboard",
    lede: "Two features ship this month, both born from support tickets: cross-channel duplicate detection and the Sage X3 connector leaving beta.",
    sections: [
      {
        id: "s1",
        heading: "Duplicates across channels",
        paragraphs: [
          "Customers double-send more than anyone admits: a PO by email, then the same one photographed over WhatsApp 'to be sure'. OrderFlow now fingerprints orders on customer, line items, and references — not just the document — so the second arrival is flagged against 90 days of history, whatever channel it came through.",
        ],
      },
      {
        id: "s2",
        heading: "Sage X3 goes live",
        paragraphs: [
          "The X3 connector now posts draft orders with per-site stock validation and customer alias matching, and has cleared 30 days of production traffic at three pilot sites. Existing Sage 100 customers can enable it from the Integrations screen.",
        ],
      },
      {
        id: "s3",
        heading: "Smaller improvements",
        paragraphs: [
          "Also in this release: faster catalog sync for large item masters, Polish and Czech document support, and an exception queue filter for order value — so the €40,000 PO never waits behind the €40 one.",
        ],
      },
    ],
  },
  {
    slug: "what-manual-order-entry-really-costs",
    category: "ops",
    title: "How to calculate what manual order entry really costs you",
    excerpt:
      "A worksheet: minutes per order, error rates, and the downstream costs most ops managers never put in the spreadsheet.",
    author: "Elena Ruiz",
    authorRole: "Co-founder & CEO",
    initials: "ER",
    avatarBg: "#1B4DB1",
    date: "May 28, 2026",
    readMinutes: 5,
    imgHint: "Photo — calculator and invoices",
    lede: "Most order desks can quote their headcount cost instantly and their error cost never. This worksheet builds the real number in four lines.",
    sections: [
      {
        id: "s1",
        heading: "Line one: the typing",
        paragraphs: [
          "Orders per month × minutes per order × loaded hourly rate ÷ 60. For a desk doing 1,500 orders at 4 minutes and €28/hour, that's €2,800 a month — the number everyone already knows, and the smallest of the four.",
        ],
      },
      {
        id: "s2",
        heading: "Lines two and three: errors and their tail",
        paragraphs: [
          "Take your credit memo count for a quarter and trace ten of them: what fraction started as an entry error? Apply that fraction to all memos, multiply by your average downstream cost per error (returns, re-picks, service time — €340 in our published sample), and divide by three for a monthly figure. This line is usually 2–3× line one.",
        ],
      },
      {
        id: "s3",
        heading: "Line four: the orders you never got",
        paragraphs: [
          "The hardest line: POs that arrived during the backlog and were chased, trimmed, or quietly placed with a faster supplier. Even a conservative 0.5% of revenue makes this the biggest number on the sheet. Add the four lines and you have the real cost — the one to compare against any automation quote, ours included.",
        ],
      },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return POSTS.find((p) => p.slug === slug);
}

export function relatedPosts(slug: string): BlogPost[] {
  return POSTS.filter((p) => p.slug !== slug).slice(0, 3);
}
