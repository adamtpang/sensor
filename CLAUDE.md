@AGENTS.md

# CLAUDE.md - sensor

Adam's project for the SHP x Sensor Bio Wearable Data Hackathon (Friday, December 4, 6 PM CT to Sunday,
December 6, 2026, 6 PM CT, Summit House, Austin). Event context: `docs/context/event.md`. Team, prizes, data access
and the build plan: `docs/context/team-and-data.md`, which is git-ignored on purpose because it names teammates and
the repo is public. Keep it local.

- Live landing page: https://sensorbio.vercel.app (Vercel project `sensor`; also https://sensor-azure.vercel.app. The name sensor.vercel.app belongs to another account).
- GitHub: https://github.com/adamtpang/sensor (public, so judges can read it).
- Template: official `create-next-app` (Next.js 16, App Router, TypeScript, Tailwind v4, ESLint, src dir),
  https://github.com/vercel/next.js/tree/canary/packages/create-next-app
- Analytics: shared fleet PostHog project, added by `Aether/tools/analytics/posthog-rollout.mjs`.
- Lead idea (not final, Adam waits for the judging rubric promised near Dec 4): a live ease-vs-strain view from raw
  PPG. Fallback: a raw-PPG waveform workbench.
- Hard rules: wellness only, no diagnostic claims. Never commit real biometric exports or anyone's data; keep raw
  data files out of git.
- Deploys: git pushes do not build (vercel.app-only rule, $20/month budget). Deploy by hand with
  `vercel deploy --prod --scope adamtpangs-projects` from a clean, pushed commit, with Adam's go.
- No em dashes. Not affiliated with Sensor Bio or Silicon Hills Project.

The Sensor Bio read client and export loader are in `sensorbio/`. API and SDK notes: `docs/context/api-sdk.md`. Ranked ideas: `docs/context/ideas.md`. Tests: `python -m pytest tests/unit/test_sensorbio.py` (after `pip install -e ".[dev]"` in a local venv). The `sensorbio/fixtures/` zip is synthetic, not a recording. `.env.example` lists `SENSORBIO_API_KEY=` with no value; never commit `.env` or a real key.

Kickoff context (Dec 4): judging and rules in `docs/context/judging-and-rules.md`, deck text in `docs/context/kickoff-deck.md`, data access and keys in `docs/context/data-access.md`, the platform overview transcript in `docs/context/kickoff-transcript.md`, and strategy in `docs/context/strategy.md`. Read judging-and-rules.md before choosing what to build.
