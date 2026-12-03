import Image from "next/image";
import { BentoCard } from "./bento-card";
import { SHOTS, type Shot } from "@/config/content";

type Zoom = { shot: Shot; x: number; y: number; w: number; h: number };

function Media({ a, b, zoom }: { a?: Shot; b?: Shot; zoom?: Zoom }) {
  const frame =
    "relative mt-5 overflow-hidden rounded-[16px] border border-[var(--line)] bg-raised shadow-[0_10px_30px_-18px_rgba(6,11,11,0.4)]";
  if (zoom) {
    const { shot, x, y, w, h } = zoom;
    return (
      <div className={frame} style={{ aspectRatio: `${w} / ${h}` }}>
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          unoptimized
          sizes="400px"
          className="absolute max-w-none"
          style={{ width: `${(shot.width / w) * 100}%`, left: `${(-x / w) * 100}%`, top: `${(-y / h) * 100}%` }}
        />
      </div>
    );
  }
  if (!a) return null;
  return (
    <div className={`${frame} aspect-[16/10]`}>
      <Image
        src={a.src}
        alt={a.alt}
        width={a.width}
        height={a.height}
        sizes="(min-width: 1024px) 560px, 100vw"
        className="absolute inset-0 h-full w-full object-cover object-top"
      />
      {b && (
        <Image
          src={b.src}
          alt=""
          aria-hidden="true"
          width={b.width}
          height={b.height}
          sizes="(min-width: 1024px) 560px, 100vw"
          className="swap-b absolute inset-0 h-full w-full object-cover object-top"
        />
      )}
    </div>
  );
}

function ResumeRead() {
  const rows: [string, boolean][] = [
    ["Name", true],
    ["Skills", true],
    ["Experience", true],
    ["Employers", true],
    ["Education", false],
  ];
  return (
    <div className="relative mt-5 rounded-[16px] border border-[var(--line)] bg-raised p-4">
      <ul className="space-y-2.5" aria-label="Fields the resume reader fills in">
        {rows.map(([label, sure]) => (
          <li key={label} className="flex items-center justify-between text-[0.9375rem]">
            <span className="font-medium">{label}</span>
            <span
              className={`rounded-full px-3 py-0.5 text-xs font-semibold ${
                sure ? "bg-blue-ink/10 text-blue-ink" : "border border-blue-ink/40 text-blue-ink"
              }`}
            >
              {sure ? "Read for you" : "Check this"}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-faint">Illustration of the idea: you review every field.</p>
    </div>
  );
}

function MaskedPitch() {
  return (
    <div className="relative mt-5 space-y-3 rounded-[16px] border border-[var(--line)] bg-raised p-4 text-[0.9375rem]">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-faint">You type</p>
        <p className="mt-1">&ldquo;Call me on 98765 43210 or write to asha@example.com&rdquo;</p>
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-ink">The client sees</p>
        <p className="mt-1">
          &ldquo;Call me on <mark className="rounded bg-blue-ink/10 px-1 text-blue-ink">[hidden]</mark> or write to{" "}
          <mark className="rounded bg-blue-ink/10 px-1 text-blue-ink">[hidden]</mark>&rdquo;
        </p>
      </div>
      <p className="text-xs text-faint">Illustration with made-up details.</p>
    </div>
  );
}

type Card = {
  key: string;
  title: string;
  text: string;
  span: string;
  media: React.ReactNode;
};

const CARDS: Card[] = [
  {
    key: "clients",
    title: "Clients and contacts",
    text: "Company details, contacts, notes, state(s) of operation and statutory registration numbers (PF, ESI, PT, TAN, GST), for every client in one list.",
    span: "lg:col-span-3 md:col-span-2",
    media: <Media a={SHOTS.clients} b={SHOTS.clientDetail} />,
  },
  {
    key: "requisitions",
    title: "Requisitions",
    text: "Role, openings, budget, deadline and JD. Raised by the client in the portal, or logged by you from a call or WhatsApp.",
    span: "lg:col-span-3 md:col-span-2",
    media: <Media a={SHOTS.requisitions} />,
  },
  {
    key: "pool",
    title: "Candidate pool and resume upload",
    text: "Upload a PDF or Word resume. Name, skills, experience and work history are read for you, you check them, and the original file is kept.",
    span: "lg:col-span-2",
    media: <ResumeRead />,
  },
  {
    key: "match",
    title: "Match percentage",
    text: "Every profile shows how closely it fits the requisition, with the reasons: location, experience, notice period, missing skills and budget.",
    span: "lg:col-span-2",
    media: <Media zoom={{ shot: SHOTS.requisition, x: 60, y: 793, w: 500, h: 104 }} />,
  },
  {
    key: "masked",
    title: "Share profiles safely",
    text: "Phone numbers and emails in your pitch turn into [hidden]. The PDF carries your letterhead and your name across every page. The original resume is never attached.",
    span: "lg:col-span-2",
    media: <MaskedPitch />,
  },
  {
    key: "pipeline",
    title: "Pipeline and client submissions, with consent",
    text: "Submitted, Shortlisted, Interview Scheduled, Offered, Joined, Rejected. Profiles reach the client only with consent on record, and you see who is waiting on whom.",
    span: "lg:col-span-3 md:col-span-2",
    media: <Media a={SHOTS.requisition} b={SHOTS.waiting} />,
  },
  {
    key: "portal",
    title: "Client portal view",
    text: "Your client sees only their own roles and the profiles you shared. They shortlist, reject or request an interview in one click. Switch it on per client.",
    span: "lg:col-span-3 md:col-span-2",
    media: <Media a={SHOTS.portal} b={SHOTS.portalHome} />,
  },
  {
    key: "performance",
    title: "Recruiter performance",
    text: "Each recruiter's open and overdue requisitions, and profiles submitted, shortlisted, interviewed, offered and joined.",
    span: "lg:col-span-2",
    media: <Media a={SHOTS.performance} />,
  },
  {
    key: "tasks",
    title: "Tasks",
    text: "Everything pending across clients, earliest first, with the overdue flagged and a one-click Mark done.",
    span: "lg:col-span-2",
    media: <Media a={SHOTS.tasks} />,
  },
  {
    key: "compliance",
    title: "Compliance registrations",
    text: "PF, ESI, PT, TDS and LWF due dates generated for each client from its registrations and state.",
    span: "lg:col-span-2",
    media: <Media zoom={{ shot: SHOTS.clients, x: 735, y: 470, w: 320, h: 290 }} />,
  },
  {
    key: "team",
    title: "People and team roles",
    text: "Add consultants, assign them to clients and set who can do what. Consultants see only the clients assigned to them.",
    span: "lg:col-span-2",
    media: <Media a={SHOTS.team} b={SHOTS.people} />,
  },
  {
    key: "reports",
    title: "Reports you do not have to build",
    text: "Open requisitions, profiles waiting on clients, overdue work and ageing, counted for you on the dashboard.",
    span: "lg:col-span-2",
    media: <Media a={SHOTS.dashboard} />,
  },
  {
    key: "invoices",
    title: "Placement to GST invoice",
    text: "When someone joins, the placement fee flows into a numbered GST invoice, in rupees.",
    span: "lg:col-span-2",
    media: <Media a={SHOTS.invoices} />,
  },
];

export function FeaturesBento() {
  return (
    <section id="features" className="section bg-frame" aria-labelledby="features-title">
      <div className="wrap">
        <p className="eyebrow" data-reveal>
          Everything in one place
        </p>
        <h2 id="features-title" className="h-section mt-4 max-w-3xl" data-reveal style={{ ["--i" as string]: 1 }}>
          What your consultancy <span className="accent accent-ink">runs on</span>, in one login.
        </h2>
        <p className="lede mt-5" data-reveal style={{ ["--i" as string]: 2 }}>
          Real screens from the product.<span className="hidden lg:inline"> Move your cursor over a card to look closer.</span>
        </p>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {CARDS.map((c, i) => (
            <div key={c.key} className={c.span} data-reveal style={{ ["--i" as string]: i % 3 }}>
              <BentoCard className="h-full">
                <h3 className="h-card">{c.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-ink-2">{c.text}</p>
                <div className="mt-auto">{c.media}</div>
              </BentoCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
