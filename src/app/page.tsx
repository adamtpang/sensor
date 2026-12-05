// A stylized pulse wave for the hero. Decorative only: no real data from anyone's wearable.
function Pulse() {
  const beat = "l14 0 l6 -6 l6 6 l8 0 l5 -48 l7 78 l6 -38 l7 8 l16 0";
  return (
    <svg viewBox="0 0 600 120" className="h-24 w-full sm:h-32" aria-hidden="true" preserveAspectRatio="none">
      <path
        d={`M0 70 ${Array.from({ length: 8 }, () => beat).join(" ")}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const signals = [
  { name: "Raw PPG", note: "Green, red and infrared light through the skin, sampled tens of times a second." },
  { name: "Accelerometer", note: "Wrist motion, used to tell a clean pulse window from a noisy one." },
  { name: "Skin temperature", note: "A slow trend line across the day and night." },
  { name: "Beat-to-beat intervals", note: "The time between heartbeats, one beat at a time." },
  { name: "HRV", note: "How much those intervals vary, a common wellness signal." },
  { name: "Sleep", note: "Nightly sleep summaries from the band." },
];

function Eyebrow({ children, tone = "ember" }: { children: React.ReactNode; tone?: "ember" | "bright" }) {
  return (
    <p
      className={`font-label text-xs font-bold uppercase tracking-[0.08em] ${
        tone === "bright" ? "text-ember-bright" : "text-ember"
      }`}
    >
      {children}
    </p>
  );
}

const pill =
  "inline-flex h-12 items-center rounded-full px-6 font-display text-base font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember";

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="px-4 pt-4 sm:px-6">
        <nav
          aria-label="Site"
          className="mx-auto flex max-w-6xl items-center justify-between rounded-full bg-paper/90 py-2 pl-6 pr-2 shadow-[0_1px_0_rgba(28,27,26,0.08)]"
        >
          <span className="font-display text-lg font-bold tracking-tight">sensor</span>
          <a className={`${pill} h-10 bg-ember px-5 text-sm text-white hover:bg-[#cf5326]`} href="https://luma.com/zz4ra24k" target="_blank" rel="noreferrer">
            Event page
          </a>
        </nav>
      </div>

      <header className="mx-auto flex max-w-6xl flex-col gap-8 px-6 pb-20 pt-16 sm:pb-28 sm:pt-24">
        <Eyebrow>SHP x Sensor Bio Wearable Data Hackathon</Eyebrow>
        <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-7xl">
          Ease or strain, read live from your own pulse.
        </h1>
        <p className="max-w-xl text-lg font-medium leading-relaxed text-ink-soft">
          A wellness app built on raw signals from a Sensor Bio wearable, made in 48 hours in Austin.
        </p>
        <div className="flex flex-wrap gap-3">
          <a className={`${pill} bg-ember text-white hover:bg-[#cf5326]`} href="https://luma.com/zz4ra24k" target="_blank" rel="noreferrer">
            Event page
          </a>
          <a className={`${pill} border border-navy text-navy hover:bg-navy hover:text-paper`} href="https://github.com/adamtpang/sensor">
            Source on GitHub
          </a>
        </div>
        <div className="text-ember">
          <Pulse />
        </div>
      </header>

      <section aria-labelledby="signals" className="bg-ink py-20 text-paper sm:py-32">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6">
          <div className="flex flex-col gap-4">
            <Eyebrow tone="bright">Built on</Eyebrow>
            <h2 id="signals" className="max-w-2xl font-display text-4xl font-light leading-[1.05] tracking-[-0.02em] text-peach sm:text-5xl">
              Raw signals from one wrist, read in the moment.
            </h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {signals.map((s) => (
              <li key={s.name} className="flex flex-col gap-2 rounded border border-paper/15 bg-white/[0.04] p-6">
                <h3 className="font-display text-2xl font-light">{s.name}</h3>
                <p className="text-paper/70">{s.note}</p>
              </li>
            ))}
          </ul>
          <p className="text-sm text-paper/60">A wellness tool, not a medical device. It makes no diagnostic claims.</p>
        </div>
      </section>

      <section aria-labelledby="when" className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 sm:grid-cols-[1fr_2fr]">
          <div className="flex flex-col gap-4">
            <Eyebrow>When and where</Eyebrow>
            <h2 id="when" className="font-display text-4xl font-light tracking-[-0.02em]">
              December 4 to 6, 2026
            </h2>
          </div>
          <div className="flex flex-col gap-3 text-lg sm:pt-9">
            <p>Friday 6:00 PM to Sunday 6:00 PM CT, Summit House, Austin, TX.</p>
            <p className="text-ink-soft">Status: collecting data and exploring ideas. The demo goes here after the hackathon.</p>
          </div>
        </div>
      </section>

      <footer className="bg-cream-2 py-10 text-sm text-ink-soft">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 sm:flex-row sm:justify-between">
          <span className="font-display font-bold text-ink">sensor</span>
          <span>
            <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/adamtpang/sensor">
              Source on GitHub
            </a>
            . Not affiliated with Sensor Bio or Silicon Hills Project.
          </span>
        </div>
      </footer>
    </main>
  );
}
