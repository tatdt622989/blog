---
title: "Cursor Is Now Grok Build: Do Old Plans Still Work? New Pricing, Claude Billing, and OpenAI Models"
date: 2026-12-10 01:30:00
updated: 2026-12-10 01:30:00
description: "Cursor is now Grok Build. Legacy plans still work; new X Subscription plans bill Claude and GPT at API prices. New pricing and whether to switch."
permalink: 2026/12/10/cursor-renamed-grok-build-plans-pricing/
translation_key: cursor-renamed-grok-build-plans-pricing
translations:
  zh-TW: /2026/12/10/Cursor-改名-Grok-Build/
  zh-CN: /zh-cn/2026/12/10/cursor-renamed-grok-build-plans-pricing/
categories:
  - AI Tools
tags:
  - AI
  - Cursor
  - Grok
  - AI Agent
  - Developer Tools
  - Indie Developer
---

![Flat vector illustration on a deep navy background: a white cursor-arrow app icon on the left turns, through a glowing arrow, into an icon with a rocket and a terminal prompt on the right, standing for Cursor becoming SpaceX's Grok Build](cover.jpg)

**Cursor was renamed Grok Build on November 30, 2026.** If you already pay for a plan, you don't need to do anything right now: legacy **Pro**, **Pro+**, and **Ultra** plans keep working, and Claude and GPT are still there. The button to watch is the upgrade prompt. The new **X Subscription** plans don't include third-party models such as Claude or GPT; you pay for them at API list price from prepaid credit, and **once you switch, you can't go back**.

<!--more-->

## What changed and what didn't

**Grok Build** started as xAI's terminal coding tool in May 2026, which we covered in [Grok 4.6 Powers Grok Build](/en/2026/08/13/grok-4-6-in-grok-build-long-running-workflows/). After SpaceX bought Cursor, it merged the two products under one brand: the Cursor desktop app is now called Grok Build, and the terminal **grok** command now runs Cursor's agent harness ([Wikipedia](https://en.wikipedia.org/wiki/Cursor_(company))).

| Item | After the rename |
| :--- | :--- |
| **Desktop app** | Renamed from Cursor to Grok Build; existing features stay |
| **Terminal tool** | The **grok** command, now on Cursor's agent harness |
| **Agents Window** | Rewritten and in open beta; the company says it is 3x more responsive ([Let's Data Science](https://letsdatascience.com/blog/cursor-is-now-grok-build-openai-models-on-a-countdown)) |
| **Legacy paid plans** | Keep working; no forced migration |
| **New users** | Only The X Subscription, which bundles Grok, Grok Build, and X |
| **Claude, GPT, Gemini** | Still available; billed separately on new plans |
| **Slack, Microsoft Teams** | Mention **@Build** from December 7 |
| **GitHub PRs** | Still **@cursor** |

## From acquisition to rename: an eight-month timeline

The rename didn't come out of nowhere. It took eight months from the day SpaceX secured the right to buy:

- **April 21**: SpaceX secured the right to buy Cursor later in the year for $60 billion, or pay $10 billion for joint work instead.
- **June 16**: SpaceX chose to buy, in an all-stock deal.
- **August 14**: The deal closed. Shares of Anysphere, Cursor's maker, converted into about 389 million SpaceX Class A shares, worth about $60 billion at the 7-day average price before closing ([Wikipedia](https://en.wikipedia.org/wiki/Cursor_(company))). The [Cursor blog](https://cursor.com/blog) announced the acquisition the same day.
- **August 28**: OpenAI said it planned to stop providing its models to Cursor, with a proposed shutoff on November 12.
- **November 12**: OpenAI extended access temporarily, with no new end date.
- **November 30**: The Cursor app became Grok Build.
- **December 2**: OpenAI and SpaceX reached a new agreement that keeps GPT models in Grok Build.
- **December 7**: Slack and Microsoft Teams switched to **@Build** for calling the agent.

## Do legacy plans still work? Yes, and nobody forces you off them

Grok Build's docs now call the original Cursor plans "legacy plans" and say they **keep working as they are** ([official docs](https://docs.grok.com/build/agents-window/account/pricing/legacy-cursor-plans)):

| Legacy plan | Monthly price |
| :--- | :--- |
| **Hobby** | Free |
| **Start** | India only |
| **Pro** | $20 |
| **Pro+** | $60 |
| **Ultra** | $200 |
| **Teams Standard** | $40 per user |
| **Teams Premium** | $120 per user |

The same page says switching to The X Subscription is **optional and permanent**. Switching cancels your legacy plan with a prorated refund, and you can't return to it afterwards.

## The X Subscription pricing

New users sign up for **The X Subscription**, one subscription that covers Grok chat, Grok Build, and X ([official pricing](https://docs.grok.com/x-subscription/pricing)):

| Plan | Monthly | Yearly | Claude and GPT |
| :--- | :--- | :--- | :--- |
| **Free** | $0 | None | Not available |
| **Plus** | $8 | $80 | Not available |
| **Premium** | $30 | $300 | Available, billed separately |
| **Super** | $100 | $1,000 | Available, billed separately |
| **Ultra** | $200 | $2,000 | Available, billed separately |

Team plans are per seat: Premium $30, Super $100, and Ultra $200 per user. Enterprise is priced separately.

## The biggest change: Claude and GPT cost extra

The official [models and pricing page](https://docs.grok.com/build/agents-window/models-and-pricing) is blunt: **third-party models aren't included**. Premium and higher plans can use them, paid at API list price from prepaid credit. Free and Plus can't use them at all.

```chart
{
  "type": "bar",
  "title": "Grok Build third-party model list prices (per million tokens)",
  "subtitle": "On new plans, every request is charged at these rates from prepaid credit",
  "height": 340,
  "yPrefix": "$",
  "yMax": 50,
  "yStep": 10,
  "yLabel": "USD per million tokens",
  "showBarLabels": true,
  "legendPosition": "top",
  "labels": ["Claude Sonnet 5.5", "Claude Opus 5.5", "Gemini 3.1 Pro", "GPT-6 Sol", "GPT-6.2 Astra"],
  "datasets": [
    {
      "label": "Input",
      "data": [2, 4, 2, 2, 8],
      "color": "#0284c7",
      "labelColor": "#0369a1"
    },
    {
      "label": "Output",
      "data": [10, 20, 12, 10, 40],
      "color": "#f97316",
      "labelColor": "#c2410c"
    }
  ]
}
```

Team and Enterprise plans pay an extra **$0.25 per million tokens** on top of these prices.

A quick example: a month of Claude Sonnet 5.5 with 20 million input tokens and 2 million output tokens costs $40 + $20 = **$60** at standard rates. Add the $30 Premium fee and you're at **$90 a month**. Premium already costs $10 more than legacy Pro, and Claude usage comes on top, so **if Claude or GPT is your main model, stay on your legacy plan for now**.

## OpenAI models: nearly pulled, then kept on December 2

Two weeks after the deal closed, OpenAI said on August 28 that it planned to stop providing models to Cursor, with a proposed shutoff on November 12, and that it would not provide future models. On November 12, OpenAI extended access temporarily without a new end date.

On December 2, OpenAI updated the same post: it reached a new agreement with SpaceX that **keeps OpenAI models available in Grok Build** and will expand access to Astra models to more developers and businesses ([OpenAI's post](https://openai.com/index/our-decision-on-cursor-following-its-acquisition-by-spacex/)). OpenAI says the agreement puts stronger protections around how its models and their outputs can be used, but it hasn't published the term or the financial details.

If you code with GPT, you don't need to switch tools any time soon. The agreement has no published end date, though, so teams that rely heavily on GPT should keep a fallback such as Codex ready.

## Should you switch to the new plans?

```mermaid
flowchart TD
    classDef plan fill:#e0f2fe,stroke:#0284c7,stroke-width:2px,color:#0f172a;
    classDef gate fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#78350f;
    classDef review fill:#ffedd5,stroke:#ea580c,stroke-width:2px,color:#7c2d12;
    classDef done fill:#059669,stroke:#047857,stroke-width:2px,color:#ffffff;

    Q1["Do you have a paid Cursor plan now?"]:::gate
    Q2["Is Claude or GPT your main coding model?"]:::gate
    A1["Stay on your legacy plan"]:::done
    A2["Consider Premium or higher (no way back)"]:::review
    N1["New sign-ups get The X Subscription"]:::plan
    Q3["Do you need Claude or GPT?"]:::gate
    A3["Premium at $30 plus prepaid credit"]:::review
    A4["Try Grok models on Plus at $8"]:::done

    Q1 -->|Yes| Q2
    Q2 -->|Yes| A1
    Q2 -->|Mostly Grok models, and you want X and Grok| A2
    Q1 -->|No| N1
    N1 --> Q3
    Q3 -->|Yes| A3
    Q3 -->|No| A4
```

## Four things current users should do now

1. **Don't click upgrade yet**: switching to The X Subscription is permanent, and your legacy plan is cancelled for good. When the upgrade prompt shows up, check which models you actually use first.
2. **Tell your team to mention @Build**: from December 7, Slack and Microsoft Teams need **@Build** to start the agent, while GitHub PRs still use **@cursor**. Usage is billed to the teammate who gives the instruction ([official changelog](https://cursor.com/changelog/multiplayer-slack)).
3. **Admins, check privacy settings**: the company has a new parent, so it's worth reviewing the data policy again. Teams and Enterprise can enforce **Privacy Mode** across the whole organization, and Enterprise adds US-only data residency and a HIPAA BAA.
4. **Keep a fallback**: if Claude or GPT is your main model, read [Claude Code vs Codex vs Cursor](/en/2026/05/06/claude-code-vs-codex-vs-cursor/) and [AI coding subscriptions compared](/en/2026/09/14/ai-coding-tools-subscription-comparison/) so you know what switching tools would cost.

The rename itself barely affects existing users: the app still opens and your plan still works. What really changed is billing: usage included in the new plans doesn't cover third-party models, so Claude and GPT become paid extras. As long as you don't rush the upgrade, you can wait until the new plans' real usage and pricing are clearer. To compare how much usage each subscription actually gets you, see [How to buy AI subscriptions for the best value](/en/2026/09/17/how-to-buy-ai-subscriptions-best-value/).
