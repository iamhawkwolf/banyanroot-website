/**
 * Page copy and facts. Every product claim here comes from docs/kit/ (features-and-workflows.md,
 * pricing.md section 8, demo-script.md) or from what the product screens show.
 * Rules: no invented proof, not "AI", no head-office roll-up, no mobile app, no spreadsheet import.
 */

export type Shot = { src: string; alt: string; width: number; height: number };
const shot = (file: string, alt: string): Shot => ({ src: `/shots/${file}.webp`, alt, width: 1800, height: 1179 });

export const SHOTS = {
  dashboard: shot(
    "a01-dashboard",
    "The Banyanroot dashboard: hiring across four client companies, with each open requisition and how many candidates sit at Submitted, Shortlisted, Interview, Offered and Joined.",
  ),
  clients: shot(
    "a02-clients",
    "The client companies list with each client's state and statutory registrations: PF, ESI, PT and TDS.",
  ),
  clientDetail: shot(
    "a16-client-detail",
    "A client company page with its placement fee, the consultants assigned to it, client portal access and upcoming compliance tasks.",
  ),
  tasks: shot(
    "a03-tasks",
    "The task list showing everything pending, earliest first, with PF and TDS due dates and overdue items flagged.",
  ),
  requisitions: shot(
    "a05-requisitions",
    "The requisitions list across all clients, with status, recruiter, profiles awaiting the client, deadline and age.",
  ),
  requisition: shot(
    "a17-requisition-detail",
    "A requisition page: where the candidates are, each profile with a match percentage and the reasons, and the requirement.",
  ),
  waiting: shot(
    "a06-waiting",
    "The Waiting on client list, showing which client has sat on profiles the longest and how many chasers were sent.",
  ),
  performance: shot(
    "a07-performance",
    "The recruiter performance table: open and overdue requisitions, profiles submitted, shortlisted, interviewed, offered and joined, and days to first profile.",
  ),
  team: shot(
    "a14-team",
    "The Team page: invite someone, see who can do what for each role, and the staff list.",
  ),
  people: shot(
    "a13-people",
    "The People page listing employees across client companies with department, location and status.",
  ),
  invoices: shot(
    "a10-invoices",
    "The invoices list in rupees with outstanding, overdue and collected totals and numbered GST invoices.",
  ),
  portal: shot(
    "c02-portal-requisition",
    "The client portal: a client sees only their own role, with each candidate's experience, expected pay, notice and stage, and Shortlist and Reject buttons.",
  ),
  portalHome: shot(
    "c01-client-home",
    "The client portal home: the client's open roles, and a form to raise a requisition.",
  ),
  settings: shot(
    "a15-settings",
    "Plan, team and feature switches, with the plan limits and what each plan includes.",
  ),
} as const;

/* ---------- Problem strip ---------- */
export const PAINS = [
  { title: "Resumes in WhatsApp and email", text: "Every profile sits in a chat or an inbox. A month later nobody can find it." },
  { title: "Every client in a different Excel", text: "One sheet per client, each tracked its own way, none of them up to date." },
  { title: "Compliance dates in someone's head", text: "PF, ESI and TDS dates are remembered, not tracked, until one is missed." },
] as const;

/* ---------- Pinned "banyan grows" steps ---------- */
export const STEPS = [
  {
    key: "clients",
    part: "Crown: your clients",
    title: "Every client, one dashboard",
    text: "One login shows each client's open requisitions and how many candidates sit at Submitted, Shortlisted, Interview, Offered and Joined. See who has been waiting on a client for days.",
    shot: SHOTS.dashboard,
  },
  {
    key: "requisitions",
    part: "Crown: your clients",
    title: "Requisitions across all clients",
    text: "Role, openings, budget, deadline and JD for every client in one list. Open one for the stage bar, the activity trail, interviews and offers.",
    shot: SHOTS.requisitions,
  },
  {
    key: "candidates",
    part: "Roots: the shared base",
    title: "One candidate pool, with a match percentage",
    text: "Upload a resume and the reader fills in name, skills, experience and employers. You check every field. Each profile shows how closely it fits the requisition, and why.",
    shot: SHOTS.requisition,
  },
  {
    key: "share",
    part: "Roots: the shared base",
    title: "Shared with the client, with consent",
    text: "Profiles reach a client only with the candidate's consent on record. The client sees masked sheets, never the phone number or email, and shortlists, rejects or asks for an interview in one click.",
    shot: SHOTS.portal,
  },
  {
    key: "compliance",
    part: "Roots: the shared base",
    title: "Compliance and billing on the same base",
    text: "PF, ESI, PT, TDS and LWF due dates are generated for each client, so nothing lives in someone's head. When a candidate joins, the placement fee becomes a GST invoice.",
    shot: SHOTS.tasks,
  },
] as const;

/* ---------- Built for India ---------- */
export const INDIA_POINTS = [
  { title: "Rupees, the Indian way", text: "CTC, expected CTC and budgets in ₹, grouped like ₹6,40,000." },
  { title: "GST", text: "GSTIN on every client profile. Placement fees become numbered GST invoices." },
  { title: "PF, ESI, PT, TDS, LWF", text: "A due-date calendar for each client, from its registrations and state." },
  { title: "Notice periods and CTC", text: "On every profile and requisition, and used in the match percentage." },
  { title: "Indian phone formats", text: "+91 numbers and 10-digit mobiles, captured the way people write them." },
] as const;

export const PRIVACY_POINTS = [
  { title: "Your data is yours alone", text: "Each consultancy's data is isolated from every other consultancy's." },
  { title: "Consent before sharing", text: "A resume goes to a client only with a recorded consent." },
  { title: "Contacts stay with you", text: "A candidate's phone and email are captured for you only. They never reach the client." },
] as const;

/* ---------- Who it is for ---------- */
export const AUDIENCES = [
  {
    name: "The solo recruiter",
    text: "Just you, a handful of clients. Keep every client's roles, resumes and due dates in one place instead of five sheets and a phone full of chats.",
    note: null as string | null,
  },
  {
    name: "The growing consultancy",
    text: "A team, more clients every quarter. Assign consultants to clients, give each client a portal that shows only what you share, and see who is waiting on whom.",
    note: "Built for this first.",
  },
  {
    name: "The multi-branch firm",
    text: "Several branches, one brand. Each branch runs as a separate account today. A head-office view that rolls up all branches is planned and is not built yet. We will not promise a date.",
    note: null,
  },
] as const;

/* ---------- FAQ ---------- */
export const FAQ = [
  {
    q: "Is my data safe?",
    a: "Each consultancy's data is isolated from every other consultancy's. A candidate's phone and email are captured for you only and never reach your client, and a resume is shared with a client only with a recorded consent. For where your data is hosted and what security checks we hold, ask us and we will answer in writing.",
    flag: "Hosting location and security certifications are not stated on purpose. Owner to supply.",
  },
  {
    q: "Can my clients log in?",
    a: "Yes. Each client can have a portal login that shows only their own company: their requisitions and the profiles you shared. They can shortlist, reject or request an interview. You switch the portal on per client.",
  },
  {
    q: "Do you read resumes with AI?",
    a: "No. The resume reader follows fixed rules. It fills in name, skills, experience and employers, and marks a field “check this” when it is not sure. You review every field before anything is saved, and the original file is kept.",
  },
  {
    q: "Can I import my existing candidates?",
    a: "You can upload resumes in bulk through the Candidates tab. There is no spreadsheet import yet, and we would rather say so than promise it. Ask us about your file and we will tell you honestly what is possible today.",
    flag: "The product currently shows an “Import from a file” button. Owner to confirm.",
  },
  {
    q: "What does setup cost?",
    a: "That depends on how much help you want. You can set up on your own, or ask us to enter your first clients and train your team. Ask us for a quote with your plan.",
    flag: "Guided setup price is proposed, not approved. Owner to confirm.",
  },
  {
    q: "Can I leave and take my data?",
    a: "Ask us. We would rather give you a straight written answer for your account than a line on a web page.",
    flag: "Data export is not backed by the feature list. Owner to confirm what is true.",
  },
] as const;

/* ---------- Plans (docs/kit/pricing.md) ---------- */
export type Plan = {
  name: string;
  forWhom: string;
  clients: string;
  team: string;
  monthly?: string; // shown only when SHOW_PRICES
  highlight?: boolean;
};
export const PLANS: Plan[] = [
  { name: "Starter", forWhom: "A new consultancy, one person", clients: "Up to 5 clients", team: "1 consultant", monthly: "₹999" },
  { name: "Growth", forWhom: "An established consultancy with a small team", clients: "Up to 25 clients", team: "Up to 3 team members", monthly: "₹2,499", highlight: true },
  { name: "Pro", forWhom: "A larger firm with a full team", clients: "Unlimited clients", team: "A full team", monthly: "₹4,999" },
  { name: "Enterprise", forWhom: "Several branches, 25 or more users", clients: "Unlimited clients", team: "Priced for your size", monthly: undefined },
];

/** "Proposed" terms from docs/kit/pricing.md: hidden until the owner approves them. */
export const PROPOSED_TERMS = [
  "Pay for 10 months, get 12, on annual plans.",
  "The first 2 months of Starter are free for a consultancy with no clients yet.",
  "Extra team members on Growth and Pro: ₹399 a month each.",
  "Optional guided setup: ₹4,999 on Growth, ₹14,999 on Pro.",
] as const;

/* ---------- Demo band: product facts, not customer statistics ---------- */
export const PRODUCT_FACTS = [
  { value: 3, label: "views of the product", detail: "Admin, Consultant and Client" },
  { value: 6, label: "stages from Submitted to Joined", detail: "or Rejected, tracked on every profile" },
  { value: 5, label: "statutory due-date calendars", detail: "PF, ESI, PT, TDS and LWF" },
] as const;

export const DEMO_SEQUENCE = [
  { label: "Dashboard", shot: SHOTS.dashboard },
  { label: "Requisition", shot: SHOTS.requisition },
  { label: "Client portal", shot: SHOTS.portal },
  { label: "Compliance tasks", shot: SHOTS.tasks },
] as const;
