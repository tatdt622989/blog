---
title: "Claude Duet Is Out of Preview: Availability, Plans, Usage Limits, Free Credits, and Approval Cards Explained"
date: 2026-12-11 03:30:00
updated: 2026-12-11 03:30:00
description: "Claude Duet left research preview on Dec 10: supported countries, plans, usage limits, the $500 weekly credit, and which actions need approval."
permalink: 2026/12/11/claude-duet-taiwan-availability-setup-guide/
translation_key: claude-duet-taiwan-availability-setup-guide
translations:
  zh-TW: /2026/12/11/Claude-Duet-台灣開放/
  zh-CN: /zh-cn/2026/12/11/claude-duet-taiwan-availability-setup-guide/
categories:
  - AI Tools
tags:
  - AI
  - Claude
  - Claude Duet
  - Anthropic
  - AI Agent
---

![Flat vector illustration on a navy background: a glowing orange AI assistant orb hands a morning brief card to a person holding coffee, with a cloud containing a small computer and two musical notes behind them, representing Claude Duet working proactively in the cloud](cover.jpg)

**Claude Duet left research preview on December 10, 2026, and the waitlist is gone.** If your Claude plan is billed in a supported country (Taiwan and Japan are both on the list) and you are on **Pro**, **Max**, **Ultra**, or **Team**, you can download the app or open **claude.ai/duet** today at no extra cost. The difference from regular Claude is that **Duet messages you first**: it sends a brief every morning, checks your inbox and calendar every few hours, and runs the work you hand it on its own cloud computer, so nothing stops when your laptop is closed.

<!--more-->

## What changed on December 10

Duet launched on October 21 as a research preview with a waitlist for paid subscribers in the United States. The [December 10 announcement](https://claude.com/resources/articles/claude-duet-waitlist-lifted) removed the waitlist and shipped a batch of new features:

| Item | October research preview | December release |
| :--- | :--- | :--- |
| **Availability** | United States, waitlist | 153 countries, no waitlist |
| **Plans** | Pro, Max, Ultra | Pro, Max, Ultra, Team |
| **Platforms** | iOS, Android, claude.ai | Adds a **Mac** app |
| **Connectors and plugins** | More than 6,000 | More than 15,000 |
| **How often it asks** | Before almost every step | About a third less often for email, calendar, and document work |
| **Task list** | One conversation thread | New **Tasks** tab for active, saved, and past tasks |
| **Claude Code** | Not available | Start a project or Claude Code session from Duet |
| **Your Mac** | Not available | Optional computer use, or read-only access to files you pick |

## Where it works and which plans include it

The [Help Center](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) lists 153 countries. **Taiwan and Japan are included**; Hong Kong is not, and the EEA, the UK, and Switzerland are still pending. Access depends on **the country where your paid plan is billed**, not where you happen to be.

| Plan | Duet access | Model |
| :--- | :--- | :--- |
| **Free** | No | None |
| **Pro** | Yes, no extra cost | Claude Opus 5.5 only |
| **Max, Ultra** | Yes, no extra cost | Opus 5.5 by default; can switch to Claude Fable 5.2 or change effort |
| **Team** | Yes; turns on automatically on December 17 unless the owner decides otherwise | Standard seats use Opus 5.5; most Premium seats can switch |
| **Enterprise** | Private beta through sales | Per contract |

For the difference between the two models, see [Claude Opus 5.5 launch](/en/2026/09/23/claude-opus-5-5-launch-benchmarks-pricing/) and [What is Claude Fable 5.2](/en/2026/11/10/claude-fable-5-2-pricing-benchmarks-analysis/).

## What a day with Duet looks like

```mermaid
flowchart TD
    classDef step fill:#e0f2fe,stroke:#0284c7,stroke-width:2px,color:#0f172a;
    classDef gate fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#78350f;
    classDef done fill:#059669,stroke:#047857,stroke-width:2px,color:#ffffff;

    A["Morning: sends the morning brief"]:::step
    B["Daytime: checks email, calendar, and connected apps every few hours"]:::step
    C["Messages you only when needed, and flags urgency"]:::step
    D["You hand it work, or it picks a task up"]:::step
    E["Runs on its cloud computer and browser"]:::step
    F["Sending, paying, or deleting?"]:::gate
    G["Shows an approval card and waits"]:::gate
    H["Reports back and files it under Tasks"]:::done

    A --> B --> C --> D --> E --> F
    F -->|Yes| G --> H
    F -->|No| H
```

- **Morning brief**: one each morning, which may include your priorities, overnight updates, and prep for the day's meetings.
- **Check-ins**: Duet checks your connected accounts every few hours. Anthropic says nonstop checking would burn through plan limits too fast, so **it may not see an urgent item right away**.
- **One ongoing thread**: type or talk, and hand it objectives instead of single commands, such as "find a time for next week's client call."
- **Cloud computer**: Duet has its own virtual machine and browser. For sites without a connector, it drives the browser itself. You can watch its screen, take over at any time, and hand control back after a step like signing or paying.
- **Standing rules**: under **Settings → Rules**, tell it which steps no longer need a question, such as posting updates to a specific Slack channel.
- **Tasks tab**: a to-do list shared between you and Claude, kept separate from the conversation.

## Getting started in four steps

1. Get the iPhone, Android, or Mac app from the [Claude Duet product page](https://claude.com/product/claude-duet), or open **claude.ai/duet**.
2. Sign in with your existing Claude account. Your memory, skills, and connected apps carry over.
3. Connect the tools you use every day. Anthropic's examples include Gmail, Google Calendar, Google Drive, Slack, QuickBooks, HubSpot, Docusign, and Calendly.
4. Tell it what you want to hear about and how often, then start delegating.

When you need quiet, **Pause all scheduled tasks** in settings stops scheduled tasks, check-ins, and the morning brief in one go while keeping your data. The morning brief and check-ins can also be turned off individually.

## Approval cards: what Duet asks before doing

![Flat vector illustration on a navy background: an orange AI orb holds up an approval card showing an envelope, a payment card, and a trash bin, while a hand is about to tap the check mark button; a padlock shield and a cloud browser sit to the side, representing Claude Duet waiting for consent before sending, paying, or deleting](approval.jpg)

The [safety article](https://claude.com/resources/articles/claude-duet-safety-privacy-and-security) sorts actions into four groups:

| Group | Actions | What Duet does |
| :--- | :--- | :--- |
| **Just does it** | Saving an email draft, adding a calendar event with no guests | Does not ask |
| **Asks first** | Sending a potentially sensitive message, paying, deleting anything | Shows an approval card with the action, destination, content, every recipient, and its recommendation |
| **Always asks** | Paying or sending money, deleting an order, creating an account | Asks even if you set a "don't ask again" rule |
| **Refuses** | Trading securities, moving money between accounts, accessing someone else's account | Will not do it even with approval |

It also does not make phone calls or send text messages to other people.

Passwords work like this: when a site needs a sign-in, you type into a separate form on your own device or approve the request in **1Password**, and the model never sees the password. Sign-in tokens for connectors never enter its cloud computer; a proxy outside the machine inserts them at request time. A separate classifier checks every outgoing message: sign-in credentials, full card and bank account numbers, and government ID numbers are **never shared**, and private information such as health or finances is sent only when you explicitly ask.

One thing to watch when you take over the browser: after you hand control back, Claude can see whatever is left on the page and can use the cookies saved while you were signed in. Submit or clear sensitive forms first, and sign out of any account you do not want it to use.

## How usage limits work

Duet has no separate price, but it **draws on the same plan limits as Claude and Claude Code**:

| Type of work | Counts toward | When you hit the limit |
| :--- | :--- | :--- |
| **Morning brief, check-ins** | Weekly limit only, not the five-hour limit | Paused until the limit resets |
| **Work you hand it, scheduled tasks** | Both the five-hour and weekly limits | Continues only if usage credits are on |

Large jobs such as a financial model or a slide deck, switching to Fable 5.2, or raising the effort level all use more. If you already run Claude Code up to your weekly limit, Duet's background checks will get you there sooner, so consider turning off either the morning brief or check-ins.

If you joined during the preview and received limit resets, **unused ones expire on December 15** and are redeemed under **Settings → Usage**. See [how Claude Banked Reset works](/en/2026/10/19/claude-banked-reset-guide/) for details.

## The $500 weekly credit: who has it and where to look

![Screenshot of the free credit card on Claude's usage page, shown in Traditional Chinese: as a thank-you for trying Claude Duet, the account gets 500 US dollars in credit each week through January 8, with 2.04 dollars used, a reset on Wednesday at 9:00 AM, and a cap of 75 dollars per 24 hours](free-credits.png)

Some accounts see the card above under **Settings → Usage** on the web: a thank-you for trying Duet worth **$500 in credit each week through January 8, 2027**. The card also shows a cap of $75 per 24 hours, so a week's credit cannot be spent in a single day.

Key points from the [official terms](https://support.claude.com/en/articles/18518702-claude-duet-promotional-credit):

| Item | Details |
| :--- | :--- |
| **Amount** | $500 per week, up to $3,500 in total |
| **Period** | November 23, 2026 to January 8, 2027 at 11:59 PM PT |
| **Eligibility** | Accounts that had both Duet and a paid plan before November 23; the terms specify US billing, and the list is closed |
| **Order of use** | Credit is used first, then plan limits |
| **Unused credit** | Expires at each weekly reset, no rollover |
| **Covered** | Most work in Duet, including coding inside its own tasks; Fable on Max and Ultra |
| **Not covered** | Claude Code sessions that Duet starts, Cowork, fast mode, Fable on Pro and Team Standard, long context that needs usage credits |

Accounts that started using Duet after December 10 are not on the list, so all of their work draws on plan limits. To find out whether you have it, check for this card under **Settings → Usage**. If you do, running your larger Duet jobs before January 8 gets the most out of it.

## Features that are not available outside the US yet

- **Purchases**: Duet pays through Stripe's **Link** or Shopify's **Shop Pay** using a one-time card. Both are currently limited to Pro, Max, and Ultra users in the United States.
- **1Password sign-in**: offered only in "eligible countries," with no published list. Without it, you type into the sign-in form each time.
- **Personal Finance**: this Claude feature is not available in Duet.
- **Slack and some other connectors**: features are limited.
- **Files on your computer**: Duet cannot see them, apart from files you attach or drop in, or the apps and folders you allow in the Mac app.

## How it compares with Muse, Grok Bot, and Dots

| Item | Claude Duet | Meta Muse | xAI Grok Bot | OpenAI Dots |
| :--- | :--- | :--- | :--- | :--- |
| **Free tier** | No | Yes | No | No |
| **How to get it** | Included in Claude Pro and above | Free, or the Power plan | The X Subscription Premium and above | Included in ChatGPT Plus and above |
| **Reaches out first** | Morning brief plus check-ins | Mostly on request | Schedules and event triggers | Mostly on request |
| **Cloud computer** | Yes, with live view and takeover | Yes | Yes, shared by all Bots | Yes |
| **Uses your computer** | Optional on Mac | No | Yes | Yes |
| **Best at** | Office work such as email, calendar, contracts, and invoices, plus Claude Code handoffs | Shopping and Threads, Instagram, Facebook | X and multi-Bot teamwork | Writing, research, Codex development |

Duet is clearly positioned **for work**. Anthropic's own launch article says personal errands such as booking tickets are not as strong yet; for comparing prices or booking hotels and restaurants, [Meta Muse](/en/2026/12/10/meta-muse-taiwan-launch-threads-instagram-facebook/) is the better fit. The full comparison of the other three is in [Muse vs Grok Bot vs Dots](/en/2026/12/10/muse-vs-grok-bot-vs-dots-ai-agent-comparison/).

## Who should turn it on now

| Your situation | Recommendation |
| :--- | :--- |
| **On Claude Pro or above with a busy inbox** | Turn it on, connect Gmail and your calendar, and judge the morning brief for a week |
| **Heavy Claude Code user who often hits the weekly limit** | Turn it on, but disable the morning brief or check-ins and use it for delegated work only |
| **Team owner** | Before December 17, go to **Organization settings → Products → Claude Duet** and choose **Enable now** or **Keep disabled** |
| **No paid Claude plan** | Try the free tier of Muse to see whether a proactive agent suits you before subscribing |
| **Want an AI to pay for things online** | Not possible outside the US yet; wait for Link or Shop Pay to expand |

To turn it off on the web, go to **Settings → Account → Turn off Claude Duet**, then choose **Delete data** to remove what Duet stored. Your Claude account memory and other connectors are not affected.
