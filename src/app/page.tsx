// A stylized pulse wave for the hero. Decorative only: no real data from anyone's wearable.
function Pulse() {
  const beat = "l14 0 l6 -6 l6 6 l8 0 l5 -48 l7 78 l6 -38 l7 8 l16 0";
  return (
    <svg viewBox="0 0 600 120" className="h-24 w-full" aria-hidden="true" preserveAspectRatio="none">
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

const signals = ["Raw PPG", "Accelerometer", "Skin temperature", "Beat-to-beat intervals", "HRV", "Sleep"];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f6f4ef] text-[#1c2321]">
      <div className="mx-auto flex max-w-3xl flex-col gap-14 px-6 py-16 sm:py-24">
        <header className="flex flex-col gap-6">
          <p className="font-mono text-sm text-[#5b6b66]">sensor</p>
          <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            Ease or strain, read live from your own pulse.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-[#46524e]">
            A wellness app built on raw signals from a Sensor Bio wearable, made in 48 hours at the SHP x Sensor Bio
            Wearable Data Hackathon.
          </p>
          <div className="text-[#2f7d6d]">
            <Pulse />
          </div>
        </header>

        <section aria-label="Signals" className="flex flex-col gap-4">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#5b6b66]">Built on</h2>
          <ul className="flex flex-wrap gap-2">
            {signals.map((s) => (
              <li key={s} className="rounded-full border border-[#d6d1c4] bg-white px-4 py-2 text-sm">
                {s}
              </li>
            ))}
          </ul>
          <p className="text-sm text-[#5b6b66]">A wellness tool, not a medical device. It makes no diagnostic claims.</p>
        </section>

        <section aria-label="Event" className="flex flex-col gap-2">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#5b6b66]">When and where</h2>
          <p className="text-lg">December 4 to 6, 2026</p>
          <p className="text-[#46524e]">Friday 6:00 PM to Sunday 6:00 PM CT, Summit House, Austin, TX</p>
          <a
            className="mt-2 w-fit text-sm underline decoration-[#b9b3a4] underline-offset-4 hover:decoration-[#1c2321]"
            href="https://luma.com/zz4ra24k"
            target="_blank"
            rel="noreferrer"
          >
            Event page
          </a>
        </section>

        <footer className="border-t border-[#e2ddd1] pt-6 text-sm text-[#5b6b66]">
          Status: collecting data and exploring ideas. The demo goes here after the hackathon.{" "}
          <a className="underline underline-offset-4" href="https://github.com/adamtpang/sensor">
            Source on GitHub
          </a>
          . Not affiliated with Sensor Bio or Silicon Hills Project.
        </footer>
      </div>
    </main>
  );
}
