# Greenhouse Job Board Monitor · Run Less

See which roles appeared, changed or disappeared since your last check of a public Greenhouse job board.

[Open Run Less on Apify](https://apify.com/vmoraga/runless-greenhouse-monitor) · [Sample results](samples/board-results.csv) · [Python](examples/run.py) · [JavaScript](examples/run.mjs)

## Try two boards

Open **Input → JSON** in Apify and paste this example. Check the current price before starting a run.

```json
{
  "boards": ["figma", "cloudflare"],
  "watchlist_id": "launch-demo"
}
```

1. Start the run and open **REPORT**. A fresh watchlist saves existing postings as a baseline. An empty Changes dataset is expected.
2. Run again later with the same watchlist ID. Check each board's outcome before interpreting an empty dataset. A failed check tells you nothing about hiring activity.
3. Export **Changes CSV** for a spreadsheet, **Changes JSON** for before-and-after values or **Current listings JSON** for the full observed list.

## What two checks looked like

| Board | First check | Second check | Outcome |
| --- | ---: | ---: | --- |
| Figma | 153 | 153 | Unchanged |
| Cloudflare | 554 | 554 | Unchanged |

These historical checks ran about 77 seconds apart. The [sample CSV](samples/board-results.csv) summarizes both reports. Counts can change over time.

Run Less compares posting IDs, titles, locations and links. Description edits alone do not trigger changes. A missing posting means it was no longer visible when checked. The employer may still be hiring. When combining change exports, deduplicate by `event_id`.

## Start a run from code

From the repository root, choose one preview command. Both print the input locally without contacting Apify.

```sh
python3 examples/run.py
node examples/run.mjs
```

Use Python 3.9+ or Node.js 20+. No additional packages are required. For a live check, supply `APIFY_TOKEN` through your local environment or secret manager and append `--live` to **one** command. Each live call starts a separate potentially billable run. The script prints the run ID and initial status. Open that run in Apify Console for the finished report.

Keep tokens and signed report links private. This repository contains client examples and sample data. The monitoring service runs on Apify.
