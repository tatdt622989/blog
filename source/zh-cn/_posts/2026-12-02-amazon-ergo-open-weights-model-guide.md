---
title: "Amazon Ergo 上线深度解读：1.1 万亿参数开源权重、2200 Token/s 架构原理与选型指南"
date: 2026-12-02 10:00:00
updated: 2026-12-02 10:00:00
description: "AWS re:Invent 2026 发布首款开源权重模型 Amazon Ergo！本文深入浅出解析 1.1 万亿参数 MoE 架构、100 万上下文、DeepSWE 跑分对比、Trainium3SR 每秒 2200 Token 原理及选型建议。"
permalink: 2026/12/02/amazon-ergo-open-weights-model-guide/
translation_key: amazon-ergo-open-weights-model-guide
translations:
  zh-TW: /2026/12/02/Amazon-Ergo-深入淺出解析/
  en: /en/2026/12/02/amazon-ergo-open-weights-model-guide/
categories:
  - AI 科技
tags:
  - AI
  - AI Agent
  - LLM
  - 软件工程
  - 开发工具
  - 独立开发者
---

![深蓝色现代扁平矢量插画描绘发光的多面体神经网络立方与琥珀橙和电光蓝数据流汇入高速芯片与代码符号，象征 Amazon Ergo 开放权重模型与 Trainium3SR 硬件加速架构](cover.jpg)

2026 年 12 月 1 日，亚马逊在 **AWS re:Invent 2026** 扔出一颗让开发者社区迅速沸腾的重磅炸弹：正式发布由 **Amazon Frontier Model Research（FMR）** 团队研发的首款大型开放权重模型——**Amazon Ergo**。如果只把它看作“又一家云厂商推出的自研大模型”，很可能会看漏这次发布真正厉害的地方。

用一句话概括 **Amazon Ergo** 的战略定位：**它不是为了日常闲聊或写文案而生的通用模型，而是亚马逊将“1.1 万亿参数开源权重 + 自研 SRAM 加速芯片 + 0.3 折缓存定价”三者打通，专门瞄准企业级编程智能体（Coding Agent）和长程自动化工作流打造的重型武器。**本文将跳过晦涩的论文术语，从模型架构、每秒 2200 Token 的硬件加速原理、真实基准测试优缺点，一路聊到开源协议红线与接入方式，带你一次看清它到底值不值得马上切过来用。

<!--more-->

## 一句话看懂 Amazon Ergo：核心规格与产品定位总览

过去提到 AWS 自研模型，多数开发者只会想到主打轻量便宜的 **Amazon Nova** 系列，真正写代码还是得付费调用 Anthropic 或 OpenAI。但这次 **Amazon Ergo** 的打法完全不一样——亚马逊首次把前沿级（Frontier）模型以开放权重的形式发布到 [Hugging Face（Amazon-FMR/Ergo）](https://huggingface.co/Amazon-FMR/Ergo)，并在 [Amazon Bedrock](https://aws.amazon.com/bedrock/) 同步提供企业级托管 API。

先看最核心的一手规格表，一分钟摸清全貌：

| 项目 | Amazon Ergo 官方规格与定位 |
| :--- | :--- |
| **研发团队与定位** | Amazon Frontier Model Research（FMR），专注软件工程与长程 AI Agent |
| **模型架构** | 混合专家（MoE）Transformer，共 64 层（1 层 Dense + 63 层 MoE） |
| **参数规模** | 总参数 **1.1 万亿（1.1T）**，每个 Token 仅激活 **550 亿（55B）** 参数 |
| **上下文与输出上限** | 原生 **100 万 Token（1,048,576）** 上下文窗口，单次最长输出 **131,072 Token** |
| **推理速度（Bedrock）** | 标准版（Trainium3）**超过 400 Token/s**；Turbo Preview（Trainium3SR）最高 **2,200 Token/s** |
| **API 定价（Bedrock）** | 输入 **$1.00 / 百万 Token**、缓存读取 **$0.03 / 百万 Token**、输出 **$3.00 / 百万 Token** |
| **开放权重版本** | MXFP4（约 626 GB）、MXFP8（约 1.17 TB）、BF16（约 2.22 TB），附带 3B 草稿模型 |
| **开源协议** | **Amazon Ergo Open-Weights License**（商用自用免费，年营收超 2000 万美元 MaaS 需另签约） |

看完这张表，你会立刻注意到两个反差：**容量大得像旗舰（1.1T 参数、1M 上下文），实际跑起来却极快且便宜（最高 2200 Token/s、缓存输入仅 3 美分）**。背后靠的不是魔法，而是两项非常扎实的软硬件协同工程。

## 拆解架构：1.1 万亿总参数只激活 550 亿，MoE 如何做到又大又快？

一听到“1.1 万亿参数”，很多人第一反应都是：这么庞大，推理速度不得慢如蜗牛？

想理解 **Amazon Ergo** 为什么能兼顾大知识量与轻快速度，可以拿**大型三甲医院分诊**打个比方：这家医院一共坐镇了 **256 位各科顶尖专家**（路由专家），外加 **1 位全科总值班专家**（共享专家）。当一份病历（一个 Token）送进来时，分诊台（Router）不会把 257 位医生全部叫来开会，而是在毫秒间精准挑出**最对口的 8 位专科专家**，再配合常驻的共享专家一起联合会诊。

对应回 Ergo 的底层架构，团队做了三个关键的工程取舍：

1. **高稀疏度 MoE（8 / 256 路由专家 + 1 共享专家）**：全模型 64 层中，第 1 层是标准稠密层（Dense），后 63 层全部为 MoE 层。每个专家使用无门控的 **ReLU 平方（ReLU²）** 激活函数，并配备独立的输出 RMSNorm。这让模型拥有 1.1 万亿参数的知识容量，但每生成一个字实际消耗的计算量只有 **550 亿参数（约 5%）**。
2. **混合滑动窗口注意力，撑住 100 万 Token 不爆显存**：要在 100 万 Token 的大型代码库中保持流畅，如果每一层都做全局注意力，KV 缓存（KV Cache）会迅速撑爆显存。Ergo 采用 **GQA（分组查询注意力，64 个 Query 头配 8 个 KV 头）**，并将 64 层划分为 **48 层局部滑动窗口（Local Sliding Window）** 穿插 **16 层全局注意力（Global Attention）**，在保住跨文件长程推理能力的同时，大幅压低显存占用。
3. **自带 3B 投机解码搭档**：亚马逊还同步放出了一个仅 30 亿参数的伴生草稿模型 `Amazon-FMR/Ergo-dspark`，配合投机解码（Speculative Decoding）先快速生成候选序列，再由主模型一次性并行校验，进一步拔高吐字速度。

```mermaid
flowchart TD
    classDef plan fill:#e0f2fe,stroke:#0284c7,stroke-width:2px,color:#0f172a;
    classDef gate fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#78350f;
    classDef dev fill:#ede9fe,stroke:#7c3aed,stroke-width:2px,color:#3b0764;
    classDef test fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#14532d;
    classDef done fill:#059669,stroke:#047857,stroke-width:2px,color:#ffffff;

    In(["1. 开发者输入任务与代码库上下文<br>最高支持 100 万 Token"]):::plan
    Prefill["2. Prefill 阶段：Trainium3 芯片<br>高速读取海量代码并构建 KV Cache"]:::dev
    Attn["3. 混合注意力层处理<br>48 层局部滑动窗口 + 16 层全局注意力"]:::dev
    Router["4. MoE 路由分流闸门<br>256 位专家仅唤醒 8 位 + 1 位共享专家<br>单次激活 55B 参数"]:::gate
    Decode["5. Decode 阶段：Trainium3SR 接管<br>权重常驻片上高速 SRAM 打破显存带宽墙"]:::test
    Out(["6. 极速输出代码与工具调用<br>标准 400+ Token/s ｜ Turbo 最高 2,200 Token/s"]):::done

    In --> Prefill
    Prefill --> Attn
    Attn --> Router
    Router --> Decode
    Decode --> Out
```

## 每秒 2200 Token 是怎么做到的？看懂 Trainium3SR 的“算写分离”

这次发布最让底层硬件工程师拍案叫绝的，其实不只是模型权重，还有 AWS 同步端出来的 **Trainium3SR** 硬件栈。很多人会疑惑：同样是 55B 激活参数，常规 GPU 跑到每秒 80 到 150 个 Token 就已经算快了，为什么 Ergo 在标准版 Trainium3 上能跑 **400+ Token/s**，开启 **Turbo 模式（Preview）** 甚至冲到 **2,200 Token/s**？

要理解背后的门道，把大模型推理拆成考试的两个阶段就能豁然开朗：

- **第一阶段 Prefill（审题）**：把你塞进去的几十万行代码一次性读完并整理好工作记忆（KV Cache）。这个环节可以高度并行，瓶颈在于**纯算力**。
- **第二阶段 Decode（答题）**：一个 Token 接一个 Token 往外吐。麻烦的是，每吐出一个新字，芯片都必须把庞大的模型权重从外部高带宽显存（HBM）里重新搬运一遍。此时计算核心大部分时间其实在干等数据送过来，也就是行业里常说的**显存带宽墙（Memory Wall）**。

传统方案是让同一颗 GPU 硬扛审题和答题两件事，结果互相掣肘。AWS 给出的解法叫 **Disaggregated Prefill & Decode（预填充与解码分离架构）**：

- 吃算力的 **Prefill** 交给 3nm 工艺的 **Trainium3** 芯片全力吃下。
- 卡带宽的 **Decode** 则无缝移交给专用的伴生芯片 **Trainium3SR**——它在芯片内部集成了海量超高速 **SRAM（静态随机存取存储器）**，直接让模型权重常驻片上内存，彻底消除外部 HBM 搬运延迟。

对于普通聊天，每秒 100 字和每秒 2200 字体感差别有限，毕竟肉眼看不过来。但在**自主编程智能体**场景下（比如连续修改十几个文件、跑单元测试、读报错日志、反复打补丁跑上二三十轮），原本需要泡杯咖啡等上三分钟的执行循环，现在十几秒就能跑完一轮——开发者的思路不再被漫长等待打断，这才是 2200 Token/s 真正的价值所在。

## 跑分实话实说：Amazon Ergo 到底赢了谁、输给谁？

发布会 PPT 总会挑最亮眼的数字讲，作为一线开发者，我们直接把公开基准测试与内部测试摊开对照。以下数据综合自官方模型卡与公开评测，直接对比当前最强的国际开源权重对手 **Kimi K3.1 Pro**，以及两大闭源旗舰 **Claude Opus 5.5**（可参考本站此前的[Claude Opus 5.5 深度评测解析](/zh-cn/2026/09/23/claude-opus-5-5-launch-benchmarks-pricing/)）和 **GPT-6 Astra**：

| 基准测试项 | 考察维度 | Amazon Ergo（开源权重） | Kimi K3.1 Pro（开源权重） | Claude Opus 5.5（闭源） | GPT-6 Astra（闭源） |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **DeepSWE**（公开） | 真实世界复杂代码修复（pass@1） | **74.2%** | **77.9%** | 71.3% | 71.2% |
| **FrontierSWE v2**（公开） | 高难度跨文件仓库级工程任务 | **31.5%** | 29.3% | 62.3% | **65.5%** |
| **Terminal-Bench 4.0**（公开） | 命令行操作、DevOps 与系统排错 | 46.2% | 63.3% | **65.2%** | 58.3% |
| **FMR-Bench AI SWE**（内部） | 企业级软件开发与芯片设计实战 | **65.4%** | 58.6% | **85.3%** | 80.8% |

把这张表拆开来看，能得出三条非常清醒的实战结论：

1. **美国阵营开源权重榜首，当之无愧**：如果你的业务受限于企业合规、数据主权或客户审计要求，只能选用美国厂商的开放权重模型，**Amazon Ergo** 已经把同阵营开源对手明显甩开；在 **DeepSWE** 上甚至以 74.2% 反超 Claude Opus 5.5 与 GPT-6 Astra，在 **FrontierSWE v2** 也以 31.5% 拿下所有开放权重模型（含 Kimi K3.1 Pro、GLM 5.3）第一。
2. **纯终端运维场景存在明显短板**：在高度依赖 Bash、Linux 系统排错与 DevOps 命令链的 **Terminal-Bench 4.0** 中，Ergo 的 **46.2%** 明显落后于 Kimi K3.1 Pro（63.3%）和 Claude Opus 5.5（65.2%），在 Terminal-Bench Science 0.1 上也仅得 21.3%（Kimi 为 35.7%）。如果你的工作流重度依赖复杂命令行探索，目前还不能无脑替换。
3. **与闭源旗舰仍有代差，但性价比曲线极其凶猛**：在最硬核的 **FrontierSWE v2** 仓库级重构上，闭源双雄已经突破 62%–65%，开源阵营仍在 30% 附近追赶。但选模型从来不是唯最高分论，就像我们在[Artificial Analysis 排行榜指南](/zh-cn/2026/08/17/artificial-analysis-definitive-guide-llm-selection/)里讲的帕累托前沿逻辑——**Amazon Ergo 用闭源旗舰几分之一的价格和数倍的吐字速度，换来了 74% 级别的日常代码修复能力，这才是企业敢把自动化 Agent 铺开到全研发团队的关键转折点。**

## 价格与协议里藏着的关键细节：上线前务必看清这两点

聊完技术与跑分，真正拍板能不能落地的，永远是**成本账单**和**合规协议**。

### 1. 杀伤力极强的 0.3 折缓存定价

Amazon Ergo 在 **Amazon Bedrock** 上的报价策略相当精准：

- **标准输入（Input）**：**$1.00 / 百万 Token**
- **缓存读取（Cached Input）**：**$0.03 / 百万 Token**
- **输出（Output）**：**$3.00 / 百万 Token**

重点看那个 **$0.03**。在 **Claude Code**、**Codex**、**OpenCode** 或 AWS 自家 **Kiro** 这类编程智能体工作流里，最烧钱的从来不是模型写出的几百行代码，而是**每一轮交互都要反复携带庞大的系统提示词、项目目录和历史对话上下文**。缓存读取直接打到原价的 **3%（0.3 折）**，意味着在长会话、多轮迭代的真实开发场景下，实际月账单会比标价再低一个量级。

### 2. 看清协议红线：它并非 Apache 2.0

虽然社区习惯把开放权重统称为“开源”，但 **Amazon Ergo** 使用的是定制协议 **Amazon Ergo Open-Weights License**，上生产前务必和团队确认以下红线：

- **内部自用与集成进自家产品免费**：无论是企业内网部署、拿私有代码库微调，还是将 Ergo 封装进自己的商业 SaaS 产品里提供业务功能，均**完全免费**。
- **MaaS 年营收 2000 万美元门槛**：如果你的核心业务是 **Model-as-a-Service（单纯把模型封装成对外公开 API 或托管推理接口售卖，由第三方控制输入并获取输出）**，且公司及关联方连续 12 个月总营收超过 **2000 万美元**，则必须另行与亚马逊签署书面商业授权协议。
- **安全禁令**：明文禁止刻意绕过安全护栏、移除安全机制，或尝试逆向还原训练数据集。

说白了，99% 的软件研发团队、独立开发者和创业公司都不会触碰红线，这套条款主要防的是大型第三方 API 转售平台白嫖权重来抢 Bedrock 客户。

## 开发者如何立刻上手？Bedrock API 与私有化部署全路径

目前想体验或接入 **Amazon Ergo**，主要有三条落地路径：

### 路径一：通过 Amazon Bedrock 调用（上手最快、免运维显卡）

已经在用 AWS 生态的团队，直接通过 **Cross-Region Inference Profile（跨区域推理配置）** 就能调用，同时自带 Bedrock 的**零数据保留（Zero Data Retention）**、**零运维人员访问**和 **AWS 知识产权赔偿保障（IP Indemnity）**。

注意一个容易踩的小坑：**Bedrock 上不存在不带版本号的 `amazon.ergo` ID**，必须写全 `-1.0` 后缀与跨区前缀：

- 美国跨区推理：`us.amazon.ergo-1.0`
- 全球跨区推理：`global.amazon.ergo-1.0`

使用 Python `boto3` 的标准 `converse` 接口，几行代码即可跑通：

```python
import boto3

client = boto3.client("bedrock-runtime", region_name="us-east-1")

response = client.converse(
    modelId="us.amazon.ergo-1.0",
    messages=[
        {
            "role": "user",
            "content": [{"text": "请帮我检查这段 TypeScript 代码是否存在内存泄漏风险，并给出重构建议。"}],
        }
    ],
    inferenceConfig={"maxTokens": 2048, "temperature": 0.2},
)

print(response["output"]["message"]["content"][0]["text"])
```

### 路径二：无缝接入现有 AI 编程工具链

AWS 在设计之初就面向主流 Agent 工具做了适配，你可以直接将其接入 **Claude Code**、**Codex**、**OpenCode** 以及 **Kiro** 中担任主力或高频执行模型。如果你还在评估不同编程工具和订阅方案的搭配，可以延伸阅读本站的[AI 编程工具横评](/zh-cn/2026/05/06/claude-code-vs-codex-vs-cursor/)和[Command Code 套餐性价比分析](/zh-cn/2026/11/26/command-code-go-goat-moat-pricing-analysis/)。

### 路径三：从 Hugging Face 下载权重自托管或微调

对数据完全不出内网有硬性要求的团队，可以直接前往 [Hugging Face 官方仓库](https://huggingface.co/Amazon-FMR/Ergo)拉取权重，**vLLM** 与 **SGLang** 均已实现首日（Day-0）支持，也可在 **Amazon SageMaker AI** 上结合官方配方进行领域微调。官方提供三种精度规格，部署前要提前规划好存储与显存：

- **MXFP4（`Amazon-FMR/Ergo`）**：约 **626 GB**（路由专家量化为 MXFP4，其余保持 BF16/FP32，私有化推理首选）。
- **MXFP8（`Amazon-FMR/Ergo-mxfp8`）**：约 **1.17 TB**（精度与吞吐平衡版本）。
- **BF16（`Amazon-FMR/Ergo-bf16`）**：约 **2.22 TB**（全精度权重，适合研究与深度微调）。

显而易见，这不是消费级单卡能跑动的模型；对于独立开发者和中小团队来说，直接调 **Bedrock API** 远比自己租多节点 GPU 集群省钱省心。

## 实战选型建议：谁该立刻切换，谁可以先观望？

面对重磅新模型，最忌讳一拍脑门把全套工作流一刀切。更稳妥的工程做法是按任务复杂度分层路由：

| 开发者角色与业务场景 | 推荐策略 | 核心理由 |
| :--- | :--- | :--- |
| **注重安全合规与数据主权的企业团队** | **强烈建议马上试水** | 美国开放权重 + Bedrock 零数据保留与 IP 赔偿，过合规审计阻力最低 |
| **高频自动化 Coding Agent / CI 批量修补** | **非常适合做主力执行层** | 400–2200 Token/s 极速配合 $0.03 缓存价，跑单测、PR 审查和批量重构极具性价比 |
| **跨仓库高难度底层架构重构** | **闭源旗舰做规划 + Ergo 做实现** | FrontierSWE v2 仍由 Claude Opus 5.5 与 GPT-6 Astra 领跑，旗舰定方案、Ergo 冲代码最划算 |
| **重度 Linux / DevOps 命令行运维** | **先小规模实测再决定** | Terminal-Bench 4.0（46.2%）仍有提升空间，建议先用自有脚本做灰度验证 |

归根结底，**Amazon Ergo** 的真正分水岭意义在于：2026 年底的大模型竞争已经不再局限于“谁在榜单上多拿两分”，而是彻底转向**“谁能把一流的工程编码能力压进企业常态化预算，并用定制芯片把 Agent 响应延迟打到近乎无感”**的基础设施对决。哪怕你今天的主力依然是 Claude 或 GPT，也非常建议把 `us.amazon.ergo-1.0` 加入你的模型路由池，把那些上下文庞大、高频重复、最磨人耐心的代码批处理任务交给它跑一圈，它的吐字速度和月底账单大概率会让你眼前一亮。
