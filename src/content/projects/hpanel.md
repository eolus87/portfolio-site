---
title: "HPanel: a personal health knowledge base with agents"
summary: "A design for an open, local-first framework that gathers your health data into one database and has expert agents read it. A records explainer, researcher and insider, not a doctor."
status: in-design
group: "Data to agents"
featured: true
order: 3
stack: "FHIR-style data · multi-agent design · evals (planned)"
---

## Where this stands

HPanel is a design, and nothing technical is built yet. It is shown here because the thinking is the point at this stage, and because the first tool it will call, the [glaucoma pipeline](../glaucoma-pipeline/), already exists. Anything public from this project uses synthetic data only.

## The idea

Most of us record more about our health than ever: records, medications, results, sleep, wearable data. It sits in separate places and nobody looks at it together. HPanel is a framework to bring it into one database you own, have agents read it thoroughly, and have others keep watch on new research. Think of it in the spirit of Home Assistant for the smart home: a small stable core, with data sources and experts added as plug-ins.

## Four layers

<ol class="flow flow--stack">
  <li><span>01</span><strong>Your health database.</strong> One standard database of records, results, medications and wearable data, in standard health formats such as FHIR, so it is portable. Every entry links back to its source document.</li>
  <li><span>02</span><strong>Populators.</strong> Connectors that fill the database: medical PDFs, lab exports, health platforms. The glaucoma pipeline is the first. Wearable and health-platform connectors (Google Health, Ultrahuman) are under consideration.</li>
  <li><span>03</span><strong>Insiders.</strong> Agents that read the database, each from its own angle, acting as a pattern detective. For example, noticing that sleep dropped after a medication change, and presenting it as "possible link, here is how to test it".</li>
  <li><span>04</span><strong>Researchers.</strong> Agents that watch new research and treatments, grade the evidence, and filter out hype before passing anything to the insiders.</li>
</ol>

## Principles

- **The user owns the data.** Local-first. You decide what goes where and can export everything.
- **Show the working.** Every insight links to its data and sources and says how confident it is.
- **Work with doctors, not around them.** The aim is better conversations with clinicians.
- **Honest labels.** Plain warnings when evidence is weak or a claim is hype.

## What it is not

It is not a doctor. It does not diagnose, prescribe or replace clinical care, and it is not a symptom checker. In its public form it explains, tracks and informs.

## An interesting design problem

If several agents read the same data, how do you stop them copying each other? The insiders should form independent opinions, with the disagreements visible. That can be tested with evaluations once there is a first vertical slice.

## Next

A specification for a first phase, then one vertical slice on synthetic data, with the glaucoma pipeline as the first tool the agent calls.
