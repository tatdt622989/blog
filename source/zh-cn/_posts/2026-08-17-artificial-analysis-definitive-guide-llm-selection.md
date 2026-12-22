---
title: "Artificial Analysis 指数 v5.1 怎么看？旧分数能不能比、大模型怎么选"
description: "Artificial Analysis 指数（AA Index）当前版本是 v5.1，2026-12-18 发布，不同版本的分数不能直接比较。整理版本对照表、v5.1 模型得分，以及结合总分、单题成本和推理强度选模型的方法。"
permalink: 2026/08/17/artificial-analysis-definitive-guide-llm-selection/
translation_key: artificial-analysis-definitive-guide-llm-selection
translations:
  zh-TW: /2026/08/17/選模型別再憑感覺！Artificial-Analysis-完整指南：從品質、速度到成本，情境化挑出最適合你的-AI/
  en: /en/2026/08/17/artificial-analysis-definitive-guide-llm-selection/
categories:
  - AI 科技
tags:
  - AI
  - LLM
  - Artificial Analysis
  - 软件工程
date: 2026-08-17 14:13:06
updated: 2026-12-22 08:00:00
---

![Artificial Analysis 大模型选型指南封面](cover.jpg)

**Artificial Analysis Intelligence Index（AA Index）当前版本是 v5.1，2026-12-18 发布。不同版本的分数不能直接比较。** 发现某个模型掉分了，先看是不是指数换了版本：Claude Fable 5.2 (max) 在 v5.0.2 是 65 分，在 v5.1 是 62 分，模型和档位都一样，变的是评测。官方称 v5.1 的得分[平均比 v5.0.2 低约 3 分](https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index)。来源：[v5.1 官方公告](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1)，更新与查阅日期：2026-12-22。

[Artificial Analysis](https://artificialanalysis.ai/) 是独立的 AI 模型评测网站，用统一的题目和 API 测速环境，对比各家大模型有多聪明、有多快、要花多少钱。选型时，先定下能接受的分数，再从达标的档位里挑单题成本最低的。

<!--more-->

## v4.3 到 v5.1 改了什么？版本对照表

| 版本（2026-12-22 查阅） | 发布日期 | 评测变化 | 对分数的影响 | 官方链接 |
|------|------|------|------|------|
| **v5.1（当前版本）** | 2026-12-18 | 9 项评测中有 3 项变化，其余 6 项不变。FrontierPhysics 取代 CritPt v2（Hard Subset），权重同为 10%；AutomationBench-AA v1.0.6 → v1.5；GDP.pdf v1.0 → v1.1 | 比 v5.0.2 平均低约 3 分，主要因为换成了 FrontierPhysics | [v5.1 公告](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1) |
| **v5.0.2** | 2026 年 11 月至 12 月，具体日期未知 | Terminal-Bench 4.0 → 4.1，只改了验证器，已测模型用原有输出重新评分；FrontierCode-AA 2.0 的已有结果重新评分 | 未知 | [方法页版本记录](https://artificialanalysis.ai/methodology/intelligence-benchmarking) |
| **v5.0.1** | 2026 年 11 月，具体日期未知 | CritPt v2 的评分器更加稳健，所有模型的该项结果重新计算 | 未知 | [方法页版本记录](https://artificialanalysis.ai/methodology/intelligence-benchmarking) |
| **v5** | 2026-10-27 | 新增 2 项：FrontierCode 2.0、Terminal-Bench-Science。升级 3 项：HLE → HLE-Diamond、CritPt → CritPt v2 Hard Subset、AA-Omniscience → v1.1。移除 3 项：GDPval-AA v2.1、SciCode、AA-LCR v1.1。四大类调整为各占 25% | 未知 | [v5 公告](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5) |
| **v4.3.2** | 2026 年 9 月至 10 月，具体日期未知 | 改用 Crowd-BT 计算 GDPval-AA v2.1 与 AA-Briefcase v1.1 的评分 | 未知 | [方法页版本记录](https://artificialanalysis.ai/methodology/intelligence-benchmarking) |
| **v4.3.1** | 2026 年 9 月，具体日期未知 | 更换 AA-Briefcase 与 GDPval-AA v2 的裁判模型 | 未知 | [方法页版本记录](https://artificialanalysis.ai/methodology/intelligence-benchmarking) |
| **v4.3** | 2026-09-07 | AutomationBench-AA 取代 τ³-Banking，权重 5%；Terminal-Bench 2.1 → 4.0，权重 10%。共 10 项评测 | 未知 | [v4.3 公告](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v4-3) |

Source: Artificial Analysis。“未知”表示还没查到官方给出的日期或数字。CritPt v2 只是不再计入总分，完整的 70 题版仍是官方的独立评测。

同一个模型、同一个档位，在各版本的官方得分如下：

- **Claude Fable 5.2 (max)**：v5.0.2 为 65 分，v5.1 为 62 分。[价格与基准测试解读](/zh-cn/2026/11/10/claude-fable-5-2-pricing-benchmarks-analysis/)
- **GPT-6.3 Astra (max)**：[v5.0.2 为 64 分](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence)，v5.1 为 61 分。
- **Claude Opus 5.5 (max)**：[v4.3.2 为 58 分，v5 为 58 分，v5.1 为 55 分](https://artificialanalysis.ai/models/comparisons/claude-opus-5-5-vs-gpt-6-sol)。前两版同分只是巧合，同样不能直接比较。[发布解读](/zh-cn/2026/09/23/claude-opus-5-5-launch-benchmarks-pricing/)
- **GPT-6 Sol (max)**：[v4.3.2 为 48 分，v5.0.2 为 44 分](https://artificialanalysis.ai/models/gpt-6-sol)，v5.1 未知。[评分与选型](/zh-cn/2026/09/23/gpt-6-sol-luna-pricing-aa-review/)
- **Gemini 4 Carbon (high)**：v5.0.1 为 60 分，[v5.1 为 55 分](https://artificialanalysis.ai/models/gemini-4-carbon)。[评测与迁移指南](/zh-cn/2026/11/11/gemini-4-carbon-launch-benchmarks-pricing/)

“低约 3 分”是平均值，不能拿来给其他模型折算 v5.1 分数。要对比，就去模型页查同一版本的数据。

## v5.1 模型得分：Opus 5.6、Fable 5.2、GPT-6.3 Astra

| 模型 | 推理强度 | v5.1 得分（2026-12-22 查阅） | v5.1 单题成本 | 官方页面 |
|------|------|------|------|------|
| **Claude Opus 5.6** | max | **65** | US$11.56 | [模型页](https://artificialanalysis.ai/models/claude-opus-5-6) |
| **Claude Fable 5.2** | max | **62** | US$32.63 | [模型页](https://artificialanalysis.ai/models/claude-fable-5-2) |
| **GPT-6.3 Astra** | max | **61** | US$8.06 | [模型页](https://artificialanalysis.ai/models/gpt-6-3-astra) |

Source: Artificial Analysis

在 v5.1 中，Claude Opus 5.6 比 Claude Fable 5.2 高 3 分，比 GPT-6.3 Astra 高 4 分。Fable 5.2 只比 Astra 高 1 分，单题成本却约为 4 倍。官方页面显示的是整数，只差 1 分时先看成本。

这张表只列了三个模型的 max 档，不是完整排名。实时排名看官方 [Leaderboards → Models](https://artificialanalysis.ai/leaderboards/models)。

## 总分、单题成本、推理强度怎么一起看

**先定下能接受的分数，再从达标的档位里挑单题成本最低的。** 同一个模型会按推理强度（reasoning effort）拆成多行，比如 max、xhigh、low，得分和成本差距很大。以 Claude Opus 5.6 在 v5.1 的官方数据为例：

| Claude Opus 5.6 推理强度 | v5.1 得分（2026-12-22 查阅） | v5.1 单题成本 |
|------|------|------|
| max | 65 | US$11.56 |
| xhigh | 62 | US$3.48 |
| low | 59 | US$1.44 |

Source: [Artificial Analysis 的 Claude Opus 5.6 模型页](https://artificialanalysis.ai/models/claude-opus-5-6)，页面上还有 high 和 medium 两档。

max 比 low 高 6 分，单题成本约为 8 倍（11.56 ÷ 1.44）。在这三档里可以这样选：

1. **定分数底线。** 查一下你现在用着顺手的模型在 v5.1 是多少分，拿它当底线。
2. **挑达标档位里最便宜的。** 59 分够用就选 low；要 62 分就选 xhigh，成本约为 max 的三成；非 65 分不可才上 max。
3. **拿自己的任务试跑。** 结果不达标，再往上调一档。

单题成本也会随版本变化。Claude Fable 5.2 (max) 在 v5.0.2 是 US$26.54，在 v5.1 是 US$32.63。得分和成本要取自同一个版本，不能新旧混用。

## Artificial Analysis Intelligence Index 是什么？v5.1 的 9 项评测

**Artificial Analysis Intelligence Index** 是 9 项评测加权后的总分，分数越高，综合能力越强。v5.1 分为四大类，[官方权重](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1)如下：

| 类别（各占 25%） | v5.1 评测及权重 |
|------|------|
| Knowledge Work（知识工作） | AA-Briefcase v1.1 15%、AutomationBench-AA v1.5 5%、GDP.pdf v1.1 5% |
| Coding（编程） | FrontierCode-AA 2.0 15%、Terminal-Bench 4.1 10% |
| Science（科学） | Terminal-Bench-Science 0.1 15%、FrontierPhysics 10% |
| General（综合） | AA-Omniscience v1.1 15%（正确率 10%、不产生幻觉 5%）、HLE-Diamond 10% |

网站上**带小灯泡图标的是推理（Reasoning）模型**。这类模型回答前会先消耗思考 Token，成本和等待时间都会增加。

## 速度、延迟与成本怎么看

下面的首页截图拍摄于 2026 年 8 月，当时的指数版本是 v4.1.1。截图只用来帮你找到图表位置，里面的分数不能和 v5.1 比较。

![Artificial Analysis 首页 Intelligence、Speed、Cost per Task 三张重点图（2026 年 8 月截图，指数版本 v4.1.1）](01_homepage_highlights.jpg)

首页和 Models 页的指标口径如下（来自官方 [Performance Benchmarking 方法论](https://artificialanalysis.ai/methodology/performance-benchmarking)及图表说明）：

| 指标 | 口径 | 适用场景 |
|------|------|------|
| **Output Speed**（tokens/s） | 收到第一个 chunk 之后，每秒收到的 Token 数 | 长文本生成、流式输出体验 |
| **Latency / Time to First Token** | 从发出请求到收到第一个 Token 的秒数 | 实时对话、代码补全 |
| **Time to First Answer Token** | 计入推理模型“思考时间”后，收到第一个答案 Token 的秒数 | 推理模型的真实等待时长 |
| **End-to-End Response Time** | 输出 500 个 Token 所需秒数，含首包延迟和思考时间 | 单次请求的总耗时 |
| **Cost per Task**（单题成本，美元） | 每项评测按输入、缓存、推理和答案 Token 计费，取每题平均值，再按指数权重加权 | 衡量“把活干完”的真实成本 |
| **Price**（美元 / 百万 Token） | 缓存命中、输入、输出的官方单价，以及 Blended Price | 估算自己的 API 账单 |

速度数据取自模型厂商的官方 API，没有官方 API 时取多家服务商的中位数；每天测 8 次，页面展示**过去 72 小时的中位数（P50）**，因此会随高峰时段和服务商负载波动。

**推理强度越高，等得越久。** 2026 年 10 月 19 日的[官方榜单](https://artificialanalysis.ai/leaderboards/models)上，Claude Opus 5.5 (max) 要等 562.75 秒才收到第一个 chunk，(high) 是 40.49 秒。max 适合后台批处理和智能体任务，不适合要求秒级响应的交互界面。

**Cost per Task 比官方单价更有参考意义**：推理模型单价看着便宜，但思考 Token 一多，单题成本可能反而超过单价更贵的模型。想看总账，可以用 Models 页的 **Cost to Run Artificial Analysis Intelligence Index**，它把跑完整套评测的费用拆成 Output、Reasoning、Cache 等部分。

![Cost to Run Artificial Analysis Intelligence Index 堆叠图，拆分输出、推理与缓存成本（2026 年 8 月截图）](02_pareto_quality_cost.jpg)

## 用帕累托前沿找高性价比模型

Models 页的 **Intelligence Index vs. Cost per Task** 散点图是选型最实用的一张图：

- **纵轴**是智能得分（越高越强），**横轴**是 Cost per Task（越靠左越便宜）。
- **左上角的 Most attractive quadrant** 就是又强又便宜的区域。
- **Pareto line（帕累托前沿线）** 把“同价位最强、同分数最便宜”的模型连成一条边界。线上的模型是各自价位的最优解；离线越远，说明已经有模型比它更强也更便宜，可以直接排除。

同一区域还有 **Intelligence Index vs. Time per Task**、**vs. Output Speed**、**vs. End-to-End Response Time**，读法一样，只是把成本换成了耗时。

## Artificial Analysis 网站有哪些页面

公开页面可以免费查看（另有付费的 Premium）。做模型选型时最常用的是这几个页面：

| 页面 | 用途 |
|------|------|
| [Models](https://artificialanalysis.ai/models) | 全部图表：智能、Token 消耗、成本、速度、延迟、端到端耗时、上下文窗口 |
| [Leaderboards → Models](https://artificialanalysis.ai/leaderboards/models) | 一张表汇总 Intelligence Index、Cost per Task、输出速度和延迟 |
| [Coding Agents](https://artificialanalysis.ai/agents/coding-agents) | 编程智能体的 Coding Agent Index、单题耗时与费用 |
| [Model Recommender](https://artificialanalysis.ai/models/recommend) | 用滑块设置智能／速度／成本权重，生成推荐模型 |
| Leaderboards → Providers | 同一个开源模型在不同云厂商上的速度和价格 |
| Image、Video、Speech | 图像、视频、语音模型的盲测竞技场与榜单 |

如果还想了解它和 LMArena、SWE-bench 等榜单的区别，可以先看[AI 模型排行榜到底怎么看？LMArena、SWE-bench、LiveBench 与 12 个关键评测指标深度解析](/zh-cn/2026/08/31/ai-model-leaderboards-benchmark-metrics/)。

## 不同场景该看哪张图

| 场景 | 优先看 | 判断方法 |
|------|------|------|
| 实时对话、语音助手、IDE 补全 | **Latency**、**Output Speed** | 选首 Token 延迟低、吞吐高的模型或低推理档位 |
| 高并发 API 调用、批量文档处理 | **Intelligence Index vs. Cost per Task** | 在帕累托前沿上找分数够用的最便宜模型 |
| 编程智能体（Claude Code、Codex 这类工具） | **Coding Agents** 页 | 得分、单题耗时、单题费用一起看 |
| 金融、法律、医疗等垂直行业 | **Capability Indexes** | 看对应行业的子指数，而不是总分 |
| 私有化部署开源模型或挑选云厂商 | **Leaderboards → Providers** | 同一模型在不同服务商上的速度与价格 |
| 仍然拿不定主意 | **Model Recommender** | 按权重生成推荐列表 |

![Artificial Analysis 输出速度柱状图与 Time per Task 图表（2026 年 8 月截图）](03_speed_latency.jpg)

**Coding Agents 页**用的是另一套指数，版本号与 Intelligence Index 各自独立。**Coding Agent Index v1.5** 由三项评测等权重构成，每题跑 3 次，取 pass@1 平均值：

- **DeepSWE v1.1**（Datacurve）：113 道真实软件工程任务
- **Terminal-Bench 4.0**（Laude Institute）：66 道终端智能体任务
- **SWE-Atlas-QnA**（Scale AI）：124 道代码库技术问答

页面还提供单题耗时、费用、Token 消耗，以及安全拒答率和 Reward Hacking 比例。几个模型分数只差几分时，耗时和费用往往才决定日常开发是否顺手。工具层面的差异可以看[AI 编程工具对比：Claude Code、Codex、Cursor 怎么选？](/zh-cn/2026/05/06/claude-code-vs-codex-vs-cursor/)。

![Artificial Analysis Coding Agent Benchmarks 页面（2026 年 8 月截图，当时为 v1.3）](04_coding_agents.jpg)

**Model Recommender** 一共 5 步：第一步用滑块设定 Intelligence、Speed、Cost 的重要程度，最后按权重输出推荐模型。

![Artificial Analysis Model Recommender 优先级滑块（2026 年 8 月截图）](05_model_recommender.jpg)

## Artificial Analysis 的局限

- **总分是平均值**：v5.1 里编程和科学合计占 50%，如果你的业务是翻译、客服或简单分类，总分排名不一定反映真实效果。
- **速度随服务商和时段波动**：72 小时中位数适合横向对比，不代表上线后的 P95 延迟。
- **价格以官方定价为准**：上线前去各家官方定价页核实，并把缓存、批处理折扣算进去。
- **最终还是要用自己的数据测**：官方提供 **Optima**，可以用自己的任务构建自定义评测；也可以挑出前 2–3 名候选模型，拿 20–50 条真实业务样本实测。

## 常见问题

### 模型分数变低，是变笨了吗？

不一定，先看是不是换了版本。版本不同，题目和评分方式就可能不同，掉分不等于模型退步。

### v5 和 v5.1 的分数能直接比吗？

不能。两个版本的评测内容不同，要比就看两个模型在同一版本的得分。

### 直接选总分最高的就行吗？

不一定，要看用途和单题成本。先找出分数够用的档位，再选其中最便宜的。

如果你用的是包月方案写代码，接着看 [AI 编程订阅对比](/zh-cn/2026/09/14/ai-coding-tools-subscription-comparison/)。
