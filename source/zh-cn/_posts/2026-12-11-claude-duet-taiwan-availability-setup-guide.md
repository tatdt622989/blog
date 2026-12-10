---
title: "Claude Duet 结束预览免排队：会主动找你的 AI 智能体怎么用？套餐、额度与审批卡片一次看懂"
date: 2026-12-11 03:30:00
updated: 2026-12-11 03:30:00
description: "Claude Duet 于 12 月 10 日结束研究预览，153 个国家和地区的 Pro、Max、Ultra、Team 订阅免排队、不加价即可使用。梳理晨间简报、云电脑、审批卡片、额度计算、每周 500 美元赠送额度，以及与 Muse、Grok Bot、Dots 的区别。"
permalink: 2026/12/11/claude-duet-taiwan-availability-setup-guide/
translation_key: claude-duet-taiwan-availability-setup-guide
translations:
  zh-TW: /2026/12/11/Claude-Duet-台灣開放/
  en: /en/2026/12/11/claude-duet-taiwan-availability-setup-guide/
categories:
  - AI 科技
tags:
  - AI
  - Claude
  - Claude Duet
  - Anthropic
  - AI Agent
---

![深蓝色扁平矢量插画：橙色发光的 AI 助手光球主动把一张晨间简报卡片递给端着咖啡的用户，背景有一朵装着小电脑的云和两个音符，象征 Claude Duet 在云端主动帮你处理工作](cover.jpg)

**Claude Duet 在 2026 年 12 月 10 日结束研究预览，取消了候补名单。** 只要 Claude 订阅的账单地区在支持名单内（台湾、日本都在），并且是 **Pro**、**Max**、**Ultra** 或 **Team** 套餐，不用排队、不用加钱，下载 App 或打开 **claude.ai/duet** 就能用。它和普通 Claude 最大的不同是**会主动找你**：每天早上推送一份简报，白天每隔几小时巡检一次邮箱和日历，交代的任务在它自己的云电脑上执行，你关机也不受影响。

<!--more-->

## 12 月 10 日改了什么

Duet 在 10 月 21 日以研究预览形式发布时，只对美国付费用户开放候补。12 月 10 日的[官方公告](https://claude.com/resources/articles/claude-duet-waitlist-lifted)取消了候补，同时上线了一批新功能：

| 项目 | 10 月研究预览 | 12 月正式版 |
| :--- | :--- | :--- |
| **开放地区** | 美国，需要排队 | 153 个国家和地区，免排队 |
| **套餐** | Pro、Max、Ultra | Pro、Max、Ultra、Team |
| **平台** | iOS、Android、claude.ai | 新增 **Mac** 客户端 |
| **连接器与插件** | 超过 6,000 个 | 超过 15,000 个 |
| **询问频率** | 几乎每一步都问 | 邮件、日历、文档类工作少问约三分之一 |
| **任务列表** | 只有一条对话 | 新增 **Tasks** 标签页，进行中、已保存、历史任务集中管理 |
| **Claude Code** | 不支持 | 可以从 Duet 发起项目或 Claude Code 会话 |
| **使用你的 Mac** | 不支持 | 可选择开启电脑操作，或只授予指定文件的只读权限 |

## 哪些地区和套餐能用

[官方帮助中心](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)列出的 153 个国家和地区里有**台湾和日本**，中国大陆和香港不在名单内；欧洲经济区、英国、瑞士暂未开放。判断依据是**付费套餐的账单所在地**，而不是你人在哪里。

| 套餐 | 能否使用 Duet | 模型 |
| :--- | :--- | :--- |
| **Free** | 不能 | 无 |
| **Pro** | 可以，不额外收费 | 固定 Claude Opus 5.5 |
| **Max、Ultra** | 可以，不额外收费 | 默认 Opus 5.5，可切换 Claude Fable 5.2 或调整 effort |
| **Team** | 可以；管理员不操作的话，12 月 17 日自动开启 | Standard 席位固定 Opus 5.5，多数 Premium 席位可切换 |
| **Enterprise** | 私有测试，需联系销售申请 | 按合同约定 |

两个模型的差异可以看 [Claude Opus 5.5 上线](/zh-cn/2026/09/23/claude-opus-5-5-launch-benchmarks-pricing/)和 [Claude Fable 5.2 是什么](/zh-cn/2026/11/10/claude-fable-5-2-pricing-benchmarks-analysis/)。

## Duet 一天会帮你做什么

```mermaid
flowchart TD
    classDef step fill:#e0f2fe,stroke:#0284c7,stroke-width:2px,color:#0f172a;
    classDef gate fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#78350f;
    classDef done fill:#059669,stroke:#047857,stroke-width:2px,color:#ffffff;

    A["早上：推送晨间简报"]:::step
    B["白天：每隔几小时巡检邮箱、日历和已连接的应用"]:::step
    C["有事才给你发消息，并标明紧急程度"]:::step
    D["你交代任务，或它主动接手"]:::step
    E["在云电脑和浏览器上执行"]:::step
    F["要发邮件、付款、删除吗？"]:::gate
    G["弹出审批卡片，等你点同意"]:::gate
    H["完成后汇报，归入 Tasks 标签页"]:::done

    A --> B --> C --> D --> E --> F
    F -->|是| G --> H
    F -->|否| H
```

- **晨间简报**：每天早上一份，内容可能包括当天的优先事项、夜里进来的更新，以及当天会议的准备材料。
- **定时巡检**：每隔几小时检查一次已连接的账号。官方的解释是不间断检查会把套餐额度消耗得太快，所以**紧急的事它不一定能第一时间看到**。
- **一条对话**：打字、语音都行，交给它的可以是「目标」而不只是单条指令，比如「把下周客户会议的时间约好」。
- **云电脑**：Duet 有自己的虚拟机和浏览器。没有连接器的网站，它会打开浏览器自己操作；你可以实时看它的屏幕、随时接管，签名或付款这类步骤做完再交还给它。
- **常驻规则**：在 **Settings → Rules** 里可以告诉它哪些步骤不必再问，比如固定在某个 Slack 频道同步进度。
- **Tasks 标签页**：你和 Claude 共用的待办清单，与对话分开。

## 四步开始使用

1. 到 [Claude Duet 产品页](https://claude.com/product/claude-duet)下载 iPhone、Android 或 Mac 版，或直接打开 **claude.ai/duet**。
2. 用原来的 Claude 账号登录。账号里的记忆、技能和已连接的应用会直接带过来。
3. 连接每天在用的工具。官方举的例子有 Gmail、Google Calendar、Google Drive、Slack、QuickBooks、HubSpot、Docusign、Calendly。
4. 告诉它你想收到哪些提醒、多久提醒一次，然后开始派活。

不想被打扰时，设置里有 **Pause all scheduled tasks**，可以一次性暂停定时任务、巡检和晨间简报，数据保留。晨间简报和巡检也可以单独关闭。

## 审批卡片：哪些操作会先问你

![深蓝色扁平矢量插画：橙色 AI 光球举着一张审批卡片，卡片上有信封、银行卡和垃圾桶图标，用户的手正要点击打勾按钮，旁边有带锁的盾牌和云端浏览器，象征 Claude Duet 发邮件、付款、删除前必须先获得同意](approval.jpg)

[安全说明](https://claude.com/resources/articles/claude-duet-safety-privacy-and-security)把操作分成四类：

| 类别 | 操作 | Duet 的处理方式 |
| :--- | :--- | :--- |
| **直接执行** | 保存邮件草稿、新建没有邀请对象的日历事件 | 不询问 |
| **先问你** | 发送可能敏感的消息、付款、删除任何内容 | 弹出审批卡片，写明操作、目标、内容和每一位收件人，并附上它的建议 |
| **每次都问** | 付款或转账、删除订单、注册账号 | 即使设置了「不再询问」的规则也一样 |
| **拒绝** | 买卖证券、在账户之间转账、进入他人账号 | 你同意也不做 |

它也不会给其他人打电话或发短信。

密码的处理方式是：网站需要登录时，你在自己设备上的独立表单里输入，或者通过 **1Password** 授权；模型本身看不到密码。连接器的登录令牌不会进入它的云电脑，而是由机器外部的代理在发出请求时才填入。另有一个独立的分类器检查每一条待发送的消息：登录凭据、完整卡号与银行账号、证件号码**一律不外发**，健康或财务这类隐私信息要你明确要求才会发送。

需要留意「接管浏览器」这个动作：你把控制权交还之后，Claude 能看到页面上留下的内容，也能使用你刚才登录留下的 Cookie。交还之前把敏感表单提交或清空，不想让它用的账号记得退出登录。

## 额度怎么算

Duet 不单独计费，但**和 Claude、Claude Code 共用同一份套餐额度**：

| 工作类型 | 计入哪项额度 | 额度用完时 |
| :--- | :--- | :--- |
| **晨间简报、定时巡检** | 只计入每周额度，不计入五小时额度 | 暂停，等额度重置 |
| **你交代的任务、定时任务** | 五小时额度和每周额度都计 | 开启了 usage credits 才会继续 |

做财务模型、幻灯片这类大任务，或者改用 Fable 5.2、调高 effort，都会消耗更多额度。如果平时已经把 Claude Code 用到每周上限，Duet 的后台巡检会让你更早触顶，可以先关掉晨间简报或巡检中的一项。

预览期间加入的用户如果拿到了额度重置券，**没用完的会在 12 月 15 日过期**，在 **Settings → Usage** 里使用。重置券的用法见 [Claude Banked Reset 怎么用](/zh-cn/2026/10/19/claude-banked-reset-guide/)。

## 每周 500 美元赠送额度：谁有、怎么看

![Claude 用量页面的赠送额度卡片截图：为感谢试用 Claude Duet，每周可获得 500 美元额度，有效期至 1 月 8 日，已使用 2.04 美元，周三上午 9 点重置，每 24 小时最多可使用 75 美元](free-credits.png)

部分账号在网页版 **Settings → Usage** 里会看到上面这张卡片：试用 Duet 的回馈，**每周 500 美元额度，持续到 2027 年 1 月 8 日**。卡片上还有一条每 24 小时最多使用 75 美元的上限，所以没法一天用光一周的量。

[官方条款](https://support.claude.com/en/articles/18518702-claude-duet-promotional-credit)的要点：

| 项目 | 内容 |
| :--- | :--- |
| **金额** | 每周 500 美元，累计最多 3,500 美元 |
| **时间** | 2026 年 11 月 23 日至 2027 年 1 月 8 日晚 11:59（太平洋时间） |
| **资格** | 11 月 23 日之前就同时拥有 Duet 和付费套餐的账号，条款写的是美国账单；名单已关闭 |
| **扣减顺序** | 先扣赠送额度，用完才扣套餐额度 |
| **没用完** | 每周重置时清零，不累积 |
| **计入** | Duet 里的大部分工作，包括它自己任务里的编码；Max、Ultra 使用 Fable 也算 |
| **不计入** | Duet 发起的 Claude Code 会话、Cowork、fast mode、Pro 与 Team Standard 的 Fable、需要 usage credits 的长上下文 |

12 月 10 日之后才开始用 Duet 的账号不在名单内，所有工作直接扣套餐额度。有没有拿到，看 **Settings → Usage** 里有没有这张卡片就知道；有的话，1 月 8 日之前让 Duet 多跑一些大任务最划算。

## 美国以外暂时用不上的功能

- **代付款**：Duet 买东西走 Stripe 的 **Link** 或 Shopify 的 **Shop Pay**，用一次性卡号支付。这两项目前只对美国的 Pro、Max、Ultra 用户开放。
- **1Password 自动登录**：只在「符合条件的国家」提供，官方没有公布名单；用不了的话，每次在登录表单里手动输入即可。
- **Personal Finance**：这项 Claude 功能在 Duet 里不可用。
- **Slack 等连接器**：部分连接器功能受限。
- **读取电脑文件**：除了你上传、拖进去的文件，或在 Mac 客户端里授权的应用和文件夹，它看不到你电脑上的内容。

## 和 Muse、Grok Bot、Dots 有什么区别

| 项目 | Claude Duet | Meta Muse | xAI Grok Bot | OpenAI Dots |
| :--- | :--- | :--- | :--- | :--- |
| **免费版** | 没有 | 有 | 没有 | 没有 |
| **如何获得** | Claude Pro 及以上内含 | 免费，或 Power 套餐 | The X Subscription Premium 及以上 | ChatGPT Plus 及以上内含 |
| **主动找你** | 晨间简报加定时巡检 | 以派活为主 | 定时任务与事件触发 | 以派活为主 |
| **云电脑** | 有，可实时观看与接管 | 有 | 有，所有 Bot 共用 | 有 |
| **使用你的电脑** | Mac 可选择开启 | 不行 | 可以 | 可以 |
| **强项** | 邮件、日历、合同、发票这类办公事务，以及与 Claude Code 联动 | 本地购物与 Threads、Instagram、Facebook | X 与多 Bot 协作 | 写作、研究、Codex 开发 |

Duet 的定位很明确是**办公场景**。Anthropic 自己在发布文章里写道，订票这类私人琐事它还没那么强；想比价、订酒店、订餐厅，[Meta Muse](/zh-cn/2026/12/10/meta-muse-taiwan-launch-threads-instagram-facebook/) 更合适。另外三款的完整对比见 [Muse、Grok Bot、Dots 怎么选](/zh-cn/2026/12/10/muse-vs-grok-bot-vs-dots-ai-agent-comparison/)。

## 谁该现在就打开它

| 你的情况 | 建议 |
| :--- | :--- |
| **已订阅 Claude Pro 及以上，每天邮件很多** | 直接开，先连 Gmail 和日历，观察一周晨间简报准不准 |
| **重度使用 Claude Code，每周额度经常见底** | 可以开，但先关掉晨间简报或巡检，只用来派活 |
| **Team 管理员** | 12 月 17 日前到 **Organization settings → Products → Claude Duet** 决定选 **Enable now** 还是 **Keep disabled** |
| **没有 Claude 付费套餐** | 先用 Muse 免费版体验主动式智能体，再决定要不要订阅 |
| **想让 AI 替你在网上付款** | 美国以外暂时做不到，等 Link 或 Shop Pay 开放 |

想停用时，网页版进入 **Settings → Account → Turn off Claude Duet**，再选 **Delete data** 就会删除 Duet 保存的数据；Claude 账号本身的记忆和其他连接器不受影响。
