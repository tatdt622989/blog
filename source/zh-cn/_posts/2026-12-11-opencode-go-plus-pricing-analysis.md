---
title: "OpenCode Go 套餐性价比分析：Go、Go Plus 与按量付费怎么选最省钱？"
date: 2026-12-11 18:20:00
updated: 2027-01-01 17:00:00
description: "实算 OpenCode Go 的 Go $10、Go Plus $40 与 Console 按量付费：30 款模型共享额度怎么扣、5 小时与每周上限、DeepSeek V4.1 Flash 与 GLM-5.3 的额度倍率，以及升级 Go Plus 的回本用量。"
permalink: 2026/12/11/opencode-go-plus-pricing-analysis/
translation_key: opencode-go-plus-pricing-analysis
translations:
  zh-TW: /2026/12/11/OpenCode-Go-方案性價比分析/
  en: /en/2026/12/11/opencode-go-plus-pricing-analysis/
categories:
  - AI 科技
tags:
  - AI
  - OpenCode
  - AI Agent
  - 开发工具
  - LLM
  - 独立开发者
---

![深蓝色扁平矢量插画，左侧是代码编辑器窗口，右侧是一矮一高的蓝橙套餐方块，上面叠着金币，下方连到共享的用量仪表与时钟，呈现 OpenCode Go 共享额度与时段上限的套餐对比](cover.jpg)

**OpenCode Go** 每月 **$10**，能换到的用量差别很大：主力模型是 **Kimi K3**、**Gemini 4 Argon** 这类主流模型时，只能换到 **$15** 用量；主力是 **DeepSeek V4.1 Flash** 时是 **$100**，**GLM-5.3** 更是有 **$200**。贵 4 倍的 **Go Plus（$40）** 在主流模型上给 4 倍额度，在这些便宜模型上却只给 2 倍。所以要不要升级，取决于你主要用哪个模型，以及这个模型的用量有没有超过 Go 额度再加 **$28.68**。

<!--more-->

## 套餐总表：Go、Go Plus、Go Teams 与 Console

| 套餐 | 月付 | 年付（折合每月） | 额度 | 用完之后 |
| :--- | ---: | ---: | :--- | :--- |
| **Go** | $10 | $108（$9） | 每个模型有各自的每月上限，30 款模型共享一个额度池 | 改用免费模型，或开启 **Extra Usage** 扣 Console 余额 |
| **Go Plus** | $40 | $432（$36） | 同上，主流模型是 Go 的 4 倍 | 同上 |
| **Go Teams** | 每人 $20 | 仅支持月付 | 每人额度比 Go 多 $5 | 默认开启 Extra Usage |
| **Console 按量付费** | 无月费 | — | 充多少用多少，另有 Claude、GPT、Gemini 旗舰模型 | 每次充值加收 **4.6% + $0.31** 手续费 |

另外还有 3 个月付 $28.50、6 个月付 $55.50 两种选项，折扣分别是 5% 与 7.5%。不管选多长的付费周期，额度都是每月重置，不会因为一次付一年就提前拿到 12 个月的额度。

## 额度怎么扣：一个池子、三道上限

Go 的定价页给每个模型标了一个“每月上限”，意思是**整个月只用这一个模型时，最多能用到多少钱**。各模型共享同一个池子，扣的是百分比：在上限 $15 的模型上用了 $1.50，就是用掉整月额度的 10%，换到其他模型也是从同一个池子扣。

池子另外还有两道时间上限：

- **每 5 小时**：最多用掉整月额度的 **20%**，从第一次调用开始计时。
- **每周**：最多 **50%**，每周一 00:00 UTC（北京时间周一早上 8 点）重置。

换算成三类常见模型，额度如下：

| 主力模型 | Go：5 小时／每周／每月 | Go Plus：5 小时／每周／每月 |
| :--- | ---: | ---: |
| Kimi K3、Gemini 4 Argon 等 $15 模型 | $3／$7.50／$15 | $12／$30／$60 |
| **DeepSeek V4.1 Flash** | $20／$50／$100 | $40／$100／$200 |
| **GLM-5.3** | $40／$100／$200 | $80／$200／$400 |

每周上限只有每月的一半，所以整月额度**至少要分两周以上才用得完**。如果你习惯在赶项目的那一周集中消耗，那一周最多也只能用掉月额度的一半。

官方也列出了每 5 小时大约能发多少次请求，同样是 $10，各模型的差距超过 400 倍：

| 模型 | Go 每 5 小时约 | Go Plus 每 5 小时约 |
| :--- | ---: | ---: |
| Kimi K3 | 98 次 | 392 次 |
| GLM-5.4 | 198 次 | 792 次 |
| DeepSeek V4 Pro | 1,040 次 | 4,180 次 |
| GLM-5.3 | 2,640 次 | 5,280 次 |
| GPT-6 Luna | 4,230 次 | 16,900 次 |
| MiMo-V2.6-Flash | 30,100 次 | 60,200 次 |
| **DeepSeek V4.1 Flash** | **43,300 次** | **86,700 次** |

主力是 **Kimi K3** 的话，Go 每 5 小时不到 100 次请求，跑一个稍长的 Agent 任务就可能触顶；换成 **DeepSeek V4.1 Flash**，5 小时内基本用不完。

## Go Plus 贵 4 倍，额度不一定多 4 倍

把“每月上限 ÷ 月费”算成倍率，也就是每付 $1 能换到多少美元的用量：

```chart
{
  "type": "bar",
  "title": "每付 $1 月费换到的用量倍率：Go vs Go Plus",
  "subtitle": "倍率 ＝ 模型每月上限 ÷ 月费；越高越划算",
  "height": 360,
  "ySuffix": "x",
  "yMax": 22,
  "yStep": 4,
  "yLabel": "用量倍率",
  "showBarLabels": true,
  "legendPosition": "top",
  "labels": ["Kimi K3 等 12 款主流模型", "MiniMax M3.1 Flash", "Qwen3.8 Flash", "Kimi K3.1 Pro、MiMo-V2.6-Flash", "MiniMax-M3、GLM-5.3-Flash", "Hy4、LongCat-2.5", "DeepSeek V4.1 Flash、Hy4 flash", "GLM-5.3"],
  "datasets": [
    {
      "label": "Go（$10）",
      "data": [1.5, 2, 3, 6, 6, 6, 10, 20],
      "color": "#2563eb",
      "labelColor": "#1e40af"
    },
    {
      "label": "Go Plus（$40）",
      "data": [1.5, 2, 2.25, 3, 4.5, 6, 5, 10],
      "color": "#ea580c",
      "labelColor": "#c2410c"
    }
  ],
  "note": "12 款主流模型：Kimi K3、Gemini 4 Argon、Qwen3.8 Max、Qwen4 Max、Grok 4.7、GLM-5.4、MiniMax M4、DeepSeek V4 Pro、MiMo-V2.6-Pro、GPT-5.6 Luna、GPT-6 Luna、Claude Haiku 5.5。"
}
```

| 每月上限（Go／Go Plus） | 代表模型 | Go 倍率 | Go Plus 倍率 |
| :--- | :--- | ---: | ---: |
| $15／$60 | Kimi K3、Gemini 4 Argon、GPT-6 Luna、Claude Haiku 5.5 等 12 款 | 1.5x | 1.5x |
| $60／$240 | Hy4、LongCat-2.5 | 6x | 6x |
| $60／$180 | MiniMax-M3、GLM-5.3-Flash、Qwen3.7 Plus | 6x | 4.5x |
| $60／$120 | Kimi K3.1 Pro、MiMo-V2.6-Flash | 6x | 3x |
| $100／$200 | **DeepSeek V4.1 Flash**、Hy4 flash | **10x** | 5x |
| $200／$400 | **GLM-5.3** | **20x** | 10x |

有两点值得注意：

1. **主流模型的倍率只有 1.5x**。每付 $1 拿到 $1.50 用量，相当于打六七折，Go 和 Go Plus 一样。
2. **便宜模型升级 Go Plus 只多 2 倍额度**。以 DeepSeek V4.1 Flash 为例，多付 $30 只多 $100 用量，边际倍率降到 3.3x。不过这仍然比额度用完后按量付费划算。

## 用量落在哪个区间，就买哪个套餐

下面把超额部分按开启 Extra Usage、从 Console 余额扣费计算，并把 4.6% 手续费算进去（$0.31 的固定费用按充值次数另计，没有算进来）。以 DeepSeek V4.1 Flash 为主力时，三种买法的每月实付如下：

```chart
{
  "type": "line",
  "title": "主力用 DeepSeek V4.1 Flash：每月实付 vs 用量",
  "subtitle": "Go 与 Go Plus 额度用完后以 Console 余额支付超额部分，含 4.6% 充值手续费",
  "height": 360,
  "xType": "linear",
  "xMin": 0,
  "xMax": 400,
  "xTicks": [0, 50, 100, 150, 200, 250, 300, 350, 400],
  "xPrefix": "$",
  "xLabel": "每月 DeepSeek V4.1 Flash 用量（美元）",
  "yMin": 0,
  "yMax": 420,
  "yStep": 60,
  "yPrefix": "$",
  "yLabel": "每月实付（美元）",
  "tooltipTitlePrefix": "每月用量 ",
  "legendPosition": "top",
  "referenceLines": [
    { "axis": "x", "value": 9.56, "color": "#64748b", "label": "$9.56 Go 开始划算", "labelBg": "#f8fafc", "labelColor": "#334155", "labelYOffset": 4 },
    { "axis": "x", "value": 128.68, "color": "#d97706", "label": "$128.68 Go Plus 开始划算", "labelBg": "#fffbeb", "labelColor": "#92400e", "labelYOffset": 34 }
  ],
  "datasets": [
    {
      "label": "Console 按量付费",
      "color": "#7c3aed",
      "data": [
        { "x": 0, "y": 0 }, { "x": 9.56, "y": 10 }, { "x": 50, "y": 52.3 }, { "x": 100, "y": 104.6 },
        { "x": 150, "y": 156.9 }, { "x": 200, "y": 209.2 }, { "x": 300, "y": 313.8 }, { "x": 400, "y": 418.4 }
      ]
    },
    {
      "label": "Go（$10）",
      "color": "#2563eb",
      "data": [
        { "x": 0, "y": 10 }, { "x": 100, "y": 10 }, { "x": 128.68, "y": 40 }, { "x": 150, "y": 62.3 },
        { "x": 200, "y": 114.6 }, { "x": 250, "y": 166.9 }, { "x": 300, "y": 219.2 }, { "x": 400, "y": 323.8 }
      ]
    },
    {
      "label": "Go Plus（$40）",
      "color": "#ea580c",
      "borderWidth": 3.4,
      "data": [
        { "x": 0, "y": 40 }, { "x": 200, "y": 40 }, { "x": 250, "y": 92.3 }, { "x": 300, "y": 144.6 }, { "x": 400, "y": 249.2 }
      ]
    }
  ]
}
```

不同主力模型的分界点都可以用同一个公式算：**用量超过 Go 每月上限 ＋ $28.68，就升级 Go Plus**（$28.68 是两个套餐的月费差 $30 除以 1.046）。只要每月用量超过 **$9.56**，Go 就比按量付费便宜。

| 主力模型 | 选 Console 按量 | 选 Go | 选 Go Plus |
| :--- | ---: | ---: | ---: |
| $15 主流模型（Kimi K3 等） | $9.56 以下 | $9.56～$43.68 | $43.68 以上 |
| Kimi K3.1 Pro、MiMo-V2.6-Flash | $9.56 以下 | $9.56～$88.68 | $88.68 以上 |
| **DeepSeek V4.1 Flash** | $9.56 以下 | $9.56～$128.68 | $128.68 以上 |
| **GLM-5.3** | $9.56 以下 | $9.56～$228.68 | $228.68 以上 |

如果选年付（Go $9、Go Plus $36），月费差变成 $27，每个分界点会下移约 $2.87。例如 DeepSeek V4.1 Flash 的升级点变成 **$125.81**。

主力是主流模型的人还要再考虑一点：Go 每 5 小时只有 **$3** 额度，Kimi K3 大约 98 次请求就用完。就算整月用量还没到 $43.68，**经常触发 5 小时上限**也是升级 Go Plus 的理由。

## 和 Command Code GOAT 对比

同样是每月 $10、DeepSeek V4.1 Flash 都给 $100 额度，[Command Code 的 GOAT](/zh-cn/2026/11/26/command-code-go-goat-moat-pricing-analysis/) 和 OpenCode Go 的区别主要在超额怎么收费，以及能用哪些模型：

| 项目 | OpenCode Go | Command Code GOAT |
| :--- | :--- | :--- |
| 月费 | $10 | $10 |
| DeepSeek V4.1 Flash 每月额度 | $100 | $100 原价额度 |
| 时间上限 | 5 小时 20%、每周 50% | 每 5 小时与每周各有上限 |
| 超额怎么付 | Console 标价（DeepSeek V4.1 Flash 目前打四折），另加充值手续费 | 原价充值，或加购 MOAT 打四折 |
| 在外部工具中使用 | Claude Code、Codex 等经过验证的客户端 | GOAT 支持 Provider API |

只用 DeepSeek V4.1 Flash 的话，两边额度一样，区别在超额：Command Code 要另付 MOAT 会员费才能打四折，OpenCode Console 的标价目前就是四折，但每次充值要多付 4.6% + $0.31。如果想在同一份月费里轮流用 Kimi K3、GLM-5.4、Qwen4 Max 这些不同模型，OpenCode Go 的共享额度池更灵活。

想在 OpenCode 里用 Command Code 的模型，配置文件和报错的处理办法写在 [Command Code 接入指南](/zh-cn/2026/12/26/command-code-provider-api-client-guide/)。

## 下单前的 6 个注意事项

1. **DeepSeek 要先开启 Global 区域**：Go 默认只允许欧洲与美国的端点。要用 DeepSeek V4.1 Flash、DeepSeek V4 Pro 或 LongCat-2.5，得先到 **Settings → Privacy → Regions** 勾选 **Global**。
2. **Extra Usage 要手动开启**：Go 和 Go Plus 额度用完后默认会拦截请求，只剩免费模型可用。要继续用付费模型，必须先给 Console 充值，再到 Go 页面开启 **Extra Usage**。Go Teams 则默认开启。
3. **Claude、GPT、Gemini 的旗舰模型不在 Go 里**：Go 只包含 Claude Haiku 5.5、GPT-6 Luna、GPT-5.6 Luna、Gemini 4 Argon。Claude Opus 5.5、Fable 5.2、GPT-6 Sol、Gemini 4 Carbon 只能在 Console 按量付费使用。
4. **外部工具要带 Session ID**：Go 密钥可以在 Claude Code、Codex、Hermes、OpenClaw、Kilo Code CLI 等经过验证的客户端中使用，用量查询接口是 **/inference/go/v1/usage**。不会发送 **x-opencode-session** 请求头的工具用不了 Go 模型。
5. **Go Teams 不适合个人**：一个人也能开 Go Teams，但 $20 只换到比 Go 多 $5 的额度，倍率比 Go 低。它的价值在于团队统一管理与账单。
6. **退款条件**：扣款后 14 天内申请，且当期额度用了不到一半可以退款；用量在 5% 以下可以全额退款。

如果你的目标是免费跑 Gemini，可以看[用 GCP 300 美元试用金对接 OpenCode](/zh-cn/2026/08/21/gcp-300-credit-opencode-gemini/)。想跨平台比较每 $20 能换到多少用量，可以看 [AI 订阅怎么买最划算](/zh-cn/2026/09/17/how-to-buy-ai-subscriptions-best-value/)。想直接订 GLM、Kimi 或 MiniMax 官方的套餐，[GLM、Kimi、MiniMax 编程套餐对比](/zh-cn/2026/12/24/glm-kimi-minimax-coding-plan-guide/)列了国际版和中国版的价格，也写了哪一档不能写代码。

## 参考资料

- [OpenCode Go 套餐页](https://opencode.ai/go)
- [OpenCode Go 文档：额度、计费周期与隐私设置](https://opencode.ai/docs/go)
- [OpenCode Console 模型与价格](https://opencode.ai/docs/zen)
- [OpenCode Console](https://opencode.ai/zen)
