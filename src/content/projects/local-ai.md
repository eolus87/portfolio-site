---
title: "Local AI inference on a V100 workstation"
summary: "Building a local LLM endpoint from a workstation and a V100 GPU, and writing down everything that works and breaks along the way."
status: in-progress
group: "Local infrastructure"
featured: true
order: 2
stack: "Ubuntu · NVIDIA V100 · llama.cpp (planned)"
repo: "https://github.com/eolus87/local-ai"
---

## Where this stands

This project is at the start, and the page says so plainly. The workstation is set up with Ubuntu Server, and the V100 has arrived. There are no benchmarks yet. The repository is the working log, and results will go there and on this page as they exist.

## Why

The goal is to run a language model on hardware under one's own control and expose it as an endpoint, for agent projects, coding assistance and tools like Hermes. Running it locally matters for the same reason it matters in many real deployments: some data can't leave the building, and cost per task becomes a number you can actually measure.

## The setup

| Item | Detail |
| --- | --- |
| Machine | HP Z440 workstation |
| RAM | 64 GB |
| OS | Ubuntu Server 26.04 LTS |
| GPU | NVIDIA Tesla V100 (received) |

## Planned measurements

- Tokens per second for generation, by model and quantisation.
- Quality by quantisation, using an evaluation set rather than impressions.
- The effect of context length and of several users at once.
- Cost per task, local against hosted models.
- A "what broke" write-up, because the failures are the part worth reading.

## Expected difficulties

The V100 is an older (Volta) architecture. According to public reports, that means no BF16 or FP8 support and no native FlashAttention, and some inference engines have dropped it, so the starting point is likely llama.cpp with GGUF models. The card is also passively cooled and draws up to 250 W, so cooling and power are real concerns. Each of these will be checked against what actually happens.

## Following along

The [local-ai repository](https://github.com/eolus87/local-ai) holds the notes in the order they happen.
