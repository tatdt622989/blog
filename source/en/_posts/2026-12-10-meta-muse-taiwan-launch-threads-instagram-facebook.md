---
title: "Meta Muse Launches in Taiwan: How It Connects to Threads, Instagram, and Facebook, Plus Pricing and Social Media Uses"
date: 2026-12-10 14:00:00
updated: 2026-12-10 14:00:00
description: "Meta's AI agent Muse launched in Taiwan on December 10. Sign in with Facebook, Instagram, or Threads, features, pricing, and social media uses."
permalink: 2026/12/10/meta-muse-taiwan-launch-threads-instagram-facebook/
translation_key: meta-muse-taiwan-launch-threads-instagram-facebook
translations:
  zh-TW: /2026/12/10/Meta-Muse-台灣上架/
  zh-CN: /zh-cn/2026/12/10/meta-muse-taiwan-launch-threads-instagram-facebook/
categories:
  - AI Tools
tags:
  - AI
  - Meta
  - Muse
  - AI Agent
  - Threads
  - Instagram
  - Facebook
---

![Flat vector illustration on a deep violet background: a glowing AI orb inside a phone, orbited by three social app icons (a camera, a thumbs-up, a spiral) and task cards for a calendar, a shopping bag, and a plane ticket, standing for Meta Muse linking Instagram, Facebook, and Threads and running errands](cover.jpg)

**Meta's AI agent Muse landed on the Taiwan App Store and Google Play on December 10, 2026.** Search for "Muse from Meta" to download it, or use the web version at **muse.ai**. Its link to Threads, Instagram, and Facebook is direct: **you sign in with an account from any of the three**, and if those accounts sit in the same **Accounts Center**, all three connect to Muse automatically with no extra authorization. Muse can read what you save on Instagram to get things done, but no public documentation says it can post for you.

<!--more-->

## What Muse is: an AI agent that finishes tasks on its own

Muse isn't another chatbot. Meta AI answers questions; Muse **gets things done**. Give it a goal and it breaks the goal into steps, opens its own cloud browser to look things up, fill in forms, and compare prices, keeps working after you close the app, and only pings you when it needs a decision ([Meta announcement](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/)).

Every user gets a dedicated cloud virtual machine, the **Muse Secure VM**, which holds Muse and your data. A separate security agent called **Sentinel** runs on the same machine and has to approve anything that reaches the internet. Muse always asks before sensitive actions such as sending email or paying.

![Flat vector illustration: on the left a person puts down a phone and goes to sleep; on the right a cloud server with an AI orb keeps working, opening a browser, ticking a checklist, filling a cart, booking a calendar, and ringing a bell back to the phone, while a shield-shaped guardian watches over the server](agent.jpg)

| Item | Status at the Taiwan launch |
| :--- | :--- |
| **Launch date** | December 10, 2026, on the App Store and Google Play |
| **Platforms** | iOS, Android, web at muse.ai, plus a Mac app |
| **Sign-in** | A Meta account (Facebook, Instagram, or Threads all work) |
| **Age** | 18 and over |
| **Model** | Muse Spark |
| **Background work** | Keeps running after you close the app; notifies you when done or when it needs approval |
| **Muse Charm device** | US only; not on sale in Taiwan |
| **Phone calls** | US only; not in Taiwan plans |
| **LINE** | Not supported yet |

## How Muse connects to Threads, Instagram, and Facebook

This is where Muse differs most from ChatGPT or Claude: it is built right into Meta's account system.

```mermaid
flowchart LR
    classDef plan fill:#e0f2fe,stroke:#0284c7,stroke-width:2px,color:#0f172a;
    classDef gate fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#78350f;
    classDef done fill:#059669,stroke:#047857,stroke-width:2px,color:#ffffff;

    AC["Accounts Center"]:::gate
    FB["Facebook"]:::plan
    IG["Instagram"]:::plan
    TH["Threads"]:::plan
    MU["Muse"]:::done
    WA["WhatsApp"]:::plan

    FB --> AC
    IG --> AC
    TH --> AC
    AC -->|Connected automatically| MU
    WA -->|Chat with Muse directly| MU
```

| Platform | Relationship with Muse |
| :--- | :--- |
| **Sign-in** | Sign in with your Facebook, Instagram, or Threads account; no separate sign-up |
| **Auto-connect** | Accounts in the same Accounts Center become Muse connectors automatically ([Meta Help Center](https://www.meta.com/help/artificial-intelligence/1687253048996149/)) |
| **Instagram** | Reads your saved posts and Reels, for example turning a saved recipe Reel into a shopping list |
| **Facebook, Threads** | Connected along with Instagram to give Muse context about your interests |
| **WhatsApp** | Meta says you can talk to Muse directly in WhatsApp |
| **Posting** | No official documentation says Muse can publish to Instagram, Threads, or Facebook |
| **Ads** | Meta says your Muse conversations and VM data are not shared with its ad systems |

**Watch which accounts get connected.** Muse reads the accounts in your Accounts Center. If your secondary or brand accounts live there too, they get connected as well. To keep Muse away from an account, remove it from Accounts Center or turn it off under **Settings → Connectors** in Muse.

## How much is free, and what do the Taiwan plans cost?

Most features are free. Usage is counted in **Muse Tokens**, and the free allowance resets weekly. Muse Tokens are in-app AI usage credits, not a cryptocurrency. Taiwan plans as listed by [mashdigi](https://mashdigi.com/meta-muse-ai-agent-taiwan-launch/):

| Plan | Taiwan monthly price | Weekly allowance | US monthly price |
| :--- | :--- | :--- | :--- |
| **Free** | NT$0 | Basic allowance, resets weekly | US$0 |
| **Power** | NT$669 | 500 million Muse Tokens | US$20 |
| **Maximum** | NT$3,299 | 3 billion Muse Tokens | US$100 |

The US Power plan includes phone calls; neither Taiwan paid plan does. Run a few tasks on the free allowance first and see how much a week of real use costs before you upgrade.

## Partner services in Taiwan

Muse is gradually connecting to local shopping and travel platforms, and checkout runs through each platform's own payment system ([China Times](https://www.chinatimes.com/realtimenews/20261210001889-260412)):

| Category | Partners |
| :--- | :--- |
| **Shopping** | momo, PChome, Shopee, 91APP, ASUS |
| **Airline** | EVA Air |
| **Travel and hotels** | Agoda, KKday, Klook |
| **Dining and bookings** | FunNow, inline |
| **Work tools** | Gmail, Google Calendar, Slack, Evernote, Shopify |

## How to use Muse if you run Threads, Instagram, or a Facebook Page

Muse won't post for you, but it can read your Meta accounts and run scheduled tasks in the background, and both are useful for anyone growing an audience on social media. None of these need it to publish:

1. **Turn saves into a topic bank**: ask Muse to go through the posts you saved on Instagram and Threads every week, group them by topic, and flag the ones worth turning into your own posts.
2. **Build a content calendar with Spaces**: Spaces are custom pages Muse builds from your description, with scheduled updates and pinning to the home tab. Make one for "this week's Threads drafts" or "Instagram carousel ideas" and check it every day.
3. **Get a morning trend briefing**: schedule a task that collects news and hot topics in your niche at 7 a.m. every day, with three opening lines for a Threads post. Pick one, edit it, and post it yourself.
4. **Send social traffic to your site**: ask Muse to rewrite each new blog post into a Threads thread, an Instagram caption, and a Facebook Page post, each with its own hook. Social media brings the reach; the link brings readers back to your site.
5. **Track products and promotions**: online sellers can have Muse watch prices of similar products on momo or Shopee and notify them when something changes.

If you already draft posts with ChatGPT or Claude, what Muse adds is that **it can see your Meta account content**, so you no longer paste saves or screenshots into it by hand. xAI's Grok Bot and OpenAI's Dots also work on their own in the cloud; see [Muse vs Grok Bot vs Dots](/en/2026/12/10/muse-vs-grok-bot-vs-dots-ai-agent-comparison/) for pricing, social integration, and which to pick.

## Privacy: three settings to change before you start

1. **Opt out of model training**: go to **Settings → Data Controls** and turn off the option to help improve AI models, so your Muse chats aren't used to train Meta's models.
2. **Check connector permissions**: each connector can be read-only or allowed to act. For example, Gmail can be set to read mail without sending it. You can revoke access at any time.
3. **Write your Soul settings**: tap the assistant avatar and open **Identity**. **Soul** defines Muse's personality and boundaries, so add rules such as "always ask me before posting, paying, or sending email." Rules in chat are only an agreement, though; real limits come from connector permissions.

## FAQ

**Is Muse free?** The free tier covers most features with a weekly allowance. Heavy users can subscribe to Power or Maximum.

**How is Muse different from Meta AI?** Meta AI is a Q&A assistant built into Facebook, Instagram, and WhatsApp. Muse is a standalone app that opens its own browser and runs multi-step tasks to completion.

**Can I use it without a Facebook account?** Yes. An Instagram or Threads account works, or you can create a new Meta account.

**Will Muse use my Instagram data for ads?** Meta says Muse conversations and VM data are not shared with its ad systems.

**Can Muse post to Threads for me?** No public documentation says it can post directly. The practical approach is to let it draft and post the final version yourself.

For Taiwan users, Muse is the first AI agent wired straight into the Threads, Instagram, and Facebook accounts they use every day. Try a few tasks on the free allowance, set up Accounts Center and connector permissions, and then decide how much work to hand over.
