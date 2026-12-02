# sensor

Context and work for the SHP x Sensor Bio Wearable Data Hackathon (Austin, December 4 to 6, 2026).

- Public event page: [luma.com/zz4ra24k](https://luma.com/zz4ra24k)
- Event context: [docs/context/event.md](docs/context/event.md)
- API and SDK reference: [docs/context/api-sdk.md](docs/context/api-sdk.md)
- Ideas: [docs/context/ideas.md](docs/context/ideas.md)
- Team, prizes, and data-access notes stay in `docs/context/team-and-data.md`, which is local only (the file names teammates and this repo is public)

The site is a Next.js landing page. The Sensor Bio read client and dashboard-export loader are Python, in `sensorbio/`. The fixture under `sensorbio/fixtures/` is synthetic. It is not a recording from a person or from a Sensor Bio band.

```powershell
python -m venv .venv
.\.venv\Scripts\python -m pip install -e ".[dev]"
.\.venv\Scripts\python -m pytest tests/unit/test_sensorbio.py
```

Live API calls read `SENSORBIO_API_KEY` from `.env` (see `.env.example`) and need HTTP/2. Never commit a real key or anyone's biometric exports.

A wellness tool, not a medical device. No diagnostic claims. Not affiliated with Sensor Bio or Silicon Hills Project.
