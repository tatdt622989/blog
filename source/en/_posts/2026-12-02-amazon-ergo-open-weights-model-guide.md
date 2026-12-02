---
title: "Amazon Ergo Explained: 1.1T Open-Weights MoE, 2,200 tok/s Trainium3SR & Coding Benchmarks"
date: 2026-12-02 10:00:00
updated: 2026-12-02 10:00:00
description: "Amazon Ergo explained: 1.1T/55B open-weights MoE, 1M context, 2,200 tok/s Trainium3SR decode, DeepSWE coding benchmarks, $0.03 cache pricing, and license rules."
permalink: 2026/12/02/amazon-ergo-open-weights-model-guide/
translation_key: amazon-ergo-open-weights-model-guide
translations:
  zh-TW: /2026/12/02/Amazon-Ergo-深入淺出解析/
  zh-CN: /zh-cn/2026/12/02/amazon-ergo-open-weights-model-guide/
categories:
  - AI Tools
tags:
  - AI
  - AI Agent
  - LLM
  - Software Engineering
  - Developer Tools
  - Indie Developer
---

![Modern flat editorial vector illustration on a deep navy background showing a luminous modular polyhedron neural cube with amber-orange and electric-cyan data streams flowing into a sleek microchip wafer and geometric code brackets, representing Amazon Ergo and Trainium3SR hardware acceleration](cover.jpg)

On December 1, 2026, at **AWS re:Invent 2026**, Amazon dropped a release that immediately grabbed the attention of software engineers everywhere: **Amazon Ergo**, the company's first frontier **open-weights foundation model** built by **Amazon Frontier Model Research (FMR)**. If you dismiss it as just another cloud provider's me-too LLM, you will miss what actually makes this launch dangerous.

In one plain sentence, here is what **Amazon Ergo** really is: **it is not a generalist chatbot built for creative writing; it is a purpose-built engine for enterprise coding agents and long-horizon software workflows, combining a 1.1-trillion-parameter open-weights model, custom SRAM decode silicon, and 97%-off cached input pricing.** In this guide, we skip the academic jargon and walk cleanly through how the architecture works, why Trainium3SR hits 2,200 output tokens per second, where Ergo wins and loses in real coding benchmarks, and what license traps to check before shipping it to production.

<!--more-->

## Amazon Ergo at a Glance: Specs and Strategic Positioning

Until now, AWS's in-house foundation model story mostly revolved around the budget-friendly **Amazon Nova** family, while serious coding workloads still flowed to Anthropic or OpenAI. **Amazon Ergo** flips that script. Amazon has released full open-weights checkpoints on [Hugging Face (Amazon-FMR/Ergo)](https://huggingface.co/Amazon-FMR/Ergo) alongside managed enterprise inference on [Amazon Bedrock](https://aws.amazon.com/bedrock/).

Here are the verified launch specs in one place:

| Specification | Amazon Ergo Details |
| :--- | :--- |
| **Team & Focus** | Amazon Frontier Model Research (FMR); built for software engineering and agentic loops |
| **Architecture** | Mixture-of-Experts (MoE) Transformer, 64 layers (1 initial Dense + 63 MoE layers) |
| **Parameter Count** | **1.1 trillion total parameters**, **55 billion active parameters** per token |
| **Context & Output** | Native **1M token (1,048,576)** context window; up to **131,072** output tokens |
| **Bedrock Speed** | Standard (Trainium3): **>400 output tok/s**; Turbo Preview (Trainium3SR): up to **2,200 tok/s** |
| **Bedrock Pricing** | **$1.00 / 1M input**, **$0.03 / 1M cached input**, **$3.00 / 1M output** |
| **Open-Weights Checkpoints** | MXFP4 (~626 GB), MXFP8 (~1.17 TB), BF16 (~2.22 TB), plus 3B draft model |
| **License** | **Amazon Ergo Open-Weights License** (free for internal/product use; $20M MaaS revenue cap) |

Two things jump off the page right away: **flagship-scale capacity (1.1T parameters, 1M context) paired with ultra-fast throughput and tiny cached-context bills**. That combination comes from two deliberate engineering choices.

## Inside the Architecture: How 1.1T Parameters Run at 55B Compute Cost

When developers hear "1.1 trillion parameters," the instinctive reaction is that inference must crawl.

An easy way to picture **Amazon Ergo** is a **major teaching hospital**. On paper, the hospital employs **256 top specialists** (routed experts) plus **1 always-on chief generalist** (the shared expert). When a single patient chart (one token) arrives, the triage desk (the MoE router) does not summon all 257 doctors into one room. Instead, it instantly pulls in the **8 most relevant specialists** plus the shared generalist.

Under the hood, Ergo pairs three smart design decisions to keep latency and memory in check:

1. **Highly Sparse MoE (8 of 256 Routed + 1 Shared Expert)**: Across 64 transformer layers (1 dense layer followed by 63 MoE layers), each routed expert uses a non-gated **ReLU-squared** activation with per-expert output RMSNorm. You get the broad knowledge capacity of 1.1T parameters while paying compute on only **55B parameters (~5%)** per token.
2. **Hybrid Sliding-Window Attention for Native 1M Context**: Running full global attention across 1 million tokens on every layer would blow up KV cache memory. Ergo uses **Grouped-Query Attention (GQA: 64 query heads, 8 KV heads)** and splits its 64 layers into **48 local sliding-window layers** interleaved with **16 global attention layers**, preserving cross-file reasoning across giant repositories without crushing memory.
3. **Companion 3B Speculative Decoding Model**: Amazon also released `Amazon-FMR/Ergo-dspark`, a lightweight 3B draft network designed to speculate upcoming token sequences that the main model verifies in parallel, squeezing even more throughput out of long coding generations.

```mermaid
flowchart TD
    classDef plan fill:#e0f2fe,stroke:#0284c7,stroke-width:2px,color:#0f172a;
    classDef gate fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#78350f;
    classDef dev fill:#ede9fe,stroke:#7c3aed,stroke-width:2px,color:#3b0764;
    classDef test fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#14532d;
    classDef done fill:#059669,stroke:#047857,stroke-width:2px,color:#ffffff;

    In(["1. Task & Codebase Input<br>Up to 1M Native Context"]):::plan
    Prefill["2. Prefill on Trainium3<br>Compute-heavy prompt ingestion & KV Cache build"]:::dev
    Attn["3. Hybrid Attention Stack<br>48 Local Sliding-Window + 16 Global Layers"]:::dev
    Router["4. MoE Routing Gate<br>Activates 8 of 256 Experts + 1 Shared Expert<br>55B Active Parameters per Token"]:::gate
    Decode["5. Decode on Trainium3SR<br>Weights resident on-chip in ultra-fast SRAM"]:::test
    Out(["6. High-Speed Code & Tool Output<br>400+ tok/s Standard | 2,200 tok/s Turbo Preview"]):::done

    In --> Prefill
    Prefill --> Attn
    Attn --> Router
    Router --> Decode
    Decode --> Out
```

## How Does It Hit 2,200 Tokens/sec? Trainium3SR Disaggregated Decode Explained

For systems engineers, the real headline at re:Invent was how **Amazon Ergo** was co-designed with AWS's custom **Trainium3** and **Trainium3SR** silicon stack. Standard GPUs typically output 80–150 tokens/sec on a 55B-active MoE model. Ergo already runs above **400 output tokens/sec** on standard **Trainium3**—and jumps roughly 5x to **2,200 tokens/sec** in **Turbo mode (limited preview)**.

To understand why, remember that LLM inference has two completely different bottlenecks:

- **Prefill (Reading the Exam)**: Ingesting your entire repo context and building the KV cache happens in parallel. It is **compute-bound**.
- **Decode (Writing the Answer)**: Generating output happens one token at a time. For every single token emitted, the chip has to stream the active model weights out of external High-Bandwidth Memory (HBM). Most of the compute cores sit idle waiting for memory transfers—the infamous **Memory Wall**.

Instead of forcing one chip to compromise on both workloads, AWS built **Disaggregated Prefill and Decode**:

- **Trainium3** (3nm) handles the compute-heavy **prefill** stage.
- **Trainium3SR**, a dedicated companion chip packed with massive on-chip **SRAM**, takes over **decode**. Keeping weights permanently resident in on-chip SRAM bypasses external HBM latency altogether.

If you are just chatting with an AI, 100 tok/s versus 2,200 tok/s barely matters—humans cannot read that fast anyway. But in an **autonomous coding agent loop** (editing 15 files, running tests, parsing stack traces, patching errors across 25 tool turns), shrinking a 3-minute wait down to 15 seconds completely changes how developers interact with AI.

## Honest Benchmark Breakdown: Where Amazon Ergo Wins and Where It Trails

Launch announcements always spotlight flattering bars. Putting public and internal evaluations side by side against the top international open-weights rival (**Kimi K3.1 Pro**) and leading closed flagships (**Claude Opus 5.5**—see our earlier [Claude Opus 5.5 benchmark and pricing review](/en/2026/09/23/claude-opus-5-5-launch-benchmarks-pricing/)—and **GPT-6 Astra**) gives a much clearer picture:

| Benchmark | What It Tests | Amazon Ergo (Open) | Kimi K3.1 Pro (Open) | Claude Opus 5.5 (Closed) | GPT-6 Astra (Closed) |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **DeepSWE** (Public) | Real-world software issue resolution (pass@1) | **74.2%** | **77.9%** | 71.3% | 71.2% |
| **FrontierSWE v2** (Public) | Hard multi-file repository engineering | **31.5%** | 29.3% | 62.3% | **65.5%** |
| **Terminal-Bench 4.0** (Public) | CLI execution, DevOps, system debugging | 46.2% | 63.3% | **65.2%** | 58.3% |
| **FMR-Bench AI SWE** (Internal) | Enterprise coding & chip design tasks | **65.4%** | 58.6% | **85.3%** | 80.8% |

Three practical takeaways stand out immediately:

1. **Undisputed #1 U.S. Open-Weights Coding Model**: If enterprise compliance or data-sovereignty policies restrict your team to U.S.-origin open-weights models, **Amazon Ergo** sits comfortably at the top. It even edges past Claude Opus 5.5 and GPT-6 Astra on **DeepSWE (74.2%)**, and leads all open-weights models—including Kimi K3.1 Pro and GLM 5.3—on **FrontierSWE v2 (31.5%)**.
2. **Clear Weakness on Heavy Terminal/DevOps Workloads**: On **Terminal-Bench 4.0**, Ergo's **46.2%** trails Kimi K3.1 Pro (63.3%) and Claude Opus 5.5 (65.2%) by a wide margin (and similarly trails on Terminal-Bench Science 0.1 at 21.3% vs. 35.7%). If your agents spend all day exploring Linux shells and complex Ops pipelines, test carefully before switching.
3. **Closed Flagships Still Hold the Ceiling—But Ergo Redefines the Pareto Frontier**: On ultra-hard multi-file architecture problems (**FrontierSWE v2**), closed giants still double open-weights scores (~62–65% vs. 31.5%). Yet as we discussed in our [Artificial Analysis model selection guide](/en/2026/08/17/artificial-analysis-definitive-guide-llm-selection/), real engineering budgets live on the quality-speed-cost curve. Delivering 74%-tier everyday bug-fixing at a fraction of flagship cost and multiple times the speed is what makes always-on coding agents financially viable.

## Pricing and License Fine Print: Check These Two Details First

### 1. The $0.03 Cached Input Pricing Weapon

On **Amazon Bedrock**, Ergo's pricing is squarely aimed at multi-turn agent loops:

- **Input**: **$1.00 per 1M tokens**
- **Cached Input**: **$0.03 per 1M tokens** (97% discount)
- **Output**: **$3.00 per 1M tokens**

In modern coding harnesses like **Claude Code**, **Codex**, **OpenCode**, or **Kiro**, the bulk of your spend is never the few hundred lines of generated code—it is resending massive system prompts, repository context, and conversation history on every single turn. Dropping cached reads to **$0.03/M** cuts real-world agent session costs dramatically.

### 2. It Is Open-Weights, Not Apache 2.0

Before your legal team rubber-stamps self-hosting, note the exact boundaries of the **Amazon Ergo Open-Weights License**:

- **Free for Internal & Product Commercial Use**: You can run, modify, fine-tune, and embed Ergo inside your own commercial applications or internal tools at zero licensing fee.
- **$20M MaaS Revenue Cap**: If you operate a **Model-as-a-Service business** (exposing hosted API endpoints where third parties control inputs and receive outputs) and your aggregate gross revenue exceeds **$20,000,000 USD** over a consecutive 12-month period, you must sign a separate commercial agreement with Amazon.
- **Safety Clauses**: Intentionally stripping safety guardrails or reverse-engineering the training dataset is explicitly prohibited.

In practice, 99% of product companies, startups, and indie developers will never hit that clause—it exists specifically to stop rival API clouds from reselling raw Ergo endpoints at scale.

## How to Try Amazon Ergo Today: Bedrock API vs. Self-Hosting

You have three practical ways to start using **Amazon Ergo**:

### Option 1: Amazon Bedrock (Fastest Setup, Enterprise Protections)

Calling Ergo on Bedrock automatically gives you **zero data retention**, **zero operator access**, and **AWS IP indemnity**. One quick gotcha: **there is no unversioned `amazon.ergo` model ID**. You must use the versioned Cross-Region Inference Profile IDs:

- US Cross-Region Profile: `us.amazon.ergo-1.0`
- Global Cross-Region Profile: `global.amazon.ergo-1.0`

A minimal Python `boto3` call using the unified `converse` API looks like this:

```python
import boto3

client = boto3.client("bedrock-runtime", region_name="us-east-1")

response = client.converse(
    modelId="us.amazon.ergo-1.0",
    messages=[
        {
            "role": "user",
            "content": [{"text": "Review this TypeScript function for memory leaks and propose a clean refactor."}],
        }
    ],
    inferenceConfig={"maxTokens": 2048, "temperature": 0.2},
)

print(response["output"]["message"]["content"][0]["text"])
```

### Option 2: Plug Into Your Existing Coding Agent Harness

Amazon built Ergo to slot smoothly into modern agent workflows including **Claude Code**, **Codex**, **OpenCode**, and **Kiro**. If you are still deciding on your day-to-day AI editor stack or subscription budget, check out our [Claude Code vs Codex vs Cursor comparison](/en/2026/05/06/claude-code-vs-codex-vs-cursor/) and [Command Code pricing analysis](/en/2026/11/26/command-code-go-goat-moat-pricing-analysis/).

### Option 3: Self-Host or Fine-Tune from Hugging Face

Teams needing strict air-gapped or private-VPC deployment can pull checkpoints straight from [Amazon-FMR/Ergo on Hugging Face](https://huggingface.co/Amazon-FMR/Ergo), with day-one support in **vLLM** and **SGLang**, plus turnkey fine-tuning recipes on **Amazon SageMaker AI**. Three precision tiers are available:

- **MXFP4 (`Amazon-FMR/Ergo`)**: ~**626 GB** (routed experts quantized to MXFP4; best balance for self-hosted inference)
- **MXFP8 (`Amazon-FMR/Ergo-mxfp8`)**: ~**1.17 TB**
- **BF16 (`Amazon-FMR/Ergo-bf16`)**: ~**2.22 TB** (full precision for research and heavy fine-tuning)

Clearly, this is multi-GPU cluster territory rather than a local desktop experiment—for indie developers and lean teams, **Bedrock pay-as-you-go** is far cheaper than renting dedicated hardware.

## Practical Routing Advice: Who Should Switch Now?

Rather than doing an all-or-nothing migration, the smartest move is tiered model routing:

| Team / Workload | Recommended Strategy | Why |
| :--- | :--- | :--- |
| **Compliance-heavy enterprise engineering** | **Adopt & pilot immediately** | U.S. open-weights pedigree plus Bedrock zero-retention and IP indemnity clears security review fast |
| **High-volume coding agents, CI fixes & PR reviews** | **Use as primary execution engine** | 400–2,200 tok/s speed and $0.03 cached input slash both wall-clock wait time and monthly bills |
| **Zero-to-one complex repo architecture** | **Plan with closed flagship, execute with Ergo** | Claude Opus 5.5 and GPT-6 Astra still lead FrontierSWE v2; let them write specs and let Ergo grind implementation |
| **Heavy Linux / DevOps terminal automation** | **Benchmark before migrating** | Terminal-Bench 4.0 (46.2%) lags behind top rivals; validate on your real shell scripts first |

The bigger takeaway from **Amazon Ergo** is how clearly the AI battleground has shifted at the end of 2026. Winning enterprise developers is no longer just about eking out two extra points on a leaderboard—it is about **co-designing sparse models, custom SRAM decode silicon, and aggressive cache pricing so autonomous coding agents feel instantaneous and stay within budget**. Even if Claude or GPT stays your top-tier architect, adding `us.amazon.ergo-1.0` to your routing stack for high-frequency, context-heavy coding loops is well worth testing today.
