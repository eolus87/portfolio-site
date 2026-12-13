---
title: "Medical data extraction and analysis"
summary: "A home tonometer sends its readings to a vendor portal with no API. A tested, config-driven pipeline logs in, downloads and cleans the data, compares treatment periods for each eye, and produces an interactive report. An MCP server, so agents can drive it, is next."
status: shipped
group: "Data to agents"
featured: true
order: 1
stack: "Python · Playwright · pytest · GitHub Actions"
repo: "https://github.com/eolus87/glaucoma_analysis"
demo: "https://eolus87.github.io/glaucoma_analysis/"
---

## Why it exists

The project helps a friend and their ophthalmologist get more out of the pressure data a home tonometer collects. The device records intra-ocular pressure several times a day, but the only way to the data is a vendor portal, and what comes out is not ready to analyse. The question that matters is simple: did the pressure change between treatment periods, in each eye? Answering it should not need a spreadsheet and an afternoon.

It started as a hobby project written by hand, and the design is the author's own. More recently much of the code and the tests have been written with Claude Code, following conventions set in advance. This is not a medical device: it visualises measurements and gives no diagnosis or advice. It was tested with the iCare HOME2 tonometer and its clinic portal, and it is independent of iCare and not affiliated with or endorsed by them.

## What it produces

One command logs in to the portal (or reads a file you drop in), cleans the data, and writes one folder per analysis: figures, cleaned CSVs and a single self-contained HTML report that opens offline. Everything below comes from the bundled **synthetic** dataset, with invented readings and fictional "Drug A" and "Drug B" treatments. No real patient data appears here.

![Weekly heatmap of synthetic pressure readings for one eye, with treatment events marked](../../assets/glaucoma/weekly_heatmap_left_eye_2025.png)

*Weekly heatmap: the distribution of readings in each week, with treatment events marked.*

![The interactive report comparing medication periods, with per-period statistics and trends](../../assets/glaucoma/report_medication_periods.png)

*The interactive report compares treatment periods side by side, with statistics and a trend line for each.*

You can open the real thing: the [live demo](https://eolus87.github.io/glaucoma_analysis/) is the report built from the synthetic data.

## What went wrong, and what guards it

This is the most useful part of the project. Each of these was found while preparing the code for someone else to run, and the main ones now have regression tests. Each guard was checked by putting its bug back and watching the tests fail.

| What was found | What was done |
| --- | --- |
| **Excluded days leaked into the report.** The "drop corrupted days" setting wasn't applied everywhere, and the report's interpolated grid invented values for days with no readings. | Cleaning happens once, up front, for every output. The grid covers only days with real readings. |
| **Midnight boundary.** An analysis ending "today" silently dropped today's readings, because dates compare at midnight. | "Today" now means the end of today. |
| **Bad configuration** reached the pipeline. Even impossible dates such as 30 February passed the format check. | The config is validated at startup, with parsed calendar dates, and the error names the offending key. |
| **Personal values in code.** Early versions hardcoded paths, thresholds and dates. | They moved into a validated config with a documented example. |
| **Browser dependency.** A fresh machine failed at the download step until Playwright's browser was installed. | It's now an explicit step in the runbook. |

## The problem

- **No API.** The only way in is the portal, so a headless browser (Playwright) does the download.
- **Awkward export.** Semicolon-separated, both eyes in one row, posture and angle packed into one text field, and identifying columns that must never reach an output.
- **Imperfect readings.** Implausible values, days known to be corrupted, irregular timing.
- **Sensitive data.** Credentials live in git-ignored files, real data stays outside the repository, and the public examples are synthetic.
- **Someone else has to run it.** The operator edits a config file and never the code.

## How it fits together

<ol class="flow">
  <li><span>01</span>Portal export<br>download or drop-in CSV</li>
  <li><span>02</span>Config + checks<br>validated at startup</li>
  <li><span>03</span>Clean once<br>parse, split eyes, limits</li>
  <li><span>04</span>Figures + report<br>PNGs and one HTML file</li>
</ol>

## Design choices

- **Everything is configuration.** Thresholds, periods, annotations and excluded days are data, not code.
- **One cleaning step.** Filtering happens once, so every figure and the report see the same data.
- **A self-contained report.** One HTML file with the plotting library embedded. It can be emailed and opened without internet.
- **Synthetic data in the repository.** A small generator produces readings with deliberate glitches and one corrupted day, so the cleaning rules have something to catch and CI runs without credentials.
- **Tests for the bugs that actually happened**, and a method for trusting them: before restructuring, the outputs were saved and compared byte for byte after each refactor.

Longer reasoning, including what was deliberately *not* built, is in the [discovery note](https://github.com/eolus87/glaucoma_analysis/blob/main/docs/discovery-note.md).

## Limits, and what's next

- It is tested with one device and one portal. Another device needs a new parser and a new download step.
- The download is the fragile part: it depends on the portal's page structure and can't be tested in CI because it needs real credentials. The analysis is covered by tests.
- The report gives descriptive statistics and a trend with a confidence interval. It runs no significance test between periods.
- **Next: an MCP server** that lets an agent drive the pipeline, which makes it the first tool in a larger design (see [HPanel](../hpanel/)).
