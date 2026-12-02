---
title: "Amazon Ergo 上市深入淺出：1.1 兆參數開源權重模型、2,200 Token/s 原理與實測定位全解析"
date: 2026-12-02 10:00:00
updated: 2026-12-02 10:00:00
description: "AWS re:Invent 2026 發表首款開源權重模型 Amazon Ergo！本文深入淺出解析其 1.1 兆參數 MoE 架構、100 萬上下文、DeepSWE 跑分對比、Trainium3SR 每秒 2,200 Token 原理，以及定價與選型建議。"
permalink: 2026/12/02/Amazon-Ergo-深入淺出解析/
translation_key: amazon-ergo-open-weights-model-guide
translations:
  zh-CN: /zh-cn/2026/12/02/amazon-ergo-open-weights-model-guide/
  en: /en/2026/12/02/amazon-ergo-open-weights-model-guide/
categories:
  - AI 科技
tags:
  - AI
  - AI Agent
  - LLM
  - 軟體工程
  - 開發工具
  - 獨立開發者
---

![深藍色現代扁平向量插畫描繪發光的多面體神經網路立方與琥珀橘和電光藍資料流匯入高速晶片與程式碼符號，象徵 Amazon Ergo 開放權重模型與 Trainium3SR 硬體加速架構](cover.jpg)

2026 年 12 月 1 日，亞馬遜在 **AWS re:Invent 2026** 丟出一顆讓開發者圈立刻沸騰的震撼彈：正式發表由 **Amazon Frontier Model Research（FMR）** 團隊打造的首款大型開放權重模型——**Amazon Ergo**。如果你平常只把它當成「又一個大廠自研 LLM」，可能會錯過這次發表真正可怕的地方。

用一句白話總結 **Amazon Ergo** 的戰略定位：**它不是為了陪你聊天寫詩而生的通用模型，而是亞馬遜拿「1.1 兆參數開源權重 + 自研 SRAM 加速晶片 + 0.3 折快取定價」三拳合體，專門衝著企業級寫程式 Agent（Coding Agent）與長程自動化工作流而來的重型武器。**這篇文章會避開枯燥的論文黑話，從架構設計、每秒 2,200 Token 的硬體黑科技、真實跑分優缺點，一路講到授權紅線與上手方式，帶你一次看懂它到底值不值得馬上切換。

<!--more-->

## 一句話看懂 Amazon Ergo：規格與核心定位總覽

過去大家提到 AWS 的自研模型，多半只想到主打輕量便宜的 **Amazon Nova** 系列，真正寫程式還是得掏錢買 Anthropic 或 OpenAI。但這次 **Amazon Ergo** 的野心完全不同——它是亞馬遜首度把前線級（Frontier）模型以開放權重形式放上 [Hugging Face（Amazon-FMR/Ergo）](https://huggingface.co/Amazon-FMR/Ergo)，同時在 [Amazon Bedrock](https://aws.amazon.com/bedrock/) 提供託管 API。

先看最關鍵的一手規格整理，一分鐘抓到全貌：

| 項目 | Amazon Ergo 官方規格與定位 |
| :--- | :--- |
| **開發團隊與定位** | Amazon Frontier Model Research（FMR），專攻軟體工程與長程 AI Agent |
| **模型架構** | Mixture-of-Experts（MoE）Transformer，共 64 層（1 層 Dense + 63 層 MoE） |
| **參數量** | 總參數 **1.1 兆（1.1T）**，每個 Token 僅啟用 **550 億（55B）** 參數 |
| **上下文與輸出上限** | 原生 **100 萬 Token（1,048,576）** 上下文，單次最長輸出 **131,072 Token** |
| **推論速度（Bedrock）** | 標準版（Trainium3）**超過 400 Token/s**；Turbo Preview（Trainium3SR）最高 **2,200 Token/s** |
| **API 定價（Bedrock）** | 輸入 **$1.00 / 百萬 Token**、快取讀取 **$0.03 / 百萬 Token**、輸出 **$3.00 / 百萬 Token** |
| **開放權重版本** | MXFP4（約 626 GB）、MXFP8（約 1.17 TB）、BF16（約 2.22 TB），另附 3B 草稿模型 |
| **授權條款** | **Amazon Ergo Open-Weights License**（商業自用免費，年營收逾 2,000 萬美元 MaaS 需另簽約） |

看到這裡你應該馬上發現兩個亮點：**大得像旗艦（1.1T 參數、1M 上下文），跑起來卻快又便宜（最高 2,200 Token/s、快取輸入只要 3 美分）**。這背後靠的不是奇蹟，而是兩個非常扎實的工程決策。

## 拆解架構：1.1 兆總參數只啟用 550 億，MoE 怎麼做到又大又快？

聽到「1.1 兆參數」，很多人的第一反應是：這跑起來豈不是慢到天荒地老？

要理解 **Amazon Ergo** 為什麼能同時擁有超大容量與輕快體感，可以用**大型醫學中心看診**來想像：這家醫院總共聘了 **256 位各科頂尖專科醫師**（路由專家），另外還有 **1 位全科總醫師**（共享專家）隨時坐鎮。當你拿著一張病歷（一個 Token）走進診間時，系統不會把 257 位醫師全部叫來開大會，而是由分診台（Router）瞬間挑出**最對口的 8 位專科醫師**，加上那位常駐的總醫師一起會診。

對應回 Ergo 的實際硬體與模型結構，它做了三件很聰明的取捨：

1. **高稀疏度 MoE（8 / 256 路由專家 + 1 共享專家）**：全模型 64 層中，第 1 層是標準 Dense 層，後面 63 層全是 MoE 層。每個專家採用無閘控的 **ReLU 平方（ReLU²）** 激活函數並搭配獨立的輸出 RMSNorm。這樣一來，整個模型塞進了 1.1 兆參數的知識量，但每個字真正動用到的算力只有 **550 億參數（約 5%）**。
2. **混合滑動視窗注意力，撐住 100 萬 Token 不爆記憶體**：要在 100 萬 Token 的大型程式碼庫裡保持流暢，如果每一層都做全域注意力計算，KV Cache 會直接把記憶體吃光。Ergo 採用 **GQA（Grouped-Query Attention，64 組 Query 頭配 8 組 KV 頭）**，並把 64 層切分成 **48 層區域滑動視窗（Local Sliding Window）** 穿插 **16 層全域注意力（Global Attention）**，既保住跨檔案的長距離推理，又把記憶體壓力壓低數倍。
3. **自帶 3B 推測解碼搭檔**：亞馬遜還同步釋出了一個只有 30 億參數的伴生草稿模型 `Amazon-FMR/Ergo-dspark`，搭配推測解碼（Speculative Decoding）先快速草擬多個候選 Token，再讓主模型一次驗證，大幅減少自迴歸生成的等待次數。

```mermaid
flowchart TD
    classDef plan fill:#e0f2fe,stroke:#0284c7,stroke-width:2px,color:#0f172a;
    classDef gate fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#78350f;
    classDef dev fill:#ede9fe,stroke:#7c3aed,stroke-width:2px,color:#3b0764;
    classDef test fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#14532d;
    classDef done fill:#059669,stroke:#047857,stroke-width:2px,color:#ffffff;

    In(["1. 開發者輸入任務與 Repo 上下文<br>最高支援 100 萬 Token"]):::plan
    Prefill["2. Prefill 階段：Trainium3 晶片<br>高速吞下龐大程式碼並建立 KV Cache"]:::dev
    Attn["3. 混合注意力層運作<br>48 層區域滑動視窗 + 16 層全域注意力"]:::dev
    Router["4. MoE 路由分流閘門<br>256 位專家中僅喚醒 8 位 + 1 位共享專家<br>單次啟用 55B 參數"]:::gate
    Decode["5. Decode 階段：Trainium3SR 接手<br>權重常駐晶片內高速 SRAM 消除記憶體牆"]:::test
    Out(["6. 極速輸出程式碼與工具呼叫<br>標準 400+ Token/s ｜ Turbo 最高 2,200 Token/s"]):::done

    In --> Prefill
    Prefill --> Attn
    Attn --> Router
    Router --> Decode
    Decode --> Out
```

## 每秒 2,200 Token 是怎麼辦到的？看懂 Trainium3SR 的「算寫分離」

這次發表最讓硬體工程師眼睛一亮的，其實不只是模型本身，而是 AWS 同步端出來的 **Trainium3SR** 硬體堆疊。很多人納悶：為什麼同樣是 55B 啟用參數，一般 GPU 跑個 80 到 150 Token/s 就已經很快，Ergo 在標準版 Trainium3 上能跑 **400+ Token/s**，開了 **Turbo 模式（Preview）** 居然能衝到 **2,200 Token/s**？

要看懂這件事，只要把 AI 回答問題拆成考試的兩個階段：

- **第一階段 Prefill（讀題目）**：把你丟進去的幾十萬字程式碼一口氣讀完、整理重點筆記（KV Cache）。這一步可以大量平行計算，吃的是**純算力**。
- **第二階段 Decode（寫答案）**：一個字、一個字往外吐。麻煩的是，每吐出一個新 Token，晶片都得把龐大的模型權重從外部的高頻寬記憶體（HBM）搬進運算核心讀過一遍。這時候運算單元其實大多數時間在發呆等資料送過來，也就是業界常說的**記憶體牆（Memory Wall）**。

傳統做法是把讀題目跟寫答案塞在同一顆 GPU 上硬扛，結果兩邊互相拖累。AWS 的解法叫做 **Disaggregated Prefill & Decode（分離式預填充與解碼）**：

- 吃算力的 **Prefill** 交給 3 奈米製程的 **Trainium3** 晶片全力消化。
- 卡頻寬的 **Decode** 則直接移交給專門設計的伴生晶片 **Trainium3SR**——它把超大量的 **SRAM（靜態隨機存取記憶體）** 直接做在晶片內部，讓模型權重常駐在離運算核心最近的「超快書桌」上，完全繞過外部記憶體的搬運延遲。

對一般聊天來說，每秒 100 字和每秒 2,200 字差別也許不大，因為人眼根本看不了那麼快。但對於**自主寫程式 Agent**（例如同時改 15 個檔案、跑測試、看報錯、再修 Bug 循環 20 輪）而言，這代表過去要喝杯咖啡等 3 分鐘的 Agent 迴圈，現在不到 15 秒就跑完一輪——開發者的心流不再被打斷，這才是 2,200 Token/s 真正的殺傷力。

## 跑分實話實說：Amazon Ergo 到底贏了誰、輸給誰？

大廠發表會最愛挑對自己有利的圖表講，身為開發者，我們直接把公開基準測試與內部測試攤在陽光下比較。以下數據綜合自官方模型卡與公開評測報告，直接對照目前最強的國際開源權重對手 **Kimi K3.1 Pro**，以及兩大閉源旗艦 **Claude Opus 5.5**（可參考本站先前的[Claude Opus 5.5 完整評測解析](/2026/09/23/Claude-Opus-5-5-上線：AA-登頂、價格降幅與完整評測解析/)）與 **GPT-6 Astra**：

| 基準測試項目 | 測試重點 | Amazon Ergo（開源權重） | Kimi K3.1 Pro（開源權重） | Claude Opus 5.5（閉源） | GPT-6 Astra（閉源） |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **DeepSWE**（公開） | 真實世界複雜軟體修補（pass@1） | **74.2%** | **77.9%** | 71.3% | 71.2% |
| **FrontierSWE v2**（公開） | 高難度多檔案 Repo 級工程任務 | **31.5%** | 29.3% | 62.3% | **65.5%** |
| **Terminal-Bench 4.0**（公開） | 命令列操作、DevOps 與系統除錯 | 46.2% | 63.3% | **65.2%** | 58.3% |
| **FMR-Bench AI SWE**（內部） | 企業級開發與晶片設計實務題 | **65.4%** | 58.6% | **85.3%** | 80.8% |

把這張表橫著看、豎著看，就能得出非常誠實且實用的三個結論：

1. **美國開源權重第一名，實至名歸**：如果你因為企業合規、資料主權或客戶稽核要求，只能採用美國背景的開放權重模型，**Amazon Ergo** 幾乎毫無懸念把同陣營開源對手甩在身後；在 **DeepSWE** 甚至以 74.2% 反超 Claude Opus 5.5 與 GPT-6 Astra，在 **FrontierSWE v2** 也以 31.5% 拿下所有開放權重模型（含 Kimi K3.1 Pro、GLM 5.3）第一。
2. **純終端機任務仍有明顯短板**：在需要密集操作 Bash、Linux 系統排查與 DevOps 工具的 **Terminal-Bench 4.0** 上，Ergo 的 **46.2%** 明顯落後 Kimi K3.1 Pro（63.3%）與 Claude Opus 5.5（65.2%），在 Terminal-Bench Science 0.1 也僅拿到 21.3%（對比 Kimi 的 35.7%）。這表示如果你的場景高度依賴複雜的 CLI 環境探索，它還不是無腦首選。
3. **開源與閉源天花板仍有差距，但性價比邏輯完全不同**：在最硬核的 **FrontierSWE v2** 上，閉源雙雄已經衝破 62%–65%，開源陣營還在 30% 上下苦追。但別忘了，你挑模型從來不該只看單一高分，就像我們在[Artificial Analysis 排行榜指南](/2026/08/17/選模型別再憑感覺！Artificial-Analysis-完整指南：從品質、速度到成本，情境化挑出最適合你的-AI/)強調的「帕雷托前沿」——**Amazon Ergo 用閉源旗艦幾分之一的價錢與數倍的速度，換到 74% 級距的日常修 Bug 實力，這才是企業敢大規模鋪開自動化 Agent 的臨界點。**

## 價格與授權暗藏的關鍵細節：這兩點上線前一定要看

談完技術與跑分，真正決定團隊能不能導入的，永遠是**帳單**和**法務條款**。

### 1. 殺手級的 0.3 折快取定價

Amazon Ergo 在 **Amazon Bedrock** 上的定價非常耐人尋味：

- **一般輸入（Input）**：**$1.00 / 百萬 Token**
- **快取讀取（Cached Input）**：**$0.03 / 百萬 Token**
- **輸出（Output）**：**$3.00 / 百萬 Token**

請把目光鎖定在那個 **$0.03**。一般寫程式 Agent（像是 **Claude Code**、**Codex**、**OpenCode** 或 AWS 自家的 **Kiro**）最燒錢的地方，從來不是它寫出來的幾百行程式碼，而是**每一輪對話都要把龐大的系統提示詞、專案架構、歷史對話重新餵給模型一次**。快取讀取直接砍到原價的 **3%（0.3 折）**，意味著在長對話、多輪重構的真實開發情境下，整體 API 帳單會比帳面單價再掉一個檔次。

### 2. 看清楚授權紅線：它不是 Apache 2.0

雖然大家習慣把開放權重統稱「開源」，但 **Amazon Ergo** 採用的是客製化的 **Amazon Ergo Open-Weights License**，導入前務必讓法務或團隊主管確認兩條紅線：

- **商業自用與產品整合免費**：無論是公司內部使用、用私有資料微調，或是把 Ergo 整合進自家的商業 SaaS 產品裡提供服務，都**完全免費**。
- **MaaS 年營收 2,000 萬美元門檻**：如果你的商業模式是 **Model-as-a-Service（單純把模型包裝成公開 API 或託管端點賣給第三方，由外部客戶決定輸入並拿取輸出）**，而且公司與關聯企業在連續 12 個月內的總營收超過 **2,000 萬美元**，就必須另外向 Amazon 取得書面商業授權。
- **安全限制**：明文禁止刻意移除安全護欄、繞過安全機制，或對訓練資料集進行逆向工程。

白話來說，99% 的軟體公司、獨立開發者與新創團隊完全不用擔心撞牆，這條款擺明是防堵大型第三方雲端 API 轉售商白嫖它的權重來搶 Bedrock 生意。

## 開發者怎麼馬上動手用？Bedrock API 與地端自架全選項

目前想體驗或導入 **Amazon Ergo**，主要有三條路線，門檻從低到高任你挑：

### 路線一：透過 Amazon Bedrock 呼叫（最快、免管顯卡）

已經在用 AWS 的團隊，直接透過 **Cross-Region Inference Profile** 就能呼叫，而且天然享有 Bedrock 的**零資料保留（Zero Data Retention）**、**零營運人員存取**與 **AWS 智慧財產權賠償保護（IP Indemnity）**。

這邊有個新手很容易踩的小坑：**Bedrock 上沒有不帶版號的 `amazon.ergo` ID**，一定要帶上 `-1.0` 後綴與跨區前綴：

- 美國跨區推論：`us.amazon.ergo-1.0`
- 全球跨區推論：`global.amazon.ergo-1.0`

用 Python `boto3` 的統一 `converse` 介面呼叫，短短幾行就能跑通：

```python
import boto3

client = boto3.client("bedrock-runtime", region_name="us-east-1")

response = client.converse(
    modelId="us.amazon.ergo-1.0",
    messages=[
        {
            "role": "user",
            "content": [{"text": "請幫我檢查這段 TypeScript 程式碼是否有記憶體洩漏風險，並給出重構建議。"}],
        }
    ],
    inferenceConfig={"maxTokens": 2048, "temperature": 0.2},
)

print(response["output"]["message"]["content"][0]["text"])
```

### 路線二：接入既有 AI 寫程式工具

AWS 在設計 Ergo 時就直接對齊現代 Agent 工具鏈，你可以直接把它接進 **Claude Code**、**Codex**、**OpenCode** 以及 **Kiro** 中當作主力或副手模型。如果你還在煩惱日常開發主力工具怎麼搭配，可以先看本站整理的[AI coding 工具比較](/2026/05/06/AI-coding-工具比較：Claude-Code、Codex、Cursor-怎麼選？/)與[Command Code 方案性價比分析](/2026/11/26/Command-Code-方案性價比分析/)。

### 路線三：從 Hugging Face 下載自架或微調

需要完全離線或內網部署的企業，可以直接從 [Hugging Face 官方倉庫](https://huggingface.co/Amazon-FMR/Ergo)拉取權重，**vLLM** 與 **SGLang** 均已提供首日（Day-0）推論支援，另外也能在 **Amazon SageMaker AI** 上使用現成配方進行領域微調。官方共提供三種精度版本，硬碟與顯存預算要抓夠：

- **MXFP4（`Amazon-FMR/Ergo`）**：約 **626 GB**（路由專家量化至 MXFP4，其餘維持 BF16/FP32，地端部署 CP 值最高）。
- **MXFP8（`Amazon-FMR/Ergo-mxfp8`）**：約 **1.17 TB**（精度與吞吐的折衷方案）。
- **BF16（`Amazon-FMR/Ergo-bf16`）**：約 **2.22 TB**（完整精度權重，主要供研究與深度微調使用）。

很明顯，這不是家用單張顯卡跑得動的玩具；對獨立開發者或中小團隊來說，直接走 **Bedrock API** 遠比自己租多節點叢集划算得多。

## 實務選型建議：誰該現在切換，誰可以先觀望？

新模型剛上市，最容易犯的錯就是一窩蜂把所有工作流全部換掉。比較成熟的做法是按任務類型分層混搭：

| 使用者角色與情境 | 建議策略 | 關鍵原因 |
| :--- | :--- | :--- |
| **重視資安與合規的企業團隊** | **強烈建議立即試用** | 美國開放權重 + Bedrock 零資料保留與 IP 賠償，法務審查阻力最小 |
| **高頻率自動化 Coding Agent / CI 修補** | **非常適合當主力執行者** | 400–2,200 Token/s 極速加上 $0.03 快取，大量跑單元測試、PR 審查與重複重構省錢又省時 |
| **跨檔案高難度系統架構設計** | **維持閉源旗艦規劃 + Ergo 執行** | FrontierSWE v2 仍由 Claude Opus 5.5 與 GPT-6 Astra 領先，讓旗艦寫 Spec、Ergo 衝實作最划算 |
| **重度 Linux / DevOps 終端機維運** | **先觀望或實測再決定** | Terminal-Bench 4.0 分數（46.2%）尚有進步空間，建議先拿自家腳本小規模驗證 |

總結來說，**Amazon Ergo** 的真正意義，在於它證明了 2026 年底的 AI 戰局已經從「誰的單題跑分多兩分」，正式進入**「誰能把頂尖寫程式能力壓進企業預算、同時用客製化晶片把 Agent 延遲降到近乎即時」**的基礎設施決戰。就算你今天手上的主力依然是 Claude 或 GPT，也非常值得把 `us.amazon.ergo-1.0` 加進你的模型路由清單裡，把重複性高、上下文肥大、又最考驗耐心的程式碼批次任務交給它跑一輪，你會對這個速度與帳單數字相當有感。
