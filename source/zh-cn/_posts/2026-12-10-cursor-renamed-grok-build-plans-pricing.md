---
title: "Cursor 更名 Grok Build：老套餐还能用吗？新价格、Claude 计费与 OpenAI 模型一文看懂"
date: 2026-12-10 01:30:00
updated: 2026-12-10 01:30:00
description: "Cursor 已更名为 Grok Build。老的 Pro、Pro+、Ultra 套餐照常可用，新套餐改为 The X Subscription，Claude 和 GPT 需要按 API 官方价另行付费。梳理更名时间线、价格表、要不要切换，以及 Slack 改用 @Build 的细节。"
permalink: 2026/12/10/cursor-renamed-grok-build-plans-pricing/
translation_key: cursor-renamed-grok-build-plans-pricing
translations:
  zh-TW: /2026/12/10/Cursor-改名-Grok-Build/
  en: /en/2026/12/10/cursor-renamed-grok-build-plans-pricing/
categories:
  - AI 科技
tags:
  - AI
  - Cursor
  - Grok
  - AI Agent
  - 开发工具
  - 独立开发者
---

![深蓝色扁平矢量插画：左侧是白色光标箭头的应用图标，经过一道发光箭头，变成右侧带有火箭和终端提示符的图标，象征 Cursor 更名为 SpaceX 旗下的 Grok Build](cover.jpg)

**Cursor 已于 2026 年 11 月 30 日更名为 Grok Build。** 如果你本来就是付费用户，眼下什么都不用做：老的 **Pro**、**Pro+**、**Ultra** 套餐照常可用，Claude 和 GPT 也都还在。真正需要小心的是升级按钮：新套餐 **The X Subscription** 不含 Claude、GPT 这类第三方模型的用量，得先充值预付额度、再按 API 官方价扣费，而且**一旦切换就无法退回老套餐**。

<!--more-->

## 哪些变了，哪些没变

**Grok Build** 原本是 xAI 在 2026 年 5 月推出的终端编程工具，本站在 [Grok 4.6 接入 Grok Build](/zh-cn/2026/08/13/grok-4-6-in-grok-build-long-running-workflows/) 中介绍过。SpaceX 收购 Cursor 之后，把两款产品合并成同一个品牌：Cursor 桌面端改名 Grok Build，终端版的 **grok** 命令则换用 Cursor 原有的 Agent 内核（[Wikipedia](https://en.wikipedia.org/wiki/Cursor_(company))）。

| 项目 | 更名后的情况 |
| :--- | :--- |
| **桌面端** | 名称由 Cursor 改为 Grok Build，原有功能全部保留 |
| **终端工具** | 命令为 **grok**，换用 Cursor 的 Agent 内核 |
| **Agents Window** | 完全重写，目前处于公测阶段，官方称响应速度提升 3 倍（[Let's Data Science](https://letsdatascience.com/blog/cursor-is-now-grok-build-openai-models-on-a-countdown)） |
| **老付费套餐** | 照常使用，不会被强制迁移 |
| **新用户** | 只能订阅 The X Subscription，Grok、Grok Build 和 X 打包在一起 |
| **Claude、GPT、Gemini** | 依然可用；新套餐需另行付费 |
| **Slack、Microsoft Teams** | 自 12 月 7 日起改为 **@Build** |
| **GitHub PR** | 仍然使用 **@cursor** |

## 从收购到更名：八个月时间线

这次更名并非一夜之间的决定。从 SpaceX 拿到收购权算起，前后历时八个月：

- **4 月 21 日**：SpaceX 获得在年底前以 600 亿美元收购 Cursor 的权利；若放弃收购，则改付 100 亿美元的合作费用。
- **6 月 16 日**：SpaceX 决定行使收购权，全部以股票支付。
- **8 月 14 日**：交易完成。Cursor 母公司 Anysphere 的股份折换为约 3.89 亿股 SpaceX A 类股，按交割前 7 天均价计算约合 600 亿美元（[Wikipedia](https://en.wikipedia.org/wiki/Cursor_(company))）。[Cursor 官方博客](https://cursor.com/blog)同日宣布已正式被 SpaceX 收购。
- **8 月 28 日**：OpenAI 宣布计划终止向 Cursor 提供模型，拟定 11 月 12 日停止。
- **11 月 12 日**：OpenAI 临时延期，未给出新的截止日期。
- **11 月 30 日**：Cursor 应用更名为 Grok Build。
- **12 月 2 日**：OpenAI 与 SpaceX 达成新协议，GPT 模型继续留在 Grok Build。
- **12 月 7 日**：Slack 和 Microsoft Teams 改用 **@Build** 唤起 Agent。

## 老套餐还能用吗？能，而且不会被强制切换

Grok Build 的文档把原有的 Cursor 套餐统一归为「旧版套餐」，并明确写着这些套餐**保持原样**（[官方文档](https://docs.grok.com/build/agents-window/account/pricing/legacy-cursor-plans)）：

| 旧版套餐 | 月费 |
| :--- | :--- |
| **Hobby** | 免费 |
| **Start** | 仅在印度提供 |
| **Pro** | 20 美元 |
| **Pro+** | 60 美元 |
| **Ultra** | 200 美元 |
| **Teams Standard** | 每人 40 美元 |
| **Teams Premium** | 每人 120 美元 |

文档同时说明：切换到 The X Subscription **完全自愿，但不可逆**。切换时老套餐会被取消，剩余天数按比例退款，之后无法再回到老套餐。

## 新套餐 The X Subscription 价格

新用户的套餐叫 **The X Subscription**，把 Grok 对话、Grok Build 和 X 打包进同一份订阅（[官方价格页](https://docs.grok.com/x-subscription/pricing)）：

| 套餐 | 月付 | 年付 | 能否使用 Claude、GPT |
| :--- | :--- | :--- | :--- |
| **Free** | 0 美元 | 无 | 不能 |
| **Plus** | 8 美元 | 80 美元 | 不能 |
| **Premium** | 30 美元 | 300 美元 | 可以，需另行付费 |
| **Super** | 100 美元 | 1,000 美元 | 可以，需另行付费 |
| **Ultra** | 200 美元 | 2,000 美元 | 可以，需另行付费 |

团队套餐按席位计费：Premium 每人 30 美元、Super 每人 100 美元、Ultra 每人 200 美元。Enterprise 需单独商谈。

## 最大的变化：Claude 和 GPT 要单独付费

官方的[模型与价格页](https://docs.grok.com/build/agents-window/models-and-pricing)说得很直白：**第三方模型不包含在套餐内**。Premium 及以上套餐可以使用，但要先充值预付额度，再按 API 官方价扣费；Free 和 Plus 则完全无法调用。

```chart
{
  "type": "bar",
  "title": "Grok Build 第三方模型官方价（每百万 tokens）",
  "subtitle": "新套餐从第一次调用起就按此价格从预付额度中扣费",
  "height": 340,
  "yPrefix": "$",
  "yMax": 50,
  "yStep": 10,
  "yLabel": "美元／每百万 tokens",
  "showBarLabels": true,
  "legendPosition": "top",
  "labels": ["Claude Sonnet 5.5", "Claude Opus 5.5", "Gemini 3.1 Pro", "GPT-6 Sol", "GPT-6.2 Astra"],
  "datasets": [
    {
      "label": "输入",
      "data": [2, 4, 2, 2, 8],
      "color": "#0284c7",
      "labelColor": "#0369a1"
    },
    {
      "label": "输出",
      "data": [10, 20, 12, 10, 40],
      "color": "#f97316",
      "labelColor": "#c2410c"
    }
  ]
}
```

团队版和 Enterprise 在上述价格之外，每百万 tokens 还要额外支付 **0.25 美元**的平台费。

算一笔账：一个月用 Claude Sonnet 5.5 跑 2,000 万输入 tokens 和 200 万输出 tokens，按标准单价是 40 + 20 = **60 美元**，再加上 Premium 的 30 美元月费，每月就是 **90 美元**。Premium 的月费本身就比老 Pro 贵 10 美元，Claude 用量还要另算，所以**主力用 Claude 或 GPT 写代码的用户，最好先留在老套餐**。

## OpenAI 模型：差点下架，12 月 2 日又留了下来

交易完成两周后，OpenAI 在 8 月 28 日宣布计划终止向 Cursor 提供模型，拟定 11 月 12 日停止，并表示今后的新模型也不再提供。到了 11 月 12 日当天，OpenAI 改为临时延期，没有给出新的截止日期。

12 月 2 日，OpenAI 更新了同一篇公告：已与 SpaceX 达成新协议，**GPT 模型将继续留在 Grok Build**，并向更多开发者和企业开放 Astra 模型（[OpenAI 公告](https://openai.com/index/our-decision-on-cursor-following-its-acquisition-by-spacex/)）。OpenAI 表示新协议对模型及其输出的使用方式加了更严格的限制，但没有公布协议期限和财务条款。

对用 GPT 写代码的开发者来说，短期内不必换工具。不过协议没有写明期限，重度依赖 GPT 的团队，最好提前把 Codex 之类的备选方案准备好。

## 要不要切换到新套餐？看这张图

```mermaid
flowchart TD
    classDef plan fill:#e0f2fe,stroke:#0284c7,stroke-width:2px,color:#0f172a;
    classDef gate fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#78350f;
    classDef review fill:#ffedd5,stroke:#ea580c,stroke-width:2px,color:#7c2d12;
    classDef done fill:#059669,stroke:#047857,stroke-width:2px,color:#ffffff;

    Q1["现在有 Cursor 付费套餐吗？"]:::gate
    Q2["主要用 Claude 或 GPT 写代码？"]:::gate
    A1["留在老套餐，先别切换"]:::done
    A2["可以考虑 Premium 及以上（切换后无法回退）"]:::review
    N1["新订阅只能选 The X Subscription"]:::plan
    Q3["需要 Claude 或 GPT 吗？"]:::gate
    A3["至少 Premium 30 美元，外加预付额度"]:::review
    A4["先用 Plus 8 美元试试 Grok 模型"]:::done

    Q1 -->|有| Q2
    Q2 -->|是| A1
    Q2 -->|主要用 Grok 模型，也想要 X 和 Grok| A2
    Q1 -->|没有| N1
    N1 --> Q3
    Q3 -->|需要| A3
    Q3 -->|不需要| A4
```

## 老用户现在该做的四件事

1. **先别点升级**：切换到 The X Subscription 不可逆，老套餐取消后无法恢复。看到升级提示时，先确认自己主要在用哪些模型。
2. **团队改用 @Build**：自 12 月 7 日起，在 Slack 和 Microsoft Teams 里要用 **@Build** 才能让 Agent 干活；GitHub PR 仍然是 **@cursor**。用量会记在发出指令的那位成员名下（[官方更新日志](https://cursor.com/changelog/multiplayer-slack)）。
3. **团队管理员检查隐私设置**：公司换了母公司，数据政策值得重新确认。Teams 和 Enterprise 可以把 **Privacy Mode** 设为全组织强制开启；Enterprise 还提供美国境内数据存储和 HIPAA BAA。
4. **准备一个备选**：如果你的主力模型是 Claude 或 GPT，可以先看看 [Claude Code、Codex、Cursor 对比](/zh-cn/2026/05/06/claude-code-vs-codex-vs-cursor/)和 [AI 编程订阅对比](/zh-cn/2026/09/14/ai-coding-tools-subscription-comparison/)，心里先有个换工具的成本预估。

更名本身对老用户影响很小，应用照常打开、套餐照常使用。真正变化的是计费方式：新套餐内含的用量不包括第三方模型，Claude 和 GPT 变成了额外付费的选项。只要不急着点升级，老用户完全可以先观望，等新套餐的实际用量和价格更明朗再做决定；想算清各家订阅到底能用多少，可以参考 [AI 订阅怎么买最划算](/zh-cn/2026/09/17/how-to-buy-ai-subscriptions-best-value/)。
