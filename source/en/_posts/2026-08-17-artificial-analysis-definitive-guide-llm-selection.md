---
title: "Artificial Analysis Intelligence Index v5.1: What Changed and How to Read It"
description: "Artificial Analysis Intelligence Index v5.1 launched Dec 18, 2026. See what changed, why old scores don't compare, and how to weigh score and cost."
permalink: 2026/08/17/artificial-analysis-definitive-guide-llm-selection/
translation_key: artificial-analysis-definitive-guide-llm-selection
translations:
  zh-TW: /2026/08/17/選模型別再憑感覺！Artificial-Analysis-完整指南：從品質、速度到成本，情境化挑出最適合你的-AI/
  zh-CN: /zh-cn/2026/08/17/artificial-analysis-definitive-guide-llm-selection/
categories:
  - AI Technology
tags:
  - AI
  - LLM
  - Artificial Analysis
  - Software Engineering
date: 2026-08-17 14:13:06
updated: 2026-12-22 08:00:00
---

![Artificial Analysis Independent Benchmarking Platform Cover](cover.jpg)

**The Artificial Analysis Intelligence Index is now on v5.1, released 2026-12-18. Scores from different versions cannot be compared directly.** If a model's score dropped, check the version first: Claude Fable 5.2 (max) scores 65 on v5.0.2 and 62 on v5.1. Same model, same setting, different tests. Artificial Analysis says v5.1 scores run [about 3 points lower on average than v5.0.2](https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index). Source: [official v5.1 announcement](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1). Updated and checked: 2026-12-22.

[Artificial Analysis](https://artificialanalysis.ai/) is an independent benchmarking site that puts LLMs through the same evaluations and API speed tests to show how smart, how fast, and how expensive each one is. To pick a model, decide the lowest score you can accept, then take the setting with the lowest cost per task that clears it.

<!--more-->

## What Changed From v4.3 to v5.1: Version Comparison

| Version (checked 2026-12-22) | Released | What changed in the evaluations | Effect on scores | Official link |
|------|------|------|------|------|
| **v5.1 (current)** | 2026-12-18 | 3 of 9 evaluations changed; the other 6 are unchanged. FrontierPhysics replaced CritPt v2 (Hard Subset) at the same 10% weight; AutomationBench-AA v1.0.6 → v1.5; GDP.pdf v1.0 → v1.1 | About 3 points lower on average than v5.0.2, mainly because of FrontierPhysics | [v5.1 announcement](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1) |
| **v5.0.2** | November to December 2026, exact date unknown | Terminal-Bench 4.0 → 4.1, a verifier-only change with existing outputs regraded; existing FrontierCode-AA 2.0 results regraded | Unknown | [Methodology version history](https://artificialanalysis.ai/methodology/intelligence-benchmarking) |
| **v5.0.1** | November 2026, exact date unknown | More robust CritPt v2 grader, with that result recalculated for every model | Unknown | [Methodology version history](https://artificialanalysis.ai/methodology/intelligence-benchmarking) |
| **v5** | 2026-10-27 | 2 added: FrontierCode 2.0, Terminal-Bench-Science. 3 upgraded: HLE → HLE-Diamond, CritPt → CritPt v2 Hard Subset, AA-Omniscience → v1.1. 3 removed: GDPval-AA v2.1, SciCode, AA-LCR v1.1. All four categories now weigh 25% each | Unknown | [v5 announcement](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5) |
| **v4.3.2** | September to October 2026, exact date unknown | GDPval-AA v2.1 and AA-Briefcase v1.1 moved to Crowd-BT scoring | Unknown | [Methodology version history](https://artificialanalysis.ai/methodology/intelligence-benchmarking) |
| **v4.3.1** | September 2026, exact date unknown | New judge models for AA-Briefcase and GDPval-AA v2 | Unknown | [Methodology version history](https://artificialanalysis.ai/methodology/intelligence-benchmarking) |
| **v4.3** | 2026-09-07 | AutomationBench-AA replaced τ³-Banking at 5%; Terminal-Bench 2.1 → 4.0 at 10%. 10 evaluations in total | Unknown | [v4.3 announcement](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v4-3) |

Source: Artificial Analysis. "Unknown" means I have not found an official date or figure. CritPt v2 no longer counts toward the index, but the full 70-problem version is still a standalone evaluation on the site.

Here is how the same model at the same setting scored across versions:

- **Claude Fable 5.2 (max):** 65 on v5.0.2, 62 on v5.1. [Pricing and benchmarks](/en/2026/11/10/claude-fable-5-2-pricing-benchmarks-analysis/)
- **GPT-6.3 Astra (max):** [64 on v5.0.2](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence), 61 on v5.1.
- **Claude Opus 5.5 (max):** [58 on v4.3.2, 58 on v5, 55 on v5.1](https://artificialanalysis.ai/models/comparisons/claude-opus-5-5-vs-gpt-6-sol). The matching 58s are a coincidence; those versions are not comparable either. [Launch analysis](/en/2026/09/23/claude-opus-5-5-launch-benchmarks-pricing/)
- **GPT-6 Sol (max):** [48 on v4.3.2, 44 on v5.0.2](https://artificialanalysis.ai/models/gpt-6-sol), unknown on v5.1. [Scores and selection guide](/en/2026/09/23/gpt-6-sol-luna-pricing-aa-review/)
- **Gemini 4 Carbon (high):** 60 on v5.0.1, [55 on v5.1](https://artificialanalysis.ai/models/gemini-4-carbon). [Launch review](/en/2026/11/11/gemini-4-carbon-launch-benchmarks-pricing/)

The 3-point drop is an average. Do not subtract it from another model's old score to guess its v5.1 result. Look up both models on the same version instead.

## v5.1 Scores: Opus 5.6, Fable 5.2, and GPT-6.3 Astra

| Model | Reasoning effort | v5.1 score (checked 2026-12-22) | v5.1 cost per task | Official page |
|------|------|------|------|------|
| **Claude Opus 5.6** | max | **65** | US$11.56 | [Model page](https://artificialanalysis.ai/models/claude-opus-5-6) |
| **Claude Fable 5.2** | max | **62** | US$32.63 | [Model page](https://artificialanalysis.ai/models/claude-fable-5-2) |
| **GPT-6.3 Astra** | max | **61** | US$8.06 | [Model page](https://artificialanalysis.ai/models/gpt-6-3-astra) |

Source: Artificial Analysis

On v5.1, Claude Opus 5.6 scores 3 points higher than Claude Fable 5.2 and 4 points higher than GPT-6.3 Astra. Fable 5.2 beats Astra by just 1 point at roughly 4 times the cost per task. The site shows whole numbers, so when the gap is 1 point, let cost decide.

This table covers three models at max effort. It is not the full ranking. For live standings, use [Leaderboards → Models](https://artificialanalysis.ai/leaderboards/models).

## How to Read Score, Cost per Task, and Reasoning Effort Together

**Set the lowest score you can accept, then pick the cheapest setting per task that meets it.** One model appears several times, once per reasoning effort (max, xhigh, low and so on), and both score and cost vary widely. Take the official v5.1 numbers for Claude Opus 5.6:

| Claude Opus 5.6 effort | v5.1 score (checked 2026-12-22) | v5.1 cost per task |
|------|------|------|
| max | 65 | US$11.56 |
| xhigh | 62 | US$3.48 |
| low | 59 | US$1.44 |

Source: [Claude Opus 5.6 on Artificial Analysis](https://artificialanalysis.ai/models/claude-opus-5-6), which also lists high and medium.

Max scores 6 points higher than low and costs about 8 times as much per task (11.56 ÷ 1.44). Among these three settings:

1. **Set your floor.** Look up the v5.1 score of a model you are already happy with and use that.
2. **Take the cheapest setting that clears it.** If 59 is enough, use low. If you need 62, use xhigh at about 30% of max's cost. Pay for max only if you truly need 65.
3. **Try it on your own work.** If the results fall short, move up one level.

Cost per task changes with the version too. Claude Fable 5.2 (max) costs US$26.54 per task on v5.0.2 and US$32.63 on v5.1. Always take the score and the cost from the same version.

## What Is the Artificial Analysis Intelligence Index? The 9 Evaluations in v5.1

The **Artificial Analysis Intelligence Index** is a weighted score built from 9 evaluations; higher is better. v5.1 groups them into four categories with these [official weights](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1):

| Category (25% each) | v5.1 evaluations and weights |
|------|------|
| Knowledge Work | AA-Briefcase v1.1 15%, AutomationBench-AA v1.5 5%, GDP.pdf v1.1 5% |
| Coding | FrontierCode-AA 2.0 15%, Terminal-Bench 4.1 10% |
| Science | Terminal-Bench-Science 0.1 15%, FrontierPhysics 10% |
| General | AA-Omniscience v1.1 15% (accuracy 10%, avoiding hallucination 5%), HLE-Diamond 10% |

A **lightbulb icon marks reasoning models**, which spend thinking tokens before answering. That adds to both cost and waiting time.

## How to Read Speed, Latency and Cost

The homepage screenshot below is from August 2026, when the index was on v4.1.1. Use it to find your way around the charts, not to compare its scores with v5.1.

![Artificial Analysis homepage highlights: Intelligence, Speed and Cost per Task (August 2026 screenshot, index v4.1.1)](01_homepage_highlights.jpg)

Definitions from the official [Performance Benchmarking methodology](https://artificialanalysis.ai/methodology/performance-benchmarking) and chart notes:

| Metric | Definition | Use it for |
|------|------|------|
| **Output Speed** (tokens/s) | Tokens per second received after the first chunk arrives | Long generations, streaming feel |
| **Latency / Time to First Token** | Seconds from sending the request to the first token | Live chat, autocomplete |
| **Time to First Answer Token** | Seconds to the first answer token, including a reasoning model's thinking time | Real wait time for reasoning models |
| **End-to-End Response Time** | Seconds to output 500 tokens, including latency and thinking time | Total wait per request |
| **Cost per Task** (USD) | Input, cache, reasoning and answer tokens priced for each evaluation, averaged per task, then weighted like the index | Real cost of getting work done |
| **Price** (USD per 1M tokens) | Cache-hit, input and output list prices, plus a Blended Price | Estimating your own bill |

Speed figures come from the model creator's first-party API, or the median across providers where there is none. Tests run 8 times a day and the site shows the **median (P50) over the past 72 hours**, so numbers move with peak hours and provider load.

**More effort means more waiting.** On the [official leaderboard](https://artificialanalysis.ai/leaderboards/models) on October 19, 2026, Claude Opus 5.5 (max) took 562.75 seconds to return its first chunk; (high) took 40.49. Max suits background batch and agent jobs, not interfaces that need an instant reply.

**Cost per Task beats list price.** A reasoning model with cheap per-token pricing can still cost more per task than a pricier model if it burns many thinking tokens. For totals, the Models page's **Cost to Run Artificial Analysis Intelligence Index** chart breaks the full run into output, reasoning and cache costs.

![Cost to Run Artificial Analysis Intelligence Index, stacked by output, reasoning and cache cost (August 2026 screenshot)](02_pareto_quality_cost.jpg)

## Using the Pareto Frontier to Find Value

The **Intelligence Index vs. Cost per Task** scatter plot on the Models page is the most useful chart for selection:

- The **Y-axis** is intelligence (higher is smarter); the **X-axis** is Cost per Task (further left is cheaper).
- The upper-left **Most attractive quadrant** is smart and cheap.
- The **Pareto line** connects models that are the smartest at their price or the cheapest at their score. Models on the line are the best option in their tier; models far below it are beaten by something both smarter and cheaper.

The same section has **Intelligence Index vs. Time per Task**, **vs. Output Speed** and **vs. End-to-End Response Time**. Read them the same way, with time instead of cost.

## What Pages Does Artificial Analysis Have?

Public pages are free to browse (a paid Premium tier also exists). For choosing an LLM, these matter most:

| Page | What it is for |
|------|------|
| [Models](https://artificialanalysis.ai/models) | Every chart: intelligence, token use, cost, speed, latency, end-to-end time, context window |
| [Leaderboards → Models](https://artificialanalysis.ai/leaderboards/models) | One table with Intelligence Index, Cost per Task, output speed and latency |
| [Coding Agents](https://artificialanalysis.ai/agents/coding-agents) | Coding Agent Index, time per task and cost per task |
| [Model Recommender](https://artificialanalysis.ai/models/recommend) | Weight intelligence, speed and cost with sliders to get recommendations |
| Leaderboards → Providers | Speed and price of the same open-weights model across cloud providers |
| Image, Video, Speech | Blind-vote arenas and leaderboards for media models |

For how it compares with LMArena, SWE-bench and other leaderboards, see [How to Read AI Model Leaderboards: LMArena, SWE-bench, LiveBench, and 12 Metrics That Matter](/en/2026/08/31/ai-model-leaderboards-benchmark-metrics/).

## Which Chart to Use for Your Use Case

| Use case | Look at | How to decide |
|------|------|------|
| Live chat, voice assistants, IDE autocomplete | **Latency**, **Output Speed** | Low time to first token, high speed, or a low reasoning setting |
| High-volume APIs, batch document work | **Intelligence Index vs. Cost per Task** | Cheapest model on the Pareto line that scores high enough |
| Coding agents (tools like Claude Code or Codex) | **Coding Agents** page | Score, time per task and cost per task together |
| Finance, legal, healthcare and other industries | **Capability Indexes** | The matching industry sub-index, not the overall score |
| Self-hosting or picking a provider for an open model | **Leaderboards → Providers** | Speed and price of one model across providers |
| Still unsure | **Model Recommender** | Recommendations from your weights |

![Artificial Analysis output speed bar chart and Time per Task chart (August 2026 screenshot)](03_speed_latency.jpg)

The **Coding Agents** page uses a separate index with its own version numbers. **Coding Agent Index v1.5** weights three benchmarks equally, averaging pass@1 over three attempts per task:

- **DeepSWE v1.1** (Datacurve): 113 real software engineering tasks
- **Terminal-Bench 4.0** (Laude Institute): 66 agentic terminal tasks
- **SWE-Atlas-QnA** (Scale AI): 124 technical Q&A tasks about codebases

The page also shows time per task, cost per task, token usage, and safety-refusal and reward-hacking rates. When scores differ by a few points, time and cost usually decide what is practical day to day. For tool-level differences, see [Claude Code vs Codex vs Cursor](/en/2026/05/06/claude-code-vs-codex-vs-cursor/).

![Artificial Analysis Coding Agent Benchmarks page (August 2026 screenshot, index v1.3 at the time)](04_coding_agents.jpg)

The **Model Recommender** is a 5-step flow: the first step sets the importance of Intelligence, Speed and Cost with sliders, and the last produces recommendations from those weights.

![Artificial Analysis Model Recommender priority sliders (August 2026 screenshot)](05_model_recommender.jpg)

## Limitations of Artificial Analysis

- **The overall score is an average.** In v5.1, coding and science make up half the index. If your workload is translation, support replies or classification, the overall rank may not reflect real performance.
- **Speed varies by provider and time of day.** A 72-hour median is good for comparison, not a promise of your production P95 latency.
- **Official price pages are the source of truth.** Check each vendor's pricing before committing, and factor in your own caching and batch discounts.
- **Test on your own data.** Artificial Analysis also offers **Optima** for building custom benchmarks from your own tasks, or you can run your top 2–3 candidates on 20–50 real examples.

## Common Questions

### Did the model get worse if its score dropped?

Not necessarily; check whether the index version changed first. A new version can bring new tests and new grading, so a lower number does not mean a weaker model.

### Can I compare v5 and v5.1 scores directly?

No. The two versions use different evaluations, so compare models on the same version.

### Should I just pick the highest score?

Not necessarily; it depends on your use case and the cost per task. Find the settings that score high enough, then take the cheapest one.

If you code on a monthly plan instead of the API, read the [AI coding subscription comparison](/en/2026/09/14/ai-coding-tools-subscription-comparison/) next.
