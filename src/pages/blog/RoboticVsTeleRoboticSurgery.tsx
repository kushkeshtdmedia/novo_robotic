import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import type { ReactNode } from "react";

/**
 * Blog: Robotic Surgery vs Tele-Robotic Surgery
 * Route: /blog/robotic-surgery-vs-tele-robotic-surgery
 */

const SITE = "https://www.novorobotic.com";
const URL = `${SITE}/blog/robotic-surgery-vs-tele-robotic-surgery`;
const TITLE = "Robotic Surgery vs Tele-Robotic Surgery: Key Differences";
const HEADLINE = "Robotic Surgery vs Tele-Robotic Surgery: What's the Difference?";
const DESCRIPTION =
  "Robotic surgery vs tele-robotic surgery, explained simply: who controls the robot, how safe each is, and which patients benefit. Novo Robotic, Ghaziabad.";
const PUBLISHED = "2026-12-23";

const sections = [
  { id: "robotic-surgery", label: "What is robotic surgery?" },
  { id: "tele-robotic-surgery", label: "What is tele-robotic surgery?" },
  { id: "comparison", label: "Side by side" },
  { id: "safety", label: "Is it safe?" },
  { id: "india", label: "Telesurgery in India" },
  { id: "which-one", label: "Which one is right for you?" },
  { id: "delhi-ncr", label: "Robotic surgery in Delhi NCR" },
  { id: "faq", label: "FAQs" },
];

const setup = [
  {
    title: "Patient cart",
    text: "Robotic arms beside the operating table that hold a 3D camera and tiny instruments. These go in through cuts that are usually under 1 cm.",
  },
  {
    title: "Surgeon console",
    text: "A station a few steps away. The surgeon sits there, looks into a magnified 3D view, and moves hand controls. Every movement is copied by the robotic arms.",
  },
  {
    title: "Bedside team",
    text: "An assistant surgeon, anaesthetist and nurses who stay next to you for the whole procedure.",
  },
];

const unchanged = [
  "The robotic arms, camera and instruments are still in your operating room.",
  "A full surgical team, including a qualified surgeon, is still at your bedside. They prepare you, place the instruments and can take over at any moment.",
  "The remote surgeon still controls every movement. Nothing is automated.",
];

const comparison = [
  ["Where the operating surgeon is", "Same operating room, a few metres away", "Another hospital, city or country"],
  ["How the console connects to the robot", "Direct cable", "Dedicated, encrypted high-speed network"],
  ["Who is at the bedside", "Full surgical team", "Full surgical team, including a surgeon who can take over"],
  ["Size of cuts", "Small, usually under 1 cm", "Same"],
  ["Recovery", "Faster than open surgery", "Same as robotic surgery"],
  ["Extra safety layer", "Not needed", "Backup network link, plus a local surgeon ready to step in"],
  ["Main benefit", "Precision and quicker recovery", "Same precision, without travelling to the specialist"],
  ["How common in India", "Widely available in major cities", "Newer; used in selected centres and procedures"],
];

const safeguards = [
  {
    title: "Delay (latency)",
    text: "A surgeon has to see the instrument move the moment they move the controls. Telesurgery runs on dedicated high-speed links with very little delay, not on ordinary home internet, and the connection is checked before the first cut.",
  },
  {
    title: "Backup connection",
    text: "A second network link takes over if the main one has a problem.",
  },
  {
    title: "The local team",
    text: "If the link drops, the robot stops where it is and doesn't move by itself. The surgeon at your bedside takes over and finishes the operation, either robotically from a local console or by conventional surgery.",
  },
  {
    title: "Patient selection",
    text: "Not every case suits telesurgery. Your surgeons decide case by case whether it's the right approach for you.",
  },
];

const BIOSPECTRUM =
  "https://www.biospectrumasia.com/news/101/27376/indonesia-and-the-philippines-approve-ssi-mantra-surgical-robotic-system-for-telesurgeries.html";

const timeline = [
  {
    when: "April 2024",
    text: "The first telesurgery cases were done on SSI Mantra, India's first home-grown surgical robot.",
    source: "MassDevice",
    href: "https://www.massdevice.com/ss-innovations-first-robotic-telesurgery-weight-loss/",
  },
  {
    when: "Regulatory approval",
    text: "India's drug regulator, CDSCO, approved SSI Mantra for telesurgery and tele-proctoring.",
    source: "Analytics India Magazine",
    href: "https://analyticsindiamag.com/ai-news-updates/indias-first-robotic-surgical-system-receives-approval-for-telesurgery/",
  },
  {
    when: "February 2026",
    text: "18 telesurgeries were done between hospitals in two Indian cities in eight hours, 13 of them gastric bypass operations.",
    source: "BioSpectrum Asia",
    href: BIOSPECTRUM,
  },
  {
    when: "March 2026",
    text: "More than 150 telesurgeries had been done on the system, mostly in India.",
    source: "BioSpectrum Asia",
    href: BIOSPECTRUM,
  },
  {
    when: "May 2026",
    text: "A surgeon in Perth, Australia, performed a robotic gastrojejunostomy on a patient in Indore, about 10,000 km away.",
    source: "Indian Pharma Post",
    href: "https://www.indianpharmapost.com/medical-device/indias-ss-innovations-performs-10000-km-robotic-telesurgery-between-australia-and-indore-20078",
  },
];

const teleSuits = [
  "You live far from a big city and travel is hard because of age, illness or cost.",
  "The specialist you need operates somewhere else.",
  "Your local hospital has a robot but no surgeon experienced in your specific operation.",
];

const questions = [
  "Who will be at the console, and who will be at my bedside?",
  "How many of these operations has the console surgeon done?",
  "What happens if the connection drops?",
  "How long will I be in hospital, and when can I go back to work?",
];

const faqs = [
  {
    q: "Does the robot perform the surgery by itself?",
    a: "No. A surgeon controls every movement of the robot, whether they're in the same room or connected from another city.",
  },
  {
    q: "What is the main difference between robotic surgery and tele-robotic surgery?",
    a: "The surgeon's location. In robotic surgery the surgeon's console is in the operating room. In tele-robotic surgery it's at a remote site and connected over a secure high-speed network.",
  },
  {
    q: "Is tele-robotic surgery approved in India?",
    a: "Yes. CDSCO has approved a made-in-India robotic system for telesurgery and tele-proctoring, and more than 150 telesurgeries had been done on it by March 2026.",
  },
  {
    q: "What happens if the internet connection fails during telesurgery?",
    a: "The robot stops and holds its position. A surgical team at your bedside, including a surgeon, takes over and completes the operation.",
  },
  {
    q: "Is recovery different after tele-robotic surgery?",
    a: "No. The cuts and the technique are the same as in robotic surgery, so recovery is the same too.",
  },
  {
    q: "Is robotic surgery better than laparoscopic surgery?",
    a: "Both use small cuts. Robotic surgery adds a magnified 3D view, instruments that bend like a wrist, and tremor filtering, which helps most in complex or hard-to-reach operations. Your surgeon will tell you which suits your case.",
  },
  {
    q: "Where can I get robotic surgery in Ghaziabad or Delhi NCR?",
    a: "Novo Robotic Surgery Centre in Kaushambi, Ghaziabad, offers robotic surgery for gallbladder, hernia, weight loss, gastrointestinal cancer and gynaecological conditions.",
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
      breadcrumb: { "@id": `${URL}#breadcrumb` },
    },
    {
      "@type": "BlogPosting",
      "@id": `${URL}#article`,
      headline: HEADLINE,
      description: DESCRIPTION,
      image: `${SITE}/og-image.jpg`,
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      inLanguage: "en-IN",
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      author: { "@type": "Organization", name: "Novo Robotic Surgery Centre", url: SITE },
      publisher: { "@type": "MedicalOrganization", name: "Novo Robotic Surgery Centre", url: SITE },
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
        { "@type": "ListItem", position: 3, name: "Robotic vs Tele-Robotic Surgery", item: URL },
      ],
    },
  ],
};

/* ---------- Small UI helpers ---------- */
const card = "rounded-[1.5rem] bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.04)] md:p-8";
const body = "text-base leading-relaxed text-[#3e484a] md:text-lg";
const label = "font-['IBM_Plex_Sans'] text-xs font-bold uppercase tracking-[0.1em]";
const link = "font-semibold text-[#005a65] underline underline-offset-4";

const H2 = ({ id, eyebrow, children }: { id: string; eyebrow: string; children: ReactNode }) => (
  <div className="mb-6">
    <p className={`${label} text-[#0d7481]`}>{eyebrow}</p>
    <h2 id={id} className="mt-2 scroll-mt-28 text-2xl font-bold leading-snug text-[#1a1c1e] md:text-[32px]">
      {children}
    </h2>
  </div>
);

const Check = () => (
  <svg className="mt-1 h-5 w-5 flex-none text-[#0d7481]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
    <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Arrow = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
    <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* Diagram: where the surgeon sits in each type of surgery */
const LocationDiagram = ({ remote }: { remote: boolean }) => (
  <svg
    viewBox="0 0 400 190"
    className="h-auto w-full"
    role="img"
    aria-label={
      remote
        ? "Tele-robotic surgery: the surgeon is in another city, linked by a secure network to the robot and patient"
        : "Robotic surgery: the surgeon, robot and patient are in the same operating room"
    }
  >
    {remote ? (
      <>
        <rect x="6" y="26" width="140" height="158" rx="16" fill="#fff" fillOpacity="0.1" stroke="#9deffe" strokeWidth="2" />
        <rect x="224" y="26" width="170" height="158" rx="16" fill="#fff" fillOpacity="0.1" stroke="#9deffe" strokeWidth="2" />
        <path d="M130 112H256" stroke="#fdd350" strokeWidth="3" strokeDasharray="7 6" />
      </>
    ) : (
      <>
        <rect x="6" y="26" width="388" height="158" rx="16" fill="#fff" fillOpacity="0.1" stroke="#9deffe" strokeWidth="2" />
        <path d="M130 112H256" stroke="#fdd350" strokeWidth="3" />
      </>
    )}
    {/* Surgeon at the console */}
    <circle cx="62" cy="72" r="14" fill="#fff" />
    <path d="M40 132V112a22 22 0 0 1 44 0v20Z" fill="#fff" />
    <path d="M98 78h28a6 6 0 0 1 6 6v48H92V84a6 6 0 0 1 6-6Z" fill="#fdd350" />
    <path d="M82 108h14" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
    {/* Robot and patient */}
    <path d="M262 134V74h40l20 24v18M282 74l-6 24 14 18" fill="none" stroke="#fdd350" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="372" cy="122" r="10" fill="#fff" />
    <path d="M280 124h76v12h-76Z" fill="#fff" />
    <path d="M274 141h110" stroke="#9deffe" strokeWidth="5" strokeLinecap="round" />
    <g fill="#fff" fontSize="14" fontWeight="600" fontFamily="IBM Plex Sans" textAnchor="middle">
      <text x="76" y="166">Surgeon</text>
      <text x="310" y="166">Robot and patient</text>
      {remote ? (
        <>
          <text x="76" y="17">Another city</text>
          <text x="309" y="17">Your operating room</text>
          <text x="185" y="98">Network</text>
        </>
      ) : (
        <>
          <text x="200" y="17">Your operating room</text>
          <text x="194" y="98">Direct cable</text>
        </>
      )}
    </g>
  </svg>
);

export default function RoboticVsTeleRoboticSurgery() {
  return (
    <main className="bg-[#f9f9fc] font-['Manrope'] text-[#1a1c1e]">
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={HEADLINE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={URL} />
        <meta property="article:published_time" content={PUBLISHED} />
        <meta property="article:section" content="Robotic Surgery" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={HEADLINE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#005a65] via-[#0d7481] to-[#005a65] text-white">
        <div className="relative mx-auto max-w-[1280px] px-5 pb-16 pt-24 md:px-6 md:pb-24 md:pt-28">
          <nav aria-label="Breadcrumb" className={`${label} mb-8 text-[#b9f4ff]`}>
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-white/80" aria-current="page">Robotic vs Tele-Robotic Surgery</li>
            </ol>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className={`${label} inline-block rounded-full bg-[#fdd350] px-4 py-1 text-[#241a00]`}>
                Patient Guide · Robotic Surgery
              </span>
              <h1 className="mt-6 text-[36px] font-extrabold leading-[1.1] tracking-[-0.02em] md:text-[54px]">
                Robotic Surgery vs <span className="whitespace-nowrap">Tele-Robotic</span> Surgery:{" "}
                <em className="text-[#9deffe]">What's the Difference?</em>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#e5eced]">
                In robotic surgery, your surgeon is in the operating room with you, a few metres from
                your bed. In tele-robotic surgery, the surgeon could be in another city or even another
                country. The robot and the small cuts are the same. What changes is where the surgeon's
                hands are.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg bg-[#fdd350] px-6 py-3 font-bold text-[#241a00] transition hover:bg-[#ebc241]">
                  Book a Consultation <Arrow />
                </Link>
                <Link to="/services/tele-robotic-surgery" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
                  Tele-Robotic Surgery at Novo
                </Link>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-5">
              {[false, true].map((remote) => (
                <figure key={String(remote)} className="rounded-[1.5rem] border border-white/20 bg-white/10 p-5">
                  <figcaption className="mb-3 text-lg font-bold text-[#fdd350]">
                    {remote ? "Tele-robotic surgery" : "Robotic surgery"}
                  </figcaption>
                  <LocationDiagram remote={remote} />
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- BODY ---------- */}
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-16 md:px-6 md:py-24 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <nav aria-label="On this page" className="sticky top-28 rounded-[1.5rem] bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.04)]">
            <p className={`${label} text-[#0d7481]`}>On this page</p>
            <ul className="mt-4 space-y-2 text-sm">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="block rounded-md px-2 py-1 text-[#3e484a] transition hover:bg-[#f3f3f6] hover:text-[#005a65]">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <article className="min-w-0 space-y-16 lg:col-span-9">
          <p className={body}>
            The two terms get mixed up a lot, and that confusion makes patients nervous for no good
            reason. Below we explain how each one works, what actually keeps tele-robotic surgery safe,
            and how to tell which one applies to you.
          </p>

          <section>
            <H2 id="robotic-surgery" eyebrow="The basics">What is robotic surgery?</H2>
            <p className={`${body} mb-6`}>
              The robot doesn't operate on its own. It's a precision tool that your surgeon controls
              every second, and it never makes a cut by itself. The setup has three parts:
            </p>
            <ol className="grid gap-6 md:grid-cols-3">
              {setup.map((s, i) => (
                <li key={s.title} className={card}>
                  <span className="font-['IBM_Plex_Sans'] text-sm font-bold text-[#0d7481]">{i + 1}</span>
                  <h3 className="mt-2 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-3 text-[#3e484a]">{s.text}</p>
                </li>
              ))}
            </ol>
            <p className={`${body} mt-6`}>
              The robot's instruments have small "wrists" that bend further than a human wrist can. The
              system also filters out natural hand tremor. That matters in tight spaces, such as deep in
              the pelvis or around the gastro-oesophageal junction, where a few millimetres can make a
              difference.
            </p>
          </section>

          <section>
            <H2 id="tele-robotic-surgery" eyebrow="The remote version">What is tele-robotic surgery?</H2>
            <div className={`${body} space-y-4`}>
              <p>
                <Link to="/services/tele-robotic-surgery" className={link}>Tele-robotic surgery</Link>,
                also called telesurgery or remote robotic surgery, uses the same robot. The difference is
                that the surgeon's console is linked to the robot over a dedicated high-speed network
                instead of a cable in the same room.
              </p>
              <p>
                That lets a specialist in Delhi operate on a patient in, say, a district hospital hundreds
                of kilometres away, without either of them travelling.
              </p>
            </div>
            <div className={`${card} mt-6`}>
              <h3 className="text-xl font-semibold">A few things don't change</h3>
              <ul className="mt-4 space-y-3">
                {unchanged.map((u) => (
                  <li key={u} className="flex gap-3 text-[#3e484a]"><Check />{u}</li>
                ))}
              </ul>
            </div>
            <p className={`${body} mt-6`}>
              <strong className="text-[#004f58]">The idea is to move expertise, not patients.</strong>{" "}
              Someone who needs a complex cancer or weight loss operation no longer has to choose between
              a long, expensive trip to a big city and surgery from someone with less experience in that
              procedure.
            </p>
          </section>

          <section>
            <H2 id="comparison" eyebrow="Compare">Robotic surgery vs tele-robotic surgery: side by side</H2>
            <div className="overflow-x-auto rounded-[1.5rem] bg-white shadow-[0_10px_40px_rgba(0,0,0,0.04)]" tabIndex={0} role="region" aria-label="Comparison table">
              <table className="w-full min-w-[640px] text-left">
                <thead className="bg-[#005a65] text-white">
                  <tr>
                    <td className="px-6 py-4" />
                    <th scope="col" className="px-6 py-4 font-bold">Robotic surgery</th>
                    <th scope="col" className="px-6 py-4 font-bold">Tele-robotic surgery</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map(([name, robotic, tele], i) => (
                    <tr key={name} className={i % 2 ? "bg-[#f3f3f6]" : ""}>
                      <th scope="row" className="px-6 py-4 align-top font-semibold text-[#005a65]">{name}</th>
                      <td className="px-6 py-4 align-top text-[#3e484a]">{robotic}</td>
                      <td className="px-6 py-4 align-top text-[#3e484a]">{tele}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 rounded-[1.5rem] bg-[#005a65] p-6 text-white md:p-8 md:text-lg">
              In short, robotic surgery describes <strong className="text-[#fdd350]">how</strong> you're
              operated on. Tele-robotic surgery describes <strong className="text-[#fdd350]">from where</strong>.
            </p>
          </section>

          <section>
            <H2 id="safety" eyebrow="Safety">Is tele-robotic surgery safe?</H2>
            <p className={`${body} mb-6`}>
              The question patients ask most is: what if the internet goes down halfway through? It's a
              fair question, and telesurgery systems are designed around it.
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              {safeguards.map((s) => (
                <div key={s.title} className={card}>
                  <h3 className="text-xl font-semibold">{s.title}</h3>
                  <p className="mt-3 text-[#3e484a]">{s.text}</p>
                </div>
              ))}
            </div>
            <p className={`${body} mt-6`}>
              Telesurgery isn't experimental guesswork. It's regulated, and the safeguards are part of how
              every case is planned.
            </p>
          </section>

          <section>
            <H2 id="india" eyebrow="The story so far">Telesurgery in India: where things stand</H2>
            <p className={`${body} mb-8`}>
              India went from its first telesurgery cases to more than 150 procedures in about two years,
              largely on a robotic system made in India.
            </p>
            <ol className="space-y-8 border-l-2 border-[#81d3e1] pl-8">
              {timeline.map((t) => (
                <li key={t.when} className="relative">
                  <span className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-4 border-[#f9f9fc] bg-[#0d7481]" />
                  <h3 className="text-lg font-bold text-[#005a65]">{t.when}</h3>
                  <p className="mt-1 text-[#3e484a] md:text-lg">
                    {t.text}{" "}
                    <a href={t.href} target="_blank" rel="noopener noreferrer" className={`${link} text-base`}>
                      Source: {t.source}
                    </a>
                  </p>
                </li>
              ))}
            </ol>
            <p className={`${body} mt-8`}>
              For patients, this means telesurgery is no longer a demo. Weight loss surgery, gastric
              surgery and cardiac procedures have all been done remotely, and the number of hospitals able
              to offer it is growing.
            </p>
          </section>

          <section>
            <H2 id="which-one" eyebrow="Your options">Which one is right for you?</H2>
            <p className={`${body} mb-6`}>
              You don't usually pick between the two. You and your surgeon choose robotic surgery for your
              condition, and then decide whether the operating surgeon will be in the room or connected
              remotely.
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              <div className={card}>
                <h3 className="text-xl font-semibold">Surgeon in the room</h3>
                <p className="mt-3 text-[#3e484a]">
                  The standard choice for most planned operations at a robotic centre, such as:
                </p>
                <ul className="mt-4 space-y-3 text-[#3e484a]">
                  <li className="flex gap-3"><Check /><span><Link to="/services/gallbladder-surgery" className={link}>Gallbladder removal</Link> and <Link to="/services/hernia-surgery" className={link}>hernia repair</Link></span></li>
                  <li className="flex gap-3"><Check /><span>Weight loss surgery: <Link to="/services/robotic-sleeve-gastrectomy" className={link}>sleeve gastrectomy</Link>, <Link to="/services/robotic-roux-en-y-gastric-bypass" className={link}>Roux-en-Y gastric bypass</Link> and <Link to="/services/robotic-mini-gastric-bypass" className={link}>mini gastric bypass</Link></span></li>
                  <li className="flex gap-3"><Check /><span>Cancer surgery for the <Link to="/services/colorectal-cancer-surgery" className={link}>colon and rectum</Link>, <Link to="/services/stomach-cancer-surgery" className={link}>stomach</Link> and <Link to="/services/oesophagus-surgery" className={link}>oesophagus</Link></span></li>
                  <li className="flex gap-3"><Check /><span><Link to="/services/gynecologic-cancer-surgery" className={link}>Gynaecological cancer</Link> and <Link to="/services/benign-disorders-uterus-ovaries" className={link}>benign uterus or ovary conditions</Link></span></li>
                </ul>
              </div>
              <div className={card}>
                <h3 className="text-xl font-semibold">Surgeon connected remotely</h3>
                <p className="mt-3 text-[#3e484a]">Tele-robotic surgery makes the most sense when:</p>
                <ul className="mt-4 space-y-3">
                  {teleSuits.map((t) => (
                    <li key={t} className="flex gap-3 text-[#3e484a]"><Check />{t}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-6 rounded-[1.5rem] bg-[#ffe089]/40 p-6 text-[#3b2f00] md:p-8">
              <h3 className="text-xl font-semibold">Questions to ask your surgeon</h3>
              <ol className="mt-4 list-decimal space-y-2 pl-5 md:text-lg">
                {questions.map((q) => <li key={q}>{q}</li>)}
              </ol>
            </div>
          </section>

          <section className="rounded-[1.5rem] bg-[#005a65] p-8 text-white md:p-12">
            <h2 id="delhi-ncr" className="scroll-mt-28 text-2xl font-bold md:text-[32px] md:leading-snug">
              Robotic surgery in Delhi NCR at Novo Robotic Surgery Centre
            </h2>
            <div className="mt-4 max-w-3xl space-y-4 text-[#e5eced] md:text-lg">
              <p>
                Novo Robotic Surgery Centre in Kaushambi, Ghaziabad, offers robotic surgery for
                gastrointestinal, weight loss, cancer and gynaecological conditions, led by{" "}
                <Link to="/doctors/dr-vikrant-sharma" className="font-semibold text-white underline underline-offset-4">Dr. Vikrant Sharma</Link>.
                Patients come from across Delhi, Noida, Ghaziabad and nearby cities.
              </p>
              <p>
                If you've been told you need an operation and want to know whether a robotic approach suits
                you, book a consultation. Bring your reports. We'll explain your options in plain language,
                including what recovery will realistically look like.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg bg-[#fdd350] px-6 py-3 font-bold text-[#241a00] transition hover:bg-[#ebc241]">
                Book a Consultation <Arrow />
              </Link>
              <Link to="/services/tele-robotic-surgery" className="inline-flex items-center gap-2 font-semibold text-white underline underline-offset-4">
                Learn about tele-robotic surgery <Arrow />
              </Link>
            </div>
          </section>

          <section>
            <H2 id="faq" eyebrow="FAQs">Frequently asked questions</H2>
            <div className="space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group rounded-2xl bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.04)]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#1a1c1e] [&::-webkit-details-marker]:hidden">
                    <h3 className="text-base md:text-lg">{f.q}</h3>
                    <span aria-hidden="true" className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#f3f3f6] text-[#005a65] transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4 leading-relaxed text-[#3e484a]">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <p className="border-t border-[#bec8cb] pt-6 text-sm italic text-[#5a6567]">
            This article is for general information and does not replace a consultation with a qualified surgeon.
          </p>
        </article>
      </div>
    </main>
  );
}