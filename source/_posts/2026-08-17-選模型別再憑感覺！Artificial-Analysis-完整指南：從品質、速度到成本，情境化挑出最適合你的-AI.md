---
title: "Artificial Analysis 是什麼？v5.1 指數、舊分數差異與模型成本怎麼看"
description: "Artificial Analysis 指數目前是 v5.1，2026-12-18 發布，不同版本的分數不能直接比。本文有版本對照表、v5.1 模型分數，以及用總分、每題成本和思考強度挑模型的方法。"
translation_key: artificial-analysis-definitive-guide-llm-selection
translations:
  en: /en/2026/08/17/artificial-analysis-definitive-guide-llm-selection/
  zh-CN: /zh-cn/2026/08/17/artificial-analysis-definitive-guide-llm-selection/
categories:
  - AI 科技
tags:
  - AI
  - LLM
  - Artificial Analysis
  - 軟體工程
date: 2026-08-17 14:13:06
updated: 2026-12-22 08:00:00
---

![Artificial Analysis AI 模型排行榜與 Intelligence Index、速度、成本評測教學封面](cover.jpg)

**Artificial Analysis Intelligence Index 目前是 v5.1，2026-12-18 發布。不同版本的分數不能直接比。** 看到模型分數變低，先確認是不是換了版本：Claude Fable 5.2 (max) 在 v5.0.2 是 65 分，在 v5.1 是 62 分，模型和設定相同，變的是評測。官方說 v5.1 的分數[平均比 v5.0.2 低約 3 分](https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index)。來源：[v5.1 官方公告](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1)，更新與查閱日期：2026-12-22。

[Artificial Analysis](https://artificialanalysis.ai/) 是獨立的 AI 模型評測網站，用同一套題目和 API 測速環境，比較各家 LLM 多聰明、多快、多貴。挑模型時，先定可接受的分數，再從達標的設定裡挑每題成本最低的。

<!--more-->

## v4.3 到 v5.1 改了什麼？版本對照表

| 版本（2026-12-22 查閱） | 發布日 | 改了哪些評測 | 對分數的影響 | 官方連結 |
|------|------|------|------|------|
| **v5.1（現行）** | 2026-12-18 | 9 項評測中 3 項有變，其餘 6 項不變。FrontierPhysics 取代 CritPt v2（Hard Subset），權重同為 10%；AutomationBench-AA v1.0.6 → v1.5；GDP.pdf v1.0 → v1.1 | 比 v5.0.2 平均約低 3 分，主因是換成 FrontierPhysics | [v5.1 公告](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1) |
| **v5.0.2** | 2026 年 11 月至 12 月，確切日期未知 | Terminal-Bench 4.0 → 4.1，只改驗證器，已測模型用原本的輸出重新評分；FrontierCode-AA 2.0 的既有結果重新評分 | 未知 | [方法頁版本紀錄](https://artificialanalysis.ai/methodology/intelligence-benchmarking) |
| **v5.0.1** | 2026 年 11 月，確切日期未知 | CritPt v2 的評分器改得更穩健，所有模型的這項結果重算 | 未知 | [方法頁版本紀錄](https://artificialanalysis.ai/methodology/intelligence-benchmarking) |
| **v5** | 2026-10-27 | 新增 2 項：FrontierCode 2.0、Terminal-Bench-Science。升級 3 項：HLE → HLE-Diamond、CritPt → CritPt v2 Hard Subset、AA-Omniscience → v1.1。移除 3 項：GDPval-AA v2.1、SciCode、AA-LCR v1.1。四大類改為各 25% | 未知 | [v5 公告](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5) |
| **v4.3.2** | 2026 年 9 月至 10 月，確切日期未知 | 改用 Crowd-BT 計算 GDPval-AA v2.1 與 AA-Briefcase v1.1 的評分 | 未知 | [方法頁版本紀錄](https://artificialanalysis.ai/methodology/intelligence-benchmarking) |
| **v4.3.1** | 2026 年 9 月，確切日期未知 | 更換 AA-Briefcase 與 GDPval-AA v2 的評審模型 | 未知 | [方法頁版本紀錄](https://artificialanalysis.ai/methodology/intelligence-benchmarking) |
| **v4.3** | 2026-09-07 | AutomationBench-AA 取代 τ³-Banking，權重 5%；Terminal-Bench 2.1 → 4.0，權重 10%。共 10 項評測 | 未知 | [v4.3 公告](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v4-3) |

Source: Artificial Analysis。「未知」是還沒查到官方寫出的日期或數字。CritPt v2 只是不再計入總分，完整的 70 題版仍是官方的獨立評測。

同一個模型、同一個設定，各版的官方分數如下：

- **Claude Fable 5.2 (max)**：v5.0.2 為 65 分，v5.1 為 62 分。[評測與價格分析](/2026/11/10/Claude-Fable-5-2-是什麼？價格、評測與-Opus-5-5-差異完整分析/)
- **GPT-6.3 Astra (max)**：[v5.0.2 為 64 分](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence)，v5.1 為 61 分。
- **Claude Opus 5.5 (max)**：[v4.3.2 為 58 分，v5 為 58 分，v5.1 為 55 分](https://artificialanalysis.ai/models/comparisons/claude-opus-5-5-vs-gpt-6-sol)。前兩版同分只是巧合，一樣不能直接比。[上線解析](/2026/09/23/Claude-Opus-5-5-上線：AA-登頂、價格降幅與完整評測解析/)
- **GPT-6 Sol (max)**：[v4.3.2 為 48 分，v5.0.2 為 44 分](https://artificialanalysis.ai/models/gpt-6-sol)，v5.1 未知。[評分與選型](/2026/09/23/GPT-6-Sol、Luna-上線：Artificial-Analysis-評分、價格與選型/)
- **Gemini 4 Carbon (high)**：v5.0.1 為 60 分，[v5.1 為 55 分](https://artificialanalysis.ai/models/gemini-4-carbon)。[評測與遷移指南](/2026/11/11/Gemini-4-Carbon-上線：評測、價格與-Fable-5-2、Argon-差異分析/)

「約低 3 分」是平均值，不能拿來替其他模型換算 v5.1 分數。要比較，就去模型頁查同一版的數字。

## v5.1 模型分數：Opus 5.6、Fable 5.2、GPT-6.3 Astra

| 模型 | 思考強度 | v5.1 分數（2026-12-22 查閱） | v5.1 每題成本 | 官方頁 |
|------|------|------|------|------|
| **Claude Opus 5.6** | max | **65** | US$11.56 | [模型頁](https://artificialanalysis.ai/models/claude-opus-5-6) |
| **Claude Fable 5.2** | max | **62** | US$32.63 | [模型頁](https://artificialanalysis.ai/models/claude-fable-5-2) |
| **GPT-6.3 Astra** | max | **61** | US$8.06 | [模型頁](https://artificialanalysis.ai/models/gpt-6-3-astra) |

Source: Artificial Analysis

在 v5.1，Claude Opus 5.6 比 Claude Fable 5.2 高 3 分，比 GPT-6.3 Astra 高 4 分。Fable 5.2 只比 Astra 高 1 分，每題成本卻約是 4 倍。官方頁顯示的是整數，差 1 分時先看成本。

這張表只列三個模型的 max 設定，不是完整排名。即時排名看官方 [Leaderboards → Models](https://artificialanalysis.ai/leaderboards/models)。

## 總分、每題成本、思考強度怎麼一起看

**先定可接受的分數，再從達標的設定裡挑每題成本最低的。** 同一個模型會依思考強度（reasoning effort）拆成多筆，例如 max、xhigh、low，分數和成本差很多。拿 Claude Opus 5.6 在 v5.1 的官方數字來看：

| Claude Opus 5.6 思考強度 | v5.1 分數（2026-12-22 查閱） | v5.1 每題成本 |
|------|------|------|
| max | 65 | US$11.56 |
| xhigh | 62 | US$3.48 |
| low | 59 | US$1.44 |

Source: [Artificial Analysis 的 Claude Opus 5.6 模型頁](https://artificialanalysis.ai/models/claude-opus-5-6)，頁面另有 high 與 medium。

max 比 low 高 6 分，每題成本約是 8 倍（11.56 ÷ 1.44）。照這三個設定挑：

1. **定分數底線。** 查你現在用得順手的模型在 v5.1 幾分，拿它當底線。
2. **挑達標裡最便宜的。** 59 分夠用就選 low；要 62 分就選 xhigh，成本約是 max 的三成；非要 65 分才用 max。
3. **拿自己的工作試跑。** 結果不合格，再往上調一級。

每題成本也會隨版本變。Claude Fable 5.2 (max) 在 v5.0.2 是 US$26.54，在 v5.1 是 US$32.63。分數和成本要取自同一版，不能一個用舊的、一個用新的。

## Artificial Analysis Intelligence Index 是什麼？v5.1 的 9 項評測

**Artificial Analysis Intelligence Index** 是 9 項評測加權後的總分，分數越高，整體能力越強。v5.1 分成四大類，[官方權重](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1)如下：

| 類別（各 25%） | v5.1 評測與權重 |
|------|------|
| Knowledge Work（知識工作） | AA-Briefcase v1.1 15%、AutomationBench-AA v1.5 5%、GDP.pdf v1.1 5% |
| Coding（程式） | FrontierCode-AA 2.0 15%、Terminal-Bench 4.1 10% |
| Science（科學） | Terminal-Bench-Science 0.1 15%、FrontierPhysics 10% |
| General（綜合） | AA-Omniscience v1.1 15%（正確率 10%、不產生幻覺 5%）、HLE-Diamond 10% |

網站上的**小燈泡圖示代表推理（Reasoning）模型**。這類模型會先產生思考 Token，成本和等待時間都會增加。

## 速度、延遲與成本怎麼看

下面的首頁截圖是 2026 年 8 月拍的，當時指數是 v4.1.1。圖只用來認位置，裡面的分數不能和 v5.1 比。

![Artificial Analysis 首頁的 Intelligence、Speed、Cost per Task 三張重點圖（2026 年 8 月截圖，指數版本 v4.1.1）](01_homepage_highlights.jpg)

首頁與 Models 頁的指標定義如下（依官方 [Performance Benchmarking 方法論](https://artificialanalysis.ai/methodology/performance-benchmarking) 與圖表說明）：

| 指標 | 定義 | 怎麼用 |
|------|------|------|
| **Output Speed**（tokens/s） | 收到第一個 chunk 之後，每秒收到的 Token 數 | 長文生成、串流體感 |
| **Latency / Time to First Token** | 送出請求到收到第一個 Token 的秒數 | 即時對話、補全 |
| **Time to First Answer Token** | 推理模型含「思考時間」後，收到第一個答案 Token 的秒數 | 推理模型的實際等待感 |
| **End-to-End Response Time** | 輸出 500 個 Token 所需秒數，含延遲與思考時間 | 單次請求總等待時間 |
| **Cost per Task**（每題成本，USD） | 每項評測依輸入、快取、推理與答案 Token 計價，取每題平均，再按指數權重加權 | 比較「完成工作的實際成本」 |
| **Price**（USD / 1M Tokens） | 各模型的快取命中、輸入、輸出牌價與 Blended Price | 估算自己的 API 帳單 |

速度數字取自模型原廠 API，或多家供應商的中位數；每天測 8 次，顯示**過去 72 小時的中位數（P50）**，所以會隨尖峰時段與供應商負載變動。

**思考越深，等越久。** 2026 年 10 月 19 日的[官方排行榜](https://artificialanalysis.ai/leaderboards/models)上，Claude Opus 5.5 (max) 要等 562.75 秒才收到第一個 chunk，(high) 是 40.49 秒。max 適合背景批次與代理任務，不適合需要即時回應的介面。

**Cost per Task 比牌價更有參考價值**：推理模型牌價便宜但思考 Token 多時，實際帳單可能比牌價貴的模型還高。若要看總額，Models 頁的 **Cost to Run Artificial Analysis Intelligence Index** 會把跑完整套評測的費用拆成 Output、Reasoning、Cache 等部分。

![Cost to Run Artificial Analysis Intelligence Index 堆疊圖，拆分輸出、推理與快取成本（2026 年 8 月截圖）](02_pareto_quality_cost.jpg)

## 用帕雷托前沿挑性價比模型

Models 頁的 **Intelligence Index vs. Cost per Task** 散點圖是選型最實用的一張圖：

- **縱軸**是智能分數（越上面越強），**橫軸**是 Cost per Task（越左邊越便宜）。
- **左上的 Most attractive quadrant** 是又強又便宜的區域。
- **Pareto line（帕雷托前沿線）** 連起「同價位最強、同分數最便宜」的模型。落在線上的是該價位的最佳選擇；離線越遠的模型，代表已有別的模型又強又便宜，可以直接跳過。

同一區還有 **Intelligence Index vs. Time per Task**、**vs. Output Speed**、**vs. End-to-End Response Time**，用法相同，只是把成本換成時間。

## Artificial Analysis 網站有哪些頁面

公開頁面可免費瀏覽（另有付費 Premium）。選 LLM 最常用的是下列幾頁：

| 頁面 | 用途 |
|------|------|
| [Models](https://artificialanalysis.ai/models) | 所有圖表：智能、Token 用量、成本、速度、延遲、端對端時間、上下文長度 |
| [Leaderboards → Models](https://artificialanalysis.ai/leaderboards/models) | 一張表看完 Intelligence Index、Cost per Task、輸出速度、延遲 |
| [Coding Agents](https://artificialanalysis.ai/agents/coding-agents) | 寫程式代理的 Coding Agent Index、單題耗時與花費 |
| [Model Recommender](https://artificialanalysis.ai/models/recommend) | 拉滑桿設定智能／速度／成本權重，推薦模型 |
| Leaderboards → Providers | 同一個開源模型在不同雲端供應商上的速度與價格 |
| Image、Video、Speech | 圖片、影片、語音模型的盲測競技場與排行 |

如果你還在比較 LMArena、SWE-bench 等其他榜單的差異，可以先看[AI 模型排行榜怎麼看？LMArena、SWE-bench、LiveBench 與 12 個關鍵指標](/2026/08/31/AI-模型排行榜怎麼看？LMArena、SWE-bench、LiveBench-與-12-個關鍵指標完整解析/)。

## 不同情境該看哪張圖

| 情境 | 優先看 | 判斷方式 |
|------|------|------|
| 即時聊天、語音助理、IDE 補全 | **Latency**、**Output Speed** | 選首 Token 延遲低、速度高的模型或低推理設定 |
| 大量 API 呼叫、批次文件處理 | **Intelligence Index vs. Cost per Task** | 挑帕雷托前沿上、分數夠用的最便宜模型 |
| Coding Agent（Claude Code、Codex 這類工具） | **Coding Agents** 頁 | 分數、Time per Task、Cost per Task 一起看 |
| 金融、法律、醫療等產業 | **Capability Indexes** | 看對應產業的子指數，而非總分 |
| 開源模型自架或選雲端供應商 | **Leaderboards → Providers** | 同模型不同供應商的速度與價格 |
| 拿不定主意 | **Model Recommender** | 依權重產生推薦清單 |

![Artificial Analysis 輸出速度長條圖與 Time per Task 圖表（2026 年 8 月截圖）](03_speed_latency.jpg)

**Coding Agents 頁**用的是另一個指數，版本號和 Intelligence Index 分開算。**Coding Agent Index v1.5** 由三項評測等權重組成，每題跑 3 次取 pass@1 平均：

- **DeepSWE v1.1**（Datacurve）：113 題真實軟體工程任務
- **Terminal-Bench 4.0**（Laude Institute）：66 題終端機代理任務
- **SWE-Atlas-QnA**（Scale AI）：124 題程式庫技術問答

同頁另有單題耗時、花費、Token 用量，以及安全拒答率與 Reward Hacking 比率。分數差幾分時，耗時與花費往往才是決定日常是否好用的因素。工具層面的差異可參考[AI coding 工具比較：Claude Code、Codex、Cursor 怎麼選？](/2026/05/06/AI-coding-工具比較：Claude-Code、Codex、Cursor-怎麼選？/)。

![Artificial Analysis Coding Agent Benchmarks 頁面（2026 年 8 月截圖，當時為 v1.3）](04_coding_agents.jpg)

**Model Recommender** 共 5 個步驟，第一步用滑桿設定 Intelligence、Speed、Cost 的重要程度，最後依權重產生推薦模型。

![Artificial Analysis Model Recommender 的優先順序滑桿（2026 年 8 月截圖）](05_model_recommender.jpg)

## 使用 Artificial Analysis 的限制

- **總分是平均值**：v5.1 的程式與科學合計佔 50%，你的工作若是翻譯、客服或單純分類，總分高低不一定反映實際表現。
- **速度會隨供應商與時段變動**：72 小時中位數適合比較，不代表你上線後的 P95 延遲。
- **價格以官方牌價為準**：下單前請到各家官方定價頁確認，並自己加上快取、批次折扣的效果。
- **最後仍要用自己的資料測**：官方另有 **Optima** 可用自己的任務建立自訂評測；也可以拿前 2–3 名候選模型，用 20–50 筆真實案例實測。

## 常見問題

### 模型分數變低，是變笨了嗎？

不一定，先看是不是換了版本。版本不同，題目和評分方式就可能不同，分數下降不等於模型退步。

### v5 和 v5.1 的分數能直接比嗎？

不能。兩版的評測內容不同，要比就用兩個模型在同一版的分數。

### 選總分最高的就好嗎？

不一定，要看用途與每題成本。先找出分數夠用的設定，再挑其中最便宜的。

如果你是用月費方案寫程式，接著看 [AI 寫程式訂閱比較](/2026/09/14/ai-coding-tools-subscription-comparison/)。
