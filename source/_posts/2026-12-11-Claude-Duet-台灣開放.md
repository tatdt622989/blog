---
title: "Claude Duet 台灣開放了：會主動找你的 AI 代理怎麼用？方案、額度與核准卡一次看"
date: 2026-12-11 03:30:00
updated: 2026-12-11 03:30:00
description: "Claude Duet 在 12 月 10 日結束研究預覽，台灣的 Pro、Max、Ultra、Team 方案不用候補就能用，不另外收費。整理晨間簡報、雲端電腦、核准卡、額度怎麼算、台灣用不到的功能，以及跟 Muse、Grok Bot、Dots 的差別。"
permalink: 2026/12/11/Claude-Duet-台灣開放/
translation_key: claude-duet-taiwan-availability-setup-guide
translations:
  zh-CN: /zh-cn/2026/12/11/claude-duet-taiwan-availability-setup-guide/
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

![深藍色扁平向量插畫：橘色發光的 AI 助理光球主動把一張晨間簡報卡片遞給拿著咖啡的使用者，背景有一朵裝著小電腦的雲和兩個音符，象徵 Claude Duet 在雲端主動幫你處理工作](cover.jpg)

**Claude Duet 在 2026 年 12 月 10 日結束研究預覽，台灣已經在開放名單內。** 只要你的 Claude 帳單地址在台灣，而且是 **Pro**、**Max**、**Ultra** 或 **Team** 方案，現在不用排候補、不用加錢，直接下載 App 或打開 **claude.ai/duet** 就能用。它跟一般 Claude 最大的差別是**會主動找你**：每天早上送一份簡報，白天每隔幾小時巡一次你的信箱和行事曆，你交代的事在它自己的雲端電腦上做，你關機也不影響。

<!--more-->

## 12 月 10 日改了什麼

Duet 在 10 月 21 日以研究預覽推出時，只開放美國的付費用戶排候補。12 月 10 日的[官方公告](https://claude.com/resources/articles/claude-duet-waitlist-lifted)把候補名單拿掉，同時加了一批新功能：

| 項目 | 10 月研究預覽 | 12 月正式版 |
| :--- | :--- | :--- |
| **開放地區** | 美國，要排候補 | 153 個國家，不用候補 |
| **方案** | Pro、Max、Ultra | Pro、Max、Ultra、Team |
| **平台** | iOS、Android、claude.ai | 再加上 **Mac** App |
| **連接器與外掛** | 超過 6,000 個 | 超過 15,000 個 |
| **問你的頻率** | 每個動作幾乎都問 | 信件、行事曆、文件類工作少問約三分之一 |
| **工作清單** | 只有一條對話串 | 新增 **Tasks** 分頁，進行中、已存、過去的工作都在這裡 |
| **Claude Code** | 沒有 | 可以從 Duet 開專案或 Claude Code 工作階段 |
| **用你的 Mac** | 沒有 | 可選擇開啟電腦操作，或只給它讀取指定檔案 |

## 台灣能用嗎？方案與地區

[官方說明中心](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)列出的 153 個國家裡有**台灣和日本**，沒有香港；歐洲經濟區、英國、瑞士還沒開放。能不能用是看**付費方案的帳單國家**，不是看你人在哪裡。

| 方案 | 能不能用 Duet | 模型 |
| :--- | :--- | :--- |
| **Free** | 不能 | 無 |
| **Pro** | 可以，不另外收費 | 固定 Claude Opus 5.5 |
| **Max、Ultra** | 可以，不另外收費 | 預設 Opus 5.5，可改 Claude Fable 5.2 或調整 effort |
| **Team** | 可以；管理員沒動作的話，12 月 17 日自動開啟 | Standard 席次固定 Opus 5.5，多數 Premium 席次可切換 |
| **Enterprise** | 私人測試，要找業務申請 | 依合約 |

兩個模型的差異可以看 [Claude Opus 5.5 上線](/2026/09/23/Claude-Opus-5-5-上線：AA-登頂、價格降幅與完整評測解析/)和 [Claude Fable 5.2 是什麼](/2026/11/10/Claude-Fable-5-2-是什麼？價格、評測與-Opus-5-5-差異完整分析/)。

## Duet 一天會幫你做什麼

```mermaid
flowchart TD
    classDef step fill:#e0f2fe,stroke:#0284c7,stroke-width:2px,color:#0f172a;
    classDef gate fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#78350f;
    classDef done fill:#059669,stroke:#047857,stroke-width:2px,color:#ffffff;

    A["早上：送出晨間簡報"]:::step
    B["白天：每隔幾小時巡一次信箱、行事曆與連接的 App"]:::step
    C["有事才傳訊息給你，並標出急不急"]:::step
    D["你交代工作，或它自己接手"]:::step
    E["在雲端電腦與瀏覽器上執行"]:::step
    F["要寄信、付款、刪除嗎？"]:::gate
    G["跳出核准卡，等你按同意"]:::gate
    H["完成後回報，收進 Tasks 分頁"]:::done

    A --> B --> C --> D --> E --> F
    F -->|是| G --> H
    F -->|否| H
```

- **晨間簡報**：每天早上一份，內容可能包含當天優先事項、夜間進來的更新，以及當天會議的準備資料。
- **定時巡查**：每隔幾小時檢查一次你連接的帳號。官方的說法是不停檢查會把方案額度燒得太快，所以**緊急的事它不一定第一時間看到**。
- **一條對話串**：打字或語音都可以，丟給它的可以是「目標」而不只是單一指令，例如「把下週客戶會議的時間喬好」。
- **雲端電腦**：Duet 有自己的虛擬機和瀏覽器。沒有連接器的網站，它會開瀏覽器自己操作；你可以即時看它的畫面、隨時接手，簽名或付款這種步驟做完再交還給它。
- **常駐規則**：在 **Settings → Rules** 可以告訴它哪些步驟不用再問，例如固定在某個 Slack 頻道貼進度。
- **Tasks 分頁**：你和 Claude 共用的待辦清單，跟對話分開。

## 四步驟開始用

1. 到 [Claude Duet 產品頁](https://claude.com/product/claude-duet)下載 iPhone、Android 或 Mac 版，或直接開 **claude.ai/duet**。
2. 用原本的 Claude 帳號登入。Claude 帳號裡的記憶、技能和已經連好的 App 會直接帶過來。
3. 連接每天在用的工具。官方列舉的有 Gmail、Google Calendar、Google Drive、Slack、QuickBooks、HubSpot、Docusign、Calendly。
4. 告訴它你想被通知什麼、多久通知一次，然後開始交辦。

不想被打擾時，設定裡有 **Pause all scheduled tasks**，會一次停掉排程工作、定時巡查和晨間簡報，資料保留。晨間簡報和巡查也可以個別關掉。

## 核准卡：哪些事會先問你

![深藍色扁平向量插畫：橘色 AI 光球舉著一張核准卡，卡片上有信封、付款卡與垃圾桶圖示，使用者的手正要按下打勾按鈕，旁邊有盾牌鎖頭與雲端瀏覽器，象徵 Claude Duet 寄信、付款、刪除前要先取得同意](approval.jpg)

[安全說明](https://claude.com/resources/articles/claude-duet-safety-privacy-and-security)把動作分成四類：

| 類別 | 動作 | Duet 的處理方式 |
| :--- | :--- | :--- |
| **直接做** | 存信件草稿、新增沒有邀請對象的行事曆事件 | 不問 |
| **先問你** | 寄出可能敏感的訊息、付款、刪除任何東西 | 跳出核准卡，寫明動作、目的地、內容和每個收件人，並附上它的建議 |
| **每次都問** | 付款或匯錢、刪除訂單、建立帳號 | 就算你設了「不用再問」的規則也一樣 |
| **拒絕** | 買賣證券、在帳戶之間轉帳、進入別人的帳號 | 你同意也不做 |

它也不會打電話或傳簡訊給其他人。

密碼的處理方式是：網站要登入時，你在自己裝置上的獨立表單輸入，或透過 **1Password** 核准；模型本身看不到密碼。連接器的登入權杖不會進到它的雲端電腦，由機器外面的代理伺服器在送出請求時才補上。另外有一個獨立的分類器檢查每一則要寄出的訊息：登入憑證、完整卡號與銀行帳號、身分證件號碼**一律不外傳**，健康或財務這類私人資訊要你明確要求才會寄。

要注意的是「接手瀏覽器」這個動作：你把控制權交還之後，Claude 看得到頁面上留下的內容，也能使用你剛才登入留下的 Cookie。交還前把敏感表單送出或清掉，不想讓它用的帳號記得登出。

## 額度怎麼算

Duet 不另外計費，但**跟 Claude、Claude Code 共用同一份方案額度**：

| 工作類型 | 算在哪個額度 | 額度用完時 |
| :--- | :--- | :--- |
| **晨間簡報、定時巡查** | 只算每週額度，不算五小時額度 | 暫停，等額度重置 |
| **你交辦的工作、排程** | 五小時額度與每週額度都算 | 有開 usage credits 才會繼續 |

做財務模型、簡報這種大型工作，或是改用 Fable 5.2、調高 effort，都會吃掉更多額度。如果你平常已經把 Claude Code 用到每週上限，Duet 的背景巡查會讓你更早碰到上限，可以先關掉晨間簡報或巡查其中一個。

預覽期間加入的人如果拿到額度重設券，**沒用完的會在 12 月 15 日到期**，在 **Settings → Usage** 使用。重設券的用法見 [Claude Banked Reset 怎麼用](/2026/10/19/claude-banked-reset-guide/)。

## 每週 500 美元免費點數：誰有、怎麼看

![Claude 用量頁的免費點數卡片截圖：為感謝試用 Claude Duet，每週可獲得 500 美元點數，有效期至 1 月 8 日，已使用 2.04 美元，週三上午 9 點重置，每 24 小時最多可使用 75 美元](free-credits.png)

部分帳號在網頁版 **Settings → Usage** 會看到上面這張卡片：試用 Duet 的謝禮，**每週 500 美元點數，到 2027 年 1 月 8 日為止**。卡片上還有一條每 24 小時最多用 75 美元的上限，所以一週實際最多用到 500 美元，沒辦法一天燒完。

[官方條款](https://support.claude.com/en/articles/18518702-claude-duet-promotional-credit)的重點：

| 項目 | 內容 |
| :--- | :--- |
| **金額** | 每週 500 美元，累計最多 3,500 美元 |
| **期間** | 2026 年 11 月 23 日到 2027 年 1 月 8 日晚上 11:59（太平洋時間） |
| **資格** | 11 月 23 日前就同時有 Duet 和付費方案的帳號，條款寫的是美國帳單；名單已關閉 |
| **扣款順序** | 先扣免費點數，用完才扣方案額度 |
| **沒用完** | 每週重置時歸零，不累積 |
| **有算** | Duet 裡大部分工作，包含它自己任務裡的寫程式；Max、Ultra 用 Fable 也算 |
| **不算** | Duet 開出去的 Claude Code 工作階段、Cowork、fast mode、Pro 與 Team Standard 的 Fable、需要 usage credits 的長上下文 |

12 月 10 日之後才開始用 Duet 的帳號不在名單內，所有工作直接扣方案額度。有沒有拿到，看 **Settings → Usage** 有沒有這張卡片就知道；有的話，1 月 8 日前讓 Duet 多跑一些大型工作最划算。

## 台灣用戶目前用不到的功能

- **代付款**：Duet 買東西是走 Stripe 的 **Link** 或 Shopify 的 **Shop Pay**，用一次性卡號付款。這兩個目前只開放給美國的 Pro、Max、Ultra 用戶。
- **1Password 自動登入**：只在「符合資格的國家」提供，官方沒有列出名單；用不了的話就是每次在登入表單手動輸入。
- **Personal Finance**：這個 Claude 功能在 Duet 裡不能用。
- **Slack 等連接器**：部分連接器功能有限。
- **讀電腦檔案**：除了你附加、拖進去的檔案，或在 Mac App 裡允許的 App 與資料夾，它看不到你電腦上的東西。

## 跟 Muse、Grok Bot、Dots 差在哪

| 項目 | Claude Duet | Meta Muse | xAI Grok Bot | OpenAI Dots |
| :--- | :--- | :--- | :--- | :--- |
| **免費版** | 沒有 | 有 | 沒有 | 沒有 |
| **怎麼取得** | Claude Pro 以上內含 | 免費，或 Power 方案 | The X Subscription Premium 以上 | ChatGPT Plus 以上內含 |
| **主動找你** | 晨間簡報加定時巡查 | 以交辦為主 | 排程與事件觸發 | 以交辦為主 |
| **雲端電腦** | 有，可即時觀看與接手 | 有 | 有，所有 Bot 共用 | 有 |
| **用你的電腦** | Mac 可選擇開啟 | 不行 | 可以 | 可以 |
| **強項** | 信件、行事曆、合約、發票這類辦公室工作，以及跟 Claude Code 連動 | 台灣在地購物與 Threads、IG、Facebook | X 與多 Bot 分工 | 寫作、研究、Codex 開發 |
| **台灣** | 12 月 10 日起可用 | 12 月 10 日上架 | 沒公布地區限制 | 12 月 2 日起開放 |

Duet 的定位很明確是**工作用**。Anthropic 自己在發表文裡寫，訂票這類私人雜事它還沒那麼強；要在台灣比價、訂房、訂餐廳，[Meta Muse](/2026/12/10/Meta-Muse-台灣上架/) 比較合適。另外三款的完整比較在 [Muse、Grok Bot、Dots 怎麼選](/2026/12/10/Muse-Grok-Bot-Dots-比較/)。

## 誰該現在打開它

| 你的情況 | 建議 |
| :--- | :--- |
| **已經訂 Claude Pro 以上，每天收很多信** | 直接開，先連 Gmail 和行事曆，看一週晨間簡報準不準 |
| **重度用 Claude Code，每週額度常常見底** | 開，但先關掉晨間簡報或巡查，只用交辦 |
| **Team 管理員** | 12 月 17 日前到 **Organization settings → Products → Claude Duet** 決定要 **Enable now** 還是 **Keep disabled** |
| **沒有 Claude 付費方案** | 先用 Muse 免費版試試主動式代理，再決定要不要訂 |
| **想讓 AI 幫你在網路上付款** | 台灣目前做不到，等 Link 或 Shop Pay 開放 |

想停用時，網頁版在 **Settings → Account → Turn off Claude Duet**，再選 **Delete data** 就會刪掉 Duet 存的資料；你的 Claude 帳號記憶和其他連接器不受影響。
