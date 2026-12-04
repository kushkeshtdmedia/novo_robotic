import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import type { ReactNode } from "react";

/**
 * Blog: Robotic Bikini Line Cholecystectomy in Ghaziabad
 * Route: /blog/robotic-bikini-line-cholecystectomy-ghaziabad
 * Styled with the Precision Care design tokens.
 */

const SITE = "https://www.novorobotic.com";
const SLUG = "/blog/robotic-bikini-line-cholecystectomy-ghaziabad";
const URL = `${SITE}${SLUG}`;
const TITLE = "Robotic Bikini Line Cholecystectomy in Ghaziabad | Novo";
const HEADLINE =
  "Robotic Bikini Line Cholecystectomy in Ghaziabad: Gallbladder Surgery With Scars You Won't See";
const DESCRIPTION =
  "Gallbladder stones? Robotic bikini line cholecystectomy in Ghaziabad removes the gallbladder through tiny cuts hidden below the waistline. Faster recovery.";
const PUBLISHED = "2026-12-04";

const sections = [
  { id: "what-is-cholecystectomy", label: "What is a cholecystectomy?" },
  { id: "bikini-line-approach", label: "The bikini line approach" },
  { id: "why-robot", label: "Why use a robot?" },
  { id: "benefits", label: "Benefits for patients" },
  { id: "candidates", label: "Who is a good candidate?" },
  { id: "what-to-expect", label: "What to expect" },
  { id: "myths", label: "Common myths" },
  { id: "faq", label: "FAQs" },
];

const stoneSymptoms = [
  "Sharp pain in the upper right side of the tummy, often after oily or heavy meals",
  "Bloating, gas and indigestion that keep coming back",
  "Nausea or vomiting",
  "In serious cases, infection, jaundice (yellow eyes or skin) or pancreatitis",
];

const robotFeatures = [
  {
    title: "Magnified 3D HD view",
    text: "Gives a magnified, 3D high-definition view inside the body, so the surgeon sees bile ducts and blood vessels clearly.",
  },
  {
    title: "Wristed instruments",
    text: "Instruments bend and turn more freely than a human wrist. This helps the surgeon reach the gallbladder comfortably from the low bikini-line cuts.",
  },
  {
    title: "Tremor filtering",
    text: "Filters out tiny hand tremors, so every movement is steady and precise.",
  },
];

const benefits = [
  {
    title: "Scars that stay out of sight",
    text: "The cuts are below the waistline, so the marks are hidden under clothing, including saris, crop tops and swimwear.",
  },
  {
    title: "Less pain after surgery",
    text: "Small cuts and gentle handling of tissue usually mean less discomfort.",
  },
  { title: "Short hospital stay", text: "Most patients go home within a day." },
  {
    title: "Quicker return to daily life",
    text: "Many people are back to light routine work within about a week.",
  },
  {
    title: "Lower blood loss and infection risk",
    text: "Lower blood loss and a lower chance of wound infection than traditional open surgery.",
  },
];

const candidates = [
  "People with symptomatic gallbladder stones or gallbladder polyps",
  "Young adults, brides- and grooms-to-be, and anyone who cares about how their tummy looks after surgery",
  "Patients who want minimally invasive surgery with a quicker recovery",
];

const homeCare = [
  "Expect mild soreness around the cuts for a few days",
  "Walk regularly, and avoid lifting heavy weights for a few weeks",
  "Eat light, low-fat meals at first, then slowly return to your normal diet",
  "Come back for your follow-up visit so the doctor can check how the wounds are healing",
];

const steps = [
  {
    when: "Before surgery",
    text: "Your consultation includes an ultrasound and routine blood tests, plus a check-up to make sure you're fit for anaesthesia. You'll get simple instructions on fasting and on which medicines to pause.",
  },
  {
    when: "On the day",
    text: "The surgery is done under general anaesthesia, so you'll be asleep and won't feel anything. It usually takes about an hour, though this varies from patient to patient.",
  },
  {
    when: "After surgery",
    text: "You'll be up and walking within a few hours. You can usually start sips of water and then light food the same day. Most patients go home the next day.",
  },
];

const myths = [
  {
    myth: "Without a gallbladder, I can't digest food.",
    fact: "Not true. The liver keeps producing bile. Most people return to a normal diet within a few weeks.",
  },
  {
    myth: "Robotic surgery is done by a machine.",
    fact: "No. The surgeon controls every movement. The robot is a very precise tool in expert hands.",
  },
  {
    myth: "Hidden-scar surgery is just cosmetic and less safe.",
    fact: "The operation inside your body is the same proven gallbladder removal. Only the entry points move, and robotic precision makes that possible without compromising safety.",
  },
];

const faqs = [
  {
    q: "Is robotic bikini line cholecystectomy completely scarless?",
    a: "Not completely. There are still small cuts, but they're placed in the belly button and low on the tummy, so they're hidden by underwear or swimwear and fade over time.",
  },
  {
    q: "How long will I stay in the hospital?",
    a: "Most patients go home within a day of surgery.",
  },
  {
    q: "When can I go back to work?",
    a: "Many people get back to desk work in about a week. Heavy physical work may need a few more weeks. Your doctor will guide you.",
  },
  {
    q: "Is robotic gallbladder surgery painful?",
    a: "You'll be asleep during the surgery. Afterwards, discomfort is usually mild and controlled with simple painkillers.",
  },
  {
    q: "Can I eat normally after gallbladder removal?",
    a: "Yes. Start with light, low-fat meals for the first couple of weeks, then return to your normal diet gradually.",
  },
  {
    q: "Is it costlier than laparoscopic surgery?",
    a: "Robotic surgery usually costs somewhat more than standard laparoscopy. Many health insurance plans cover it, and our team can help you understand the costs and the insurance process.",
  },
  {
    q: "Can every patient have the bikini line approach?",
    a: "No. It depends on your gallbladder's condition, any past surgeries and your body type. Dr. Vikrant Sharma will advise you after examining you.",
  },
];

/* ---------- Structured data ---------- */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalWebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: HEADLINE,
      description: DESCRIPTION,
      inLanguage: "en-IN",
      about: { "@id": `${URL}#procedure` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
    },
    {
      "@type": "MedicalProcedure",
      "@id": `${URL}#procedure`,
      name: "Robotic Bikini Line Cholecystectomy",
      alternateName: [
        "Bikini line gallbladder removal",
        "Robotic hidden-scar cholecystectomy",
        "Robotic gallbladder surgery",
      ],
      procedureType: "https://schema.org/SurgicalProcedure",
      bodyLocation: "Gallbladder",
      howPerformed:
        "Under general anaesthesia, the gallbladder is removed with a robotic surgical system through one small cut inside the belly button and a few small cuts low on the abdomen along the bikini/underwear line.",
      preparation:
        "Ultrasound, routine blood tests and an anaesthesia fitness check; fasting and pausing certain medicines as advised.",
      followup:
        "Walking within hours, light food the same day, discharge usually the next day and a follow-up visit to check wound healing.",
      indication: [
        { "@type": "MedicalIndication", name: "Symptomatic gallbladder stones" },
        { "@type": "MedicalIndication", name: "Gallbladder polyps" },
      ],
    },
    {
      "@type": "BlogPosting",
      "@id": `${URL}#article`,
      headline: HEADLINE,
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      inLanguage: "en-IN",
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      author: { "@type": "Organization", name: "Novo Robotic Surgery Centre", url: SITE },
      publisher: {
        "@type": "MedicalOrganization",
        name: "Novo Robotic Surgery Centre",
        url: SITE,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Kaushambi, Ghaziabad",
          addressRegion: "Uttar Pradesh",
          addressCountry: "IN",
        },
      },
      keywords:
        "robotic bikini line cholecystectomy Ghaziabad, bikini line gallbladder surgery, scarless gallbladder surgery Ghaziabad, robotic gallbladder removal Delhi NCR, hidden scar cholecystectomy, gallbladder stone surgery Kaushambi, Dr. Vikrant Sharma",
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
        { "@type": "ListItem", position: 3, name: "Robotic Bikini Line Cholecystectomy", item: URL },
      ],
    },
  ],
};

/* ---------- Small UI helpers ---------- */
const Eyebrow = ({ children }: { children: ReactNode }) => (
  <p className="font-['IBM_Plex_Sans'] text-xs font-bold uppercase tracking-[0.1em] text-[#0d7481]">
    {children}
  </p>
);

const H2 = ({ id, eyebrow, children }: { id: string; eyebrow: string; children: ReactNode }) => (
  <div className="mb-6">
    <Eyebrow>{eyebrow}</Eyebrow>
    <h2 id={id} className="mt-2 scroll-mt-28 text-2xl font-bold leading-snug text-[#1a1c1e] md:text-[32px]">
      {children}
    </h2>
  </div>
);

const Check = ({ className = "text-[#0d7481]" }: { className?: string }) => (
  <svg className={`mt-1 h-5 w-5 flex-none ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
    <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Arrow = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
    <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const card = "rounded-[1.5rem] bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.04)] md:p-8";
const body = "text-base leading-relaxed text-[#3e484a] md:text-lg";

/* Simple diagram: where the cuts go, standard vs bikini line */
const PortDiagram = ({ variant }: { variant: "standard" | "bikini" }) => {
  const ports =
    variant === "standard"
      ? [
          { cx: 100, cy: 150 },
          { cx: 100, cy: 82 },
          { cx: 140, cy: 95 },
          { cx: 150, cy: 125 },
        ]
      : [
          { cx: 100, cy: 150 },
          { cx: 70, cy: 222 },
          { cx: 130, cy: 222 },
        ];
  const isBikini = variant === "bikini";
  return (
    <svg viewBox="0 0 200 270" className="mx-auto h-56 w-auto" role="img" aria-label={isBikini ? "Bikini line approach: cut in the belly button and low on the tummy" : "Standard keyhole approach: cuts across the upper and middle tummy"}>
      <path d="M40 20 Q30 140 45 240 L155 240 Q170 140 160 20 Z" fill="#f3f3f6" stroke="#bec8cb" strokeWidth="2" />
      {isBikini && (
        <path d="M45 205 Q100 240 155 205 L155 240 L45 240 Z" fill="#9deffe" opacity="0.45" />
      )}
      <path d="M45 205 Q100 240 155 205" fill="none" stroke="#6e797b" strokeWidth="1.5" strokeDasharray="4 4" />
      <ellipse cx="128" cy="92" rx="18" ry="11" fill="#ffe089" stroke="#ebc241" strokeWidth="1.5" />
      <text x="128" y="72" textAnchor="middle" fontSize="9" fill="#574500" fontFamily="IBM Plex Sans">gallbladder</text>
      {ports.map((p) => (
        <g key={`${p.cx}-${p.cy}`}>
          <circle cx={p.cx} cy={p.cy} r="7" fill={isBikini ? "#005a65" : "#ba1a1a"} />
          <circle cx={p.cx} cy={p.cy} r="11" fill="none" stroke={isBikini ? "#005a65" : "#ba1a1a"} strokeOpacity="0.3" strokeWidth="2" />
        </g>
      ))}
      <text x="100" y="262" textAnchor="middle" fontSize="9" fill="#3e484a" fontFamily="IBM Plex Sans">underwear line</text>
    </svg>
  );
};

export default function RoboticBikiniLineCholecystectomyGhaziabad() {
  return (
    <main className="bg-[#f9f9fc] font-['Manrope'] text-[#1a1c1e]">
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta
          name="keywords"
          content="robotic bikini line cholecystectomy Ghaziabad, bikini line gallbladder surgery, scarless gallbladder surgery, robotic gallbladder removal Delhi NCR, gallbladder stone surgery Kaushambi"
        />
        <link rel="canonical" href={URL} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Novo Robotic Surgery Centre" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:title" content={HEADLINE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={URL} />
        <meta property="article:published_time" content={PUBLISHED} />
        <meta property="article:section" content="Gallbladder" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={HEADLINE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#005a65] via-[#0d7481] to-[#005a65] text-white">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#81d3e1]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-[#fdd350]/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1280px] px-5 py-16 md:px-6 md:py-24">
          <nav aria-label="Breadcrumb" className="mb-8 font-['IBM_Plex_Sans'] text-xs font-bold uppercase tracking-[0.1em] text-[#b9f4ff]">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-white/70" aria-current="page">Bikini Line Cholecystectomy</li>
            </ol>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-[#fdd350] px-4 py-1 font-['IBM_Plex_Sans'] text-xs font-bold uppercase tracking-[0.1em] text-[#241a00]">
                Patient Guide · Gallbladder
              </span>
              <h1 className="mt-6 text-[40px] font-extrabold leading-[1.1] tracking-[-0.02em] md:text-[56px]">
                Robotic Bikini Line Cholecystectomy in Ghaziabad:{" "}
                <em className="text-[#9deffe]">Gallbladder Surgery With Scars You Won't See</em>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#e5eced]">
                If you've been told you have gallbladder stones, you probably have two questions. The
                first is <em>"Do I really need surgery?"</em> The second, which many patients don't say
                out loud, is <em>"Will it leave marks on my stomach?"</em>
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#fdd350] px-6 py-3 font-bold text-[#241a00] transition hover:bg-[#ebc241]"
                >
                  Book a Consultation <Arrow />
                </Link>
                <Link
                  to="/services/gallbladder-surgery"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
                >
                  Gallbladder Surgery at Novo
                </Link>
              </div>
            </div>

            {/* Stat badges */}
            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              {[
                { k: "Hidden", v: "cuts sit below the waistline, under underwear or swimwear" },
                { k: "~1 hour", v: "typical time in surgery" },
                { k: "~1 day", v: "usual hospital stay" },
                { k: "~1 week", v: "to get back to light routine work" },
              ].map((s, i) => (
                <div
                  key={s.k}
                  className={`rounded-[1.5rem] border border-white/20 bg-white/10 p-5 backdrop-blur-[20px] ${i % 2 ? "translate-y-6" : ""}`}
                >
                  <p className="font-['IBM_Plex_Sans'] text-2xl font-bold text-[#fdd350] md:text-3xl">{s.k}</p>
                  <p className="mt-2 text-sm leading-snug text-[#e5eced]">{s.v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- BODY ---------- */}
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-16 md:px-6 md:py-24 lg:grid-cols-12">
        {/* TOC */}
        <aside className="lg:col-span-3">
          <div className="sticky top-28 rounded-[1.5rem] bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.04)]">
            <Eyebrow>On this page</Eyebrow>
            <ul className="mt-4 space-y-2 text-sm">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="block rounded-md px-2 py-1 text-[#3e484a] transition hover:bg-[#f3f3f6] hover:text-[#005a65]">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <article className="space-y-16 lg:col-span-9">
          {/* Intro */}
          <section className={`${body} space-y-4`}>
            <p>
              At <Link to="/" className="font-semibold text-[#005a65] underline underline-offset-4">Novo Robotic Surgery Centre</Link> in
              Kaushambi, Ghaziabad, we offer <strong>robotic bikini line cholecystectomy</strong>. The
              gallbladder is removed through a few small cuts placed low on the tummy, below the
              waistline. Once the cuts heal, the marks sit where your underwear or swimwear covers them.
            </p>
            <p>
              This guide explains the procedure in simple words: what it is, who it suits, and what
              recovery looks like.
            </p>
          </section>

          {/* What is cholecystectomy */}
          <section>
            <H2 id="what-is-cholecystectomy" eyebrow="The basics">First, What Is a Cholecystectomy?</H2>
            <p className={`${body} mb-6`}>
              Cholecystectomy is the medical name for removing the gallbladder. The gallbladder is a
              small pouch under the liver that stores bile, a digestive juice. When stones form inside
              it, they can cause:
            </p>
            <div className={card}>
              <ul className="space-y-3">
                {stoneSymptoms.map((s) => (
                  <li key={s} className="flex gap-3 text-[#3e484a]"><Check />{s}</li>
                ))}
              </ul>
            </div>
            <div className="mt-6 rounded-[1.5rem] border-l-4 border-[#0d7481] bg-[#9deffe]/30 p-6 md:p-8">
              <p className="text-[#3e484a]">
                Medicines can't dissolve most gallbladder stones for good. Once stones start causing
                symptoms, removing the gallbladder is the standard long-term treatment.{" "}
                <strong className="text-[#004f58]">
                  You can live a completely normal life without a gallbladder,
                </strong>{" "}
                because the liver keeps making bile and sends it straight into the intestine.
              </p>
            </div>
            <p className="mt-6 text-base text-[#3e484a]">
              Not sure if your stones need surgery yet? Read our guide on{" "}
              <Link to="/blog/gallbladder-stones-treatment-ghaziabad" className="font-semibold text-[#005a65] underline underline-offset-4">
                gallbladder stones treatment in Ghaziabad
              </Link>
              .
            </p>
          </section>

          {/* Bikini line approach */}
          <section>
            <H2 id="bikini-line-approach" eyebrow="The difference">
              What Makes the "Bikini Line" Approach Different?
            </H2>
            <p className={`${body} mb-8`}>
              In regular keyhole (laparoscopic) gallbladder surgery, the surgeon makes three or four
              small cuts across the upper and middle tummy. They're small, but they're in plain view.
              In <strong>bikini line cholecystectomy</strong>, the surgeon moves the entry points down.
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              <figure className={card}>
                <PortDiagram variant="standard" />
                <figcaption className="mt-4">
                  <p className="font-['IBM_Plex_Sans'] text-xs font-bold uppercase tracking-[0.1em] text-[#6e797b]">Standard keyhole</p>
                  <p className="mt-2 text-[#3e484a]">3–4 small cuts across the upper and middle tummy, in plain view.</p>
                </figcaption>
              </figure>
              <figure className="rounded-[1.5rem] border-2 border-[#0d7481] bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.04)] md:p-8">
                <PortDiagram variant="bikini" />
                <figcaption className="mt-4">
                  <p className="font-['IBM_Plex_Sans'] text-xs font-bold uppercase tracking-[0.1em] text-[#0d7481]">Robotic bikini line</p>
                  <ul className="mt-2 space-y-2 text-[#3e484a]">
                    <li className="flex gap-2"><Check />One tiny cut is usually hidden inside the belly button</li>
                    <li className="flex gap-2"><Check />The other small cuts sit low on the lower tummy, along the bikini or underwear line</li>
                  </ul>
                </figcaption>
              </figure>
            </div>
            <p className="mt-4 text-center text-xs text-[#6e797b]">Illustration for explanation only; exact positions vary by patient.</p>
            <p className={`${body} mt-6`}>
              The gallbladder sits high up under the ribs, so working on it from below is harder for the
              surgeon. That's where the robot helps.
            </p>
          </section>

          {/* Why robot */}
          <section>
            <H2 id="why-robot" eyebrow="Technology">
              Why Use a Robot for <em className="text-[#005a65]">Surgical Precision</em>?
            </H2>
            <p className={`${body} mb-6`}>
              Robotic surgery doesn't mean a machine operates on you. Your surgeon is in full control
              the whole time, seated at a console a few feet from you. The robotic system:
            </p>
            <div className="grid gap-6 md:grid-cols-3">
              {robotFeatures.map((f, i) => (
                <div key={f.title} className={card}>
                  <span className="font-['IBM_Plex_Sans'] text-sm font-bold text-[#0d7481]">0{i + 1}</span>
                  <h3 className="mt-2 text-xl font-semibold">{f.title}</h3>
                  <p className="mt-3 text-[#3e484a]">{f.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-[1.5rem] bg-[#005a65] p-6 text-white md:p-8">
              <p className="md:text-lg">
                <strong className="text-[#fdd350]">In short:</strong> the robot makes the lower,
                hidden-cut approach practical and precise. Learn more about{" "}
                <Link to="/blog/laparoscopic-vs-robotic-surgery" className="font-semibold underline underline-offset-4">
                  laparoscopic vs robotic surgery
                </Link>
                .
              </p>
            </div>
          </section>

          {/* Benefits */}
          <section>
            <H2 id="benefits" eyebrow="Why patients choose it">Benefits for Patients</H2>
            <div className="grid gap-4 md:grid-cols-2">
              {benefits.map((b, i) => (
                <div key={b.title} className="flex gap-4 rounded-2xl bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.04)]">
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-[#9deffe] font-['IBM_Plex_Sans'] text-sm font-bold text-[#004f58]">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-[#1a1c1e]">{b.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#3e484a]">{b.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Candidates */}
          <section>
            <H2 id="candidates" eyebrow="Eligibility">Who Is a Good Candidate?</H2>
            <p className={`${body} mb-6`}>
              Bikini line robotic cholecystectomy suits many patients, especially:
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              {candidates.map((c) => (
                <div key={c} className="flex gap-3 rounded-2xl border border-[#bec8cb] bg-white p-5 text-[#3e484a]">
                  <Check className="text-[#745c00]" />{c}
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-[1.5rem] border-l-4 border-[#fdd350] bg-[#ffe089]/30 p-6 md:p-8">
              <h3 className="text-lg font-semibold text-[#574500]">It may not be the right choice for everyone</h3>
              <p className="mt-3 text-[#574500]">
                A severely inflamed gallbladder, stones stuck in the bile duct, or past surgeries in the
                upper abdomen can change the plan. Your height, build and body shape matter too.{" "}
                <Link to="/doctors/dr-vikrant-sharma" className="font-semibold underline underline-offset-4">
                  Dr. Vikrant Sharma
                </Link>{" "}
                will review your scans and medical history and tell you honestly which approach is safest
                for you. <strong>Your safety always comes before appearance.</strong>
              </p>
            </div>
          </section>

          {/* What to expect */}
          <section>
            <H2 id="what-to-expect" eyebrow="Step by step">What to Expect</H2>
            <ol className="relative space-y-8 border-l-2 border-[#81d3e1] pl-8">
              {steps.map((s) => (
                <li key={s.when} className="relative">
                  <span className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-4 border-[#f9f9fc] bg-[#0d7481]" />
                  <h3 className="font-['IBM_Plex_Sans'] text-xs font-bold uppercase tracking-[0.1em] text-[#0d7481]">{s.when}</h3>
                  <p className="mt-2 text-[#3e484a] md:text-lg">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className={`${card} mt-10`}>
              <h3 className="text-xl font-semibold">At home</h3>
              <ul className="mt-4 space-y-3">
                {homeCare.map((h) => (
                  <li key={h} className="flex gap-3 text-[#3e484a]"><Check />{h}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Myths */}
          <section>
            <H2 id="myths" eyebrow="Myth vs fact">Common Myths, Busted</H2>
            <div className="space-y-4">
              {myths.map((m) => (
                <div key={m.myth} className="grid overflow-hidden rounded-[1.5rem] bg-white shadow-[0_10px_40px_rgba(0,0,0,0.04)] md:grid-cols-2">
                  <div className="bg-[#f3f3f6] p-6">
                    <p className="font-['IBM_Plex_Sans'] text-xs font-bold uppercase tracking-[0.1em] text-[#ba1a1a]">Myth</p>
                    <p className="mt-2 font-medium text-[#1a1c1e]">"{m.myth}"</p>
                  </div>
                  <div className="p-6">
                    <p className="font-['IBM_Plex_Sans'] text-xs font-bold uppercase tracking-[0.1em] text-[#0d7481]">Fact</p>
                    <p className="mt-2 text-[#3e484a]">{m.fact}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section>
            <H2 id="faq" eyebrow="FAQs">Frequently Asked Questions</H2>
            <div className="space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group rounded-2xl bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.04)]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#1a1c1e] [&::-webkit-details-marker]:hidden">
                    <h3 className="text-base md:text-lg">{f.q}</h3>
                    <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#f3f3f6] text-[#005a65] transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4 leading-relaxed text-[#3e484a]">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="relative overflow-hidden rounded-[1.5rem] bg-[#005a65] p-8 text-white md:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#81d3e1]/20 blur-3xl" />
            <Eyebrow><span className="text-[#fdd350]">Kaushambi, Ghaziabad</span></Eyebrow>
            <h2 className="relative mt-2 text-2xl font-bold md:text-[32px]">
              Find out if the bikini line approach is right for you
            </h2>
            <p className="relative mt-4 max-w-3xl text-[#e5eced] md:text-lg">
              Bring your ultrasound and reports to a consultation with Dr. Vikrant Sharma at Novo Robotic
              Surgery Centre. You'll get an honest recommendation on the safest approach for your
              gallbladder, along with help understanding costs and insurance.
            </p>
            <div className="relative mt-8 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#fdd350] px-6 py-3 font-bold text-[#241a00] transition hover:bg-[#ebc241]"
              >
                Book Appointment <Arrow />
              </Link>
              <Link
                to="/services/gallbladder-surgery"
                className="inline-flex items-center gap-2 font-semibold text-white underline underline-offset-4"
              >
                Explore gallbladder surgery <Arrow />
              </Link>
            </div>
          </section>

          <p className="border-t border-[#bec8cb] pt-6 text-sm italic text-[#6e797b]">
            This article is for general awareness and is not a substitute for medical advice. Please
            consult a qualified doctor for diagnosis and treatment.
          </p>
        </article>
      </div>
    </main>
  );
}