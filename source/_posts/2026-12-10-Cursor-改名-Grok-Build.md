---
title: "Cursor 改名 Grok Build：舊方案還能用嗎？新價格、Claude 計費與 OpenAI 模型一次看"
date: 2026-12-10 01:30:00
updated: 2026-12-10 01:30:00
description: "Cursor 已改名 Grok Build。舊的 Pro、Pro+、Ultra 照常可用，新方案改成 The X Subscription，Claude 與 GPT 要另外按 API 牌價付費。整理改名時間線、價格表、該不該切換，以及 Slack 改標 @Build 的細節。"
permalink: 2026/12/10/Cursor-改名-Grok-Build/
translation_key: cursor-renamed-grok-build-plans-pricing
translations:
  zh-CN: /zh-cn/2026/12/10/cursor-renamed-grok-build-plans-pricing/
  en: /en/2026/12/10/cursor-renamed-grok-build-plans-pricing/
categories:
  - AI 科技
tags:
  - AI
  - Cursor
  - Grok
  - AI Agent
  - 開發工具
  - 獨立開發者
---

![深藍色扁平向量插畫：左邊是白色游標箭頭的 App 圖示，經過一道發光的箭頭，變成右邊帶有火箭與終端機提示符號的圖示，象徵 Cursor 改名為 SpaceX 旗下的 Grok Build](cover.jpg)

**Cursor 在 2026 年 11 月 30 日改名 Grok Build。** 如果你本來就有付費方案，現在什麼都不用做：舊的 **Pro**、**Pro+**、**Ultra** 照常可用，Claude 和 GPT 也都還在。真正要小心的是升級按鈕：新方案 **The X Subscription** 不包含 Claude、GPT 這類第三方模型的用量，要另外用預付額度按 API 牌價付錢，而且**一旦切換就回不去**。

<!--more-->

## 改了什麼、沒改什麼

**Grok Build** 原本是 xAI 在 2026 年 5 月推出的終端機寫程式工具，本站在 [Grok 4.6 進入 Grok Build](/2026/08/13/Grok-4-6-進入-Grok-Build：長時間開發工作流有什麼改變？/) 介紹過。SpaceX 買下 Cursor 之後，把兩個產品併成同一個品牌：Cursor 桌面 App 改叫 Grok Build，終端機版的 **grok** 指令則改用 Cursor 原本的 Agent 核心（[Wikipedia](https://en.wikipedia.org/wiki/Cursor_(company))）。

| 項目 | 改名後的狀況 |
| :--- | :--- |
| **桌面 App** | 名稱從 Cursor 變成 Grok Build，原本的功能都保留 |
| **終端機工具** | 指令是 **grok**，改用 Cursor 的 Agent 核心 |
| **Agents Window** | 整個重寫，目前公開測試中，官方稱反應速度快 3 倍（[Let's Data Science](https://letsdatascience.com/blog/cursor-is-now-grok-build-openai-models-on-a-countdown)） |
| **舊付費方案** | 照常使用，不會被強制換掉 |
| **新用戶** | 只能訂 The X Subscription，Grok、Grok Build 和 X 綁成一份 |
| **Claude、GPT、Gemini** | 都還能用；新方案要另外付費 |
| **Slack、Microsoft Teams** | 從 12 月 7 日起改標 **@Build** |
| **GitHub PR** | 仍然標 **@cursor** |

## 從收購到改名：八個月的時間線

這次改名不是突然發生的。從 SpaceX 取得收購權開始，前後經過八個月：

- **4 月 21 日**：SpaceX 取得在年底前以 600 億美元收購 Cursor 的權利；如果不買，就改付 100 億美元的合作費用。
- **6 月 16 日**：SpaceX 決定收購，全部用股票支付。
- **8 月 14 日**：收購完成。Cursor 母公司 Anysphere 的股份換成約 3.89 億股 SpaceX A 類股，以完成前 7 天的均價計算，約值 600 億美元（[Wikipedia](https://en.wikipedia.org/wiki/Cursor_(company))）。[Cursor 官方部落格](https://cursor.com/blog)同一天宣布已正式被 SpaceX 收購。
- **8 月 28 日**：OpenAI 宣布打算終止提供模型給 Cursor，預定 11 月 12 日停止。
- **11 月 12 日**：OpenAI 暫時延長，沒有給新的截止日。
- **11 月 30 日**：Cursor App 改名 Grok Build。
- **12 月 2 日**：OpenAI 和 SpaceX 達成新協議，GPT 模型留在 Grok Build。
- **12 月 7 日**：Slack 和 Microsoft Teams 改用 **@Build** 呼叫 Agent。

## 舊方案還能用嗎？可以，而且不會被強制換

Grok Build 的說明文件把原本的 Cursor 方案歸為「舊方案」，並寫明這些方案**維持原樣**（[官方文件](https://docs.grok.com/build/agents-window/account/pricing/legacy-cursor-plans)）：

| 舊方案 | 月費 |
| :--- | :--- |
| **Hobby** | 免費 |
| **Start** | 只在印度提供 |
| **Pro** | 20 美元 |
| **Pro+** | 60 美元 |
| **Ultra** | 200 美元 |
| **Teams Standard** | 每人 40 美元 |
| **Teams Premium** | 每人 120 美元 |

文件同時寫明：切換到 The X Subscription 是**自願的，而且是永久的**。切換時舊方案會取消，剩下的天數按比例退費，但之後不能再回到舊方案。

## 新方案 The X Subscription 價格

新用戶的方案叫 **The X Subscription**，把 Grok 聊天、Grok Build 和 X 綁在同一份訂閱裡（[官方價格頁](https://docs.grok.com/x-subscription/pricing)）：

| 方案 | 月繳 | 年繳 | 能不能用 Claude、GPT |
| :--- | :--- | :--- | :--- |
| **Free** | 0 美元 | 無 | 不能 |
| **Plus** | 8 美元 | 80 美元 | 不能 |
| **Premium** | 30 美元 | 300 美元 | 可以，另外付費 |
| **Super** | 100 美元 | 1,000 美元 | 可以，另外付費 |
| **Ultra** | 200 美元 | 2,000 美元 | 可以，另外付費 |

團隊方案按人頭計價：Premium 每人 30 美元、Super 每人 100 美元、Ultra 每人 200 美元。Enterprise 另外洽談。

## 最大的差別：Claude 和 GPT 要另外付錢

官方的[模型與價格頁](https://docs.grok.com/build/agents-window/models-and-pricing)寫得很直接：**第三方模型不包含在方案內**。Premium 以上的方案可以用，但要先儲值預付額度，再按 API 牌價扣款；Free 和 Plus 則完全不能用。

```chart
{
  "type": "bar",
  "title": "Grok Build 第三方模型牌價（每百萬 tokens）",
  "subtitle": "新方案從第一次使用就按這個價格從預付額度扣款",
  "height": 340,
  "yPrefix": "$",
  "yMax": 50,
  "yStep": 10,
  "yLabel": "美元／每百萬 tokens",
  "showBarLabels": true,
  "legendPosition": "top",
  "labels": ["Claude Sonnet 5.5", "Claude Opus 5.5", "Gemini 3.1 Pro", "GPT-6 Sol", "GPT-6.2 Astra"],
  "datasets": [
    {
      "label": "輸入",
      "data": [2, 4, 2, 2, 8],
      "color": "#0284c7",
      "labelColor": "#0369a1"
    },
    {
      "label": "輸出",
      "data": [10, 20, 12, 10, 40],
      "color": "#f97316",
      "labelColor": "#c2410c"
    }
  ]
}
```

團隊和 Enterprise 方案在這個價格之外，每百萬 tokens 還要多付 **0.25 美元**的平台費。

舉個例子：一個月用 Claude Sonnet 5.5 跑 2,000 萬輸入 tokens 和 200 萬輸出 tokens，以標準單價計算是 40 + 20 = **60 美元**，加上 Premium 的 30 美元月費，一個月就是 **90 美元**。Premium 的月費本來就比舊的 Pro 多 10 美元，Claude 的用量又要另外付，所以**主力用 Claude 或 GPT 的人，最好先留在舊方案**。

## OpenAI 模型：差點下架，12 月 2 日又留下來

收購完成兩週後，OpenAI 在 8 月 28 日宣布打算終止提供模型給 Cursor，預定 11 月 12 日停止，之後的新模型也不會再提供。11 月 12 日當天，OpenAI 改口暫時延長，沒有給新的截止日。

到了 12 月 2 日，OpenAI 更新同一篇公告：已經和 SpaceX 達成新協議，**GPT 模型會留在 Grok Build**，並擴大開放 Astra 模型給更多開發者與企業（[OpenAI 公告](https://openai.com/index/our-decision-on-cursor-following-its-acquisition-by-spacex/)）。OpenAI 表示新協議對模型和輸出的使用方式加了更嚴格的保護，但沒有公布期限和財務條件。

對用 GPT 寫程式的人來說，短期內不用換工具。不過協議沒有寫期限，重度依賴 GPT 的團隊，還是值得把 Codex 這類備案先準備好。

## 要不要換到新方案？用這張圖判斷

```mermaid
flowchart TD
    classDef plan fill:#e0f2fe,stroke:#0284c7,stroke-width:2px,color:#0f172a;
    classDef gate fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#78350f;
    classDef review fill:#ffedd5,stroke:#ea580c,stroke-width:2px,color:#7c2d12;
    classDef done fill:#059669,stroke:#047857,stroke-width:2px,color:#ffffff;

    Q1["現在有 Cursor 付費方案嗎？"]:::gate
    Q2["主要用 Claude 或 GPT 寫程式？"]:::gate
    A1["留在舊方案，先不要切換"]:::done
    A2["可以考慮 Premium 以上（切換後無法回頭）"]:::review
    N1["新訂閱只能選 The X Subscription"]:::plan
    Q3["需要 Claude 或 GPT？"]:::gate
    A3["至少 Premium 30 美元，再加預付額度"]:::review
    A4["先用 Plus 8 美元試 Grok 模型"]:::done

    Q1 -->|有| Q2
    Q2 -->|是| A1
    Q2 -->|主要用 Grok 模型，也想要 X 與 Grok| A2
    Q1 -->|沒有| N1
    N1 --> Q3
    Q3 -->|需要| A3
    Q3 -->|不需要| A4
```

## 現有用戶現在該做的四件事

1. **先別按升級**：切換到 The X Subscription 是永久的，舊方案取消後回不去。看到升級提示，先確認自己主要用哪些模型。
2. **團隊改標 @Build**：從 12 月 7 日起，在 Slack 和 Microsoft Teams 要標 **@Build** 才能叫 Agent 做事；GitHub PR 仍然標 **@cursor**。用量會算在下指令的那個人身上（[官方更新紀錄](https://cursor.com/changelog/multiplayer-slack)）。
3. **團隊管理員檢查隱私設定**：公司換了母公司，資料政策值得重新確認。Teams 和 Enterprise 可以把 **Privacy Mode** 設成全組織強制開啟；Enterprise 另有美國境內資料存放與 HIPAA BAA。
4. **留一個備案**：如果你的主力模型是 Claude 或 GPT，可以參考 [Claude Code、Codex、Cursor 比較](/2026/05/06/AI-coding-工具比較：Claude-Code、Codex、Cursor-怎麼選？/)和 [AI 寫程式訂閱比較](/2026/09/14/ai-coding-tools-subscription-comparison/)，先知道換工具要多少錢。

改名本身對舊用戶的影響很小，App 照開、方案照用。真正改變的是計費方式：新方案內含的用量不包含第三方模型，Claude 和 GPT 變成另外付費的選項。只要不急著按升級，現有用戶可以先觀望，等新方案的實際用量和價格更清楚再決定；想算清楚各家訂閱的實際用量，可以看 [AI 訂閱怎麼買最划算](/2026/09/17/how-to-buy-ai-subscriptions-best-value/)。
