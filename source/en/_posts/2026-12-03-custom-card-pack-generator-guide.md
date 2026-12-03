---
title: "How to Make a Custom 3D Card Pack with AI in 5 Steps (Free, No Login)"
date: 2026-12-03 21:40:00
updated: 2026-12-03 21:55:00
description: "Quick guide to Custom Card Pack: copy an AI prompt into ChatGPT, Gemini, or Claude, paste JSON to tear 3D holo packs, and share via one link."
permalink: 2026/12/03/custom-card-pack-generator-guide/
translation_key: custom-card-pack-generator-guide
translations:
  zh-TW: /2026/12/03/自訂抽卡卡包產生器完整介紹/
  zh-CN: /zh-cn/2026/12/03/custom-card-pack-generator-guide/
categories:
  - Indie Development
tags:
  - Indie Developer
  - AI
  - Web Development
  - Free Resources
  - Developer Tools
---

![Flat editorial vector illustration on a deep indigo background showing a torn metallic orange booster pack with three holographic trading cards in violet, gold, and mint emerging amid geometric sparkles](cover.jpg)

**[Custom Card Pack](https://tool.6yuwei.com/custom-card-pack/)** is a free browser tool on **[Tool 6yuwei](https://tool.6yuwei.com/)** that turns any theme—your cat, office coworkers, lunch spots, or party raffles—into a playable 3D foil booster pack with up to 150 cards. No signup, no API key, and no coding required.

Here is the fast walkthrough to build, customize, and share your own pack in under three minutes (screenshots show the Traditional Chinese UI; a [Japanese version](https://tool.6yuwei.com/ja/custom-card-pack/) is also live).

<!--more-->

## Make Your Own 3D Card Pack in 5 Steps

Open **[Custom Card Pack](https://tool.6yuwei.com/custom-card-pack/)**, scroll to **Make Your Own Pack**, and follow these five steps:

1. **Enter a theme, choose card count, and copy the prompt**: In **Step 1 (Generate Cards with AI)**, type any topic, pick **10 to 150 cards**, and click **Copy Prompt**. Leave the **Lucide / Tabler** checkbox checked if you want crisp vector icons alongside emoji.
2. **Paste into ChatGPT, Gemini, or Claude**: Send the prompt as-is and copy the full JSON block the AI replies with.
3. **Paste back and click Apply**: Drop the reply into **Step 2 (Paste JSON)** and press **Apply**. Extra AI chatter, trailing commas, and Markdown copy escapes are stripped automatically; over-length fields or unknown rarities are auto-fixed and listed beneath the box.
4. **Pick a visual style (optional)**: Switch live between **Classic**, **Galaxy**, **Comic**, **Minimal**, and **Candy** to restyle both the 3D wrapper and card faces. You can also load any of the **7 built-in starter templates** (night market snacks, daily fortunes, lunch picker, party dares, raffle prizes, date tasks, zodiac) and edit from there.
5. **Set a draw limit and copy the link**: In **Step 3 (Share with Friends)**, pick how many cards each friend can pull (**Unlimited, 1, 3, 5, 10, or 30**), then click **Copy URL**—or **Use Short Link** for larger packs.

![Maker panel showing seven built-in templates, five live style previews, the AI prompt builder, and the JSON editor](maker-panel.jpg)

*From top to bottom: 7 starter templates, 5 live style previews, the AI prompt generator, and the JSON editor.*

## Tearing Packs, 10-Pulls, and Sharing Results

Scroll back up to test your pack right away:

- **Rip the 3D pack**: Swipe up or slide across the top dotted line, or click **Tear Pack**.
- **Single draw or 10-pull**: Toggle **1 Card** or **10-Pull**. Click any pulled card to zoom in and drag across it to tilt the holographic shimmer.
- **Share a result card**: Click **Share Drawn Card** or **Share 10-Pull** to render a **1080×1350** PNG in the browser and copy a result link (`&r=...`)—friends see your haul first, then tear their own pack.
- **Ad-free shared view and draw limits**: Shared pack links (`#p=` or `#s=`) automatically hide ads. Per-friend draw caps apply only to link recipients, never to you while testing.

![Live screenshot of the 3D booster pack tearing open along the serrated top edge in Custom Card Pack](pack-stage.jpg)

*Swipe across the perforated line or click Tear Pack to open the 3D metallic wrapper.*

![Live screenshot of a revealed 10-pull card grid showing common, classic, and gold legendary holographic cards plus the Share 10-Pull button](ten-pull-cards.jpg)

*A 10-pull spread with rarity-tiered frames, foil shimmer, and a one-click share card button.*

![Share link panel with draw limit selector, short link button, and the unlocked card collection grid below](share-collection.jpg)

*Share controls and the local Collection Book tracking pulls and unlocked slots per pack.*

## Manual JSON Tweaks: Schema, Rates, and Open-Source Icons

To edit drop weights, descriptions, or icons manually, modify the text in **Step 2** and hit **Apply** (use **Download JSON** to keep a backup).

### Minimal Example

```json
{
  "title": "Office Cat Collector",
  "subtitle": "Who is on desk duty today?",
  "color": "#ff7a3d",
  "rarities": [
    { "name": "SSR", "weight": 5 },
    { "name": "SR", "weight": 20 },
    { "name": "R", "weight": 75 }
  ],
  "cards": [
    {
      "name": "Keyboard Napper",
      "rarity": "SSR",
      "emoji": "K",
      "icon": "cat",
      "iconColor": "#ffd54a",
      "text": "Steps on your Enter key at 3 PM and sends a half-written message."
    },
    {
      "name": "Box Inspector",
      "rarity": "SR",
      "emoji": "B",
      "icon": "package",
      "iconColor": "#7df3ff",
      "text": "Ignores the new cat bed and moves into the shipping box in five seconds."
    },
    {
      "name": "3 AM Sprinter",
      "rarity": "R",
      "emoji": "Z",
      "icon": "tabler:bolt",
      "iconColor": "#ff8fb1",
      "text": "Starts a hallway sprint at 3 AM sharp—alarm clock not needed."
    }
  ]
}
```

### Quick Reference

| Field | Limit / Rule | Notes |
|---|---|---|
| Cards & Rarities | 3–150 cards, up to 5 rarities | List `rarities` rarest-first; foil tier and sound scale automatically |
| Drop Math | Weighted rarity roll, then uniform card pick | Relative `weight` ratios work; no need to sum to 100 |
| Character Limits | Title 24, subtitle 30, name 20, text 60 | Automatically clipped with a warning if exceeded |
| Card Artwork | Emoji, 1–2 characters, or [Lucide](https://lucide.dev/icons) / [Tabler](https://tabler.io/icons) icons | Use the page's **Find Card Icons** English search to click-copy; prefix Tabler icons with `tabler:` and color with `iconColor` (e.g. `#ffd54a`) |

## Standard Link vs. Short Link: Is Anything Uploaded?

Standard links stay 100% client-side. Use **Use Short Link** only when your pack exceeds the **6,000-character** chat-safe URL limit or you want a shorter link. Full source code is open source on **[GitHub (tatdt622989/tool.6yuwei.com)](https://github.com/tatdt622989/tool.6yuwei.com)**.

| Mode | URL Format | How It Works & Privacy | Retention |
|---|---|---|---|
| Standard URL | `#p=<compressed>` | Encodes via a ~2,900-char frequent table + browser `deflate-raw` into the `#` hash—**never uploaded to a server** | Permanent while link stays intact |
| Encrypted Short Link | `#s=<id>.<key>` | Encrypted locally with **AES-GCM** before storing ciphertext; **decryption key stays strictly in the `#` hash** so the server cannot read it | Auto-deleted after 6 months unopened |

## FAQ

### Is it free? Do I need an account?

Yes—completely free with no login. You simply use your own ChatGPT, Gemini, or Claude chat to generate the JSON.

### Can I upload custom photos onto cards?

Not currently, so standard packs can travel inside a single link without image hosting. Mix emoji, 1–2 characters, or Lucide/Tabler icons with custom hex colors instead.

### What if pasting AI output shows an error?

Make sure everything from the opening `{` to the closing `}` was copied, and check the warnings shown below the box. If needed, ask the AI to "output valid JSON only, with no extra text" and paste again.

### Do my friends' pulls sync back to me?

No. Pull counts, draw limits, and collection progress stay local in each person's browser. Click **Download JSON** to back up your pack source. If you like browser-first tools, check out our **[BEYBLADE X Rules & Free Online Scorer Guide](/en/2026/10/30/beyblade-x-rules-scoring-3on3/)** as well.

## Build Your First Pack Now

**[Open Custom Card Pack Free: Build 3D Holo Cards with AI and Share via One Link](https://tool.6yuwei.com/custom-card-pack/)**

*Features, limits, and live screenshots verified on December 3, 2026.*
