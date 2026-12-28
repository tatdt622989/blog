---
title: "Command Code 能接 Claude Code、OpenCode、Codex 嗎？方案資格、設定與錯誤碼排除"
date: 2026-12-26 21:00:00
updated: 2026-12-28 13:30:00
description: "想用 Command Code GOAT 接 OpenCode、Claude Code 或 Codex，先看方案有沒有 API 資格、模型走哪條端點。附 OpenCode 設定檔與 401、403、400、404 的原因和下一步，連不上時照錯誤碼找。"
permalink: 2026/12/26/command-code-provider-api-client-guide/
translation_key: command-code-provider-api-client-guide
translations:
  zh-CN: /zh-cn/2026/12/26/command-code-provider-api-client-guide/
  en: /en/2026/12/26/command-code-provider-api-client-guide/
categories:
  - AI 科技
tags:
  - AI
  - Command Code
  - OpenCode
  - Claude Code
  - Codex
  - 開發工具
---

![深藍色背景的扁平插畫：左側三個並排的深灰色終端機視窗，各伸出一條青色線路，接到中央一個發光的白色六角形閘門；上方線路亮綠色並穿過閘門，中間線路在閘門前變成橘色並停住，下方線路是灰色虛線，右側是一排淡藍色的伺服器機櫃](cover.jpg)

**每月 $1 的 Go 不能接，加值也不行。** GOAT、Pro 和沒有訂閱、只買點數的帳號都有 API 資格，但能不能順利用要看工具：

- **OpenCode**：先選這個。官方文件、原始碼和本機模擬都對得上，設定檔照下面貼就好。
- **Claude Code**：先不要只為了它買 GOAT。伺服器會拒絕它送出的 system 角色訊息，這個問題還沒看到修好的證據。
- **Codex**：有人回報連得上，完整工作流程能不能用還是未知。

已經買了卻連不上，直接跳到[錯誤碼排除](/2026/12/26/command-code-provider-api-client-guide/#錯誤碼排除)。

資料查證日期：2026-12-26。我沒有用付費金鑰連過 Command Code，工具的部分只用假金鑰在自己電腦上的模擬伺服器測過路徑和標頭。

<!--more-->

## 四種方案 × 三個工具對照表

| 方案 | OpenCode | Claude Code | Codex |
| :--- | :--- | :--- | :--- |
| **Go** | **不能用**，加值也一樣，會收到 403。<br>證據：官方文件 | **不能用**，加值也一樣，會收到 403。<br>證據：官方文件 | **不能用**，加值也一樣，會收到 403。<br>證據：官方文件 |
| **GOAT** | **有資格**。Claude 只含 Sonnet 5.6、Sonnet 5.5、Haiku 5.5。<br>證據：官方文件、原始碼、本機模擬 | **有資格，但不建議只為它買**。可能遇到 system 角色 400。<br>證據：官方文件、使用者回報、本機模擬 | **有資格，完整流程未知**。模型要支援 /responses，Claude 不能用。<br>證據：官方文件、使用者回報、本機模擬 |
| **Pro** | **有資格**。Claude 比 GOAT 多了 Sonnet 5、Sonnet 4.6、Haiku 4.5。<br>證據：官方文件、原始碼、本機模擬 | **有資格**，system 角色 400 的問題和 GOAT 一樣。<br>證據：官方文件、使用者回報、本機模擬 | **有資格，完整流程未知**，限制和 GOAT 一樣。<br>證據：官方文件、使用者回報、本機模擬 |
| **無訂閱，僅加值** | **有資格**，按用量從點數扣。<br>證據：官方文件、原始碼、本機模擬 | **有資格**，system 角色 400 的問題一樣。<br>證據：官方文件、使用者回報、本機模擬 | **有資格，完整流程未知**，限制和 GOAT 一樣。<br>證據：官方文件、使用者回報、本機模擬 |

資格看的是 [Provider API 文件](https://commandcode.ai/docs/provider)、[Go](https://commandcode.ai/docs/plans/go)、[GOAT](https://commandcode.ai/docs/plans/goat) 與 [Pro](https://commandcode.ai/docs/plans/pro) 的方案頁。有資格只代表金鑰能呼叫 API，模型和工具還要照下一節核對。

只有 Go 的話，官方允許的用法是 Command Code 自己的 CLI、桌面版和 VS Code 擴充。另一條官方途徑是付費會員 [MOAT](https://commandcode.ai/docs/moat)。Go 也能搭配，費用從加值點數扣，網址和本文的 `/provider/v1` 不同。還在挑方案，可以先看 [Command Code 方案性價比分析](/2026/11/26/Command-Code-方案性價比分析/)。

## 先查模型支援哪條端點

三個工具走的端點不同，模型沒有開那條端點就用不了：

| 工具 | 設定裡填的基底網址 | 工具會接上 | 模型要有的端點 |
| :--- | :--- | :--- | :--- |
| OpenCode（一般模型） | `https://api.commandcode.ai/provider/v1` | `/chat/completions` | `/chat/completions` |
| Claude Code | `https://api.commandcode.ai/provider` | `/v1/messages` | `/messages` |
| Codex | `https://api.commandcode.ai/provider/v1` | `/responses` | `/responses` |

模型清單不用金鑰就能查：

```bash
curl -s https://api.commandcode.ai/provider/v1/models \
  | jq -c '.data[] | select(.id == "deepseek/deepseek-v4.1-flash" or .id == "z-ai/glm-5.3-flash") | {id, supported_endpoints}'
```

2026-12-26 查到的結果：

```json
{"id":"deepseek/deepseek-v4.1-flash","supported_endpoints":["/chat/completions","/responses","/messages"]}
{"id":"z-ai/glm-5.3-flash","supported_endpoints":["/chat/completions","/messages"]}
```

以 Codex 來看，它只走 `/responses`：

- **支援的例子**：`deepseek/deepseek-v4.1-flash` 的清單裡有 `/responses`，可以往下設定。
- **不支援的例子**：`z-ai/glm-5.3-flash` 沒有 `/responses`，不能給 Codex 用，換 OpenCode 走 `/chat/completions` 才對。

Claude 模型只有 `/messages`。送錯端點時，官方列的錯誤是 400 `invalid_request_error`。

這份清單**不會告訴你方案能不能用**。有 GOAT 使用者逐一測試，116 個模型裡有 40 個回 403（[#1250](https://github.com/CommandCodeAI/command-code/issues/1250)），所以還要對照方案頁的模型表。

## 每個對話都要帶工作階段識別碼

從 **2026-12-23 23:59 UTC**（台灣時間 12 月 24 日早上 7:59）開始，GOAT、Pro、Max 的聊天、Responses、Messages 請求如果沒帶工作階段識別碼，會收到 400 `session_id_required`。

規則是**同一個對話從頭到尾用同一個值，開新對話就換一個**。官方會先找 `CommandCode-Session-Id`，沒有才看工具自己的標頭：

| 工具 | 官方接受的標頭 |
| :--- | :--- |
| 任何工具或腳本 | `CommandCode-Session-Id` |
| OpenCode | `x-session-id` |
| Claude Code | `X-Claude-Code-Session-Id` |
| Codex | `session-id`，0.131 以前是 `session_id` |

標頭名稱不分大小寫，值最多 256 個可列印的 ASCII 字元。官方沒有寫無訂閱的帳號會不會被擋，建議一樣帶上。

設定工具之前，先用一個小請求確認金鑰和方案沒問題。這會用掉一點額度：

```bash
export CMD_API_KEY="<你的 Command Code API 金鑰>"
SESSION_ID=$(uuidgen)

curl -i https://api.commandcode.ai/provider/v1/chat/completions \
  -H "Authorization: Bearer $CMD_API_KEY" \
  -H "Content-Type: application/json" \
  -H "CommandCode-Session-Id: $SESSION_ID" \
  -d '{"model":"deepseek/deepseek-v4.1-flash","max_tokens":64,"messages":[{"role":"user","content":"Reply with OK"}]}'
```

這裡就失敗，問題在金鑰、方案或模型。這裡成功、工具卻失敗，再去查工具的設定。

## OpenCode 最小設定

設定檔放在 `~/.config/opencode/opencode.json`，所有專案都會套用。只想用在一個專案，就在專案根目錄放 `opencode.json`。

下面是 OpenCode 2 的寫法，金鑰從環境變數 `CMD_API_KEY` 讀，不用寫進檔案：

```json
{
  "$schema": "https://opencode.ai/config.json",
  "model": "commandcode/deepseek/deepseek-v4.1-flash",
  "providers": {
    "commandcode": {
      "name": "Command Code",
      "env": ["CMD_API_KEY"],
      "package": "@opencode/ai/providers/openai-compatible",
      "settings": {
        "baseURL": "https://api.commandcode.ai/provider/v1"
      },
      "models": {
        "deepseek/deepseek-v4.1-flash": {
          "name": "DeepSeek V4.1 Flash"
        }
      }
    }
  }
}
```

存檔後，在同一個終端機執行：

```bash
export CMD_API_KEY="<你的 Command Code API 金鑰>"
opencode run "Reply with OK"
```

畫面出現 `build · deepseek/deepseek-v4.1-flash`，就代表選到對的模型。

還在用 OpenCode 1 的話，欄位名稱不同：

```json
{
  "$schema": "https://opencode.ai/config.json",
  "model": "commandcode/deepseek/deepseek-v4.1-flash",
  "provider": {
    "commandcode": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "Command Code",
      "options": {
        "baseURL": "https://api.commandcode.ai/provider/v1",
        "apiKey": "{env:CMD_API_KEY}"
      },
      "models": {
        "deepseek/deepseek-v4.1-flash": {
          "name": "DeepSeek V4.1 Flash"
        }
      }
    }
  }
}
```

這兩份設定我用 OpenCode 2.6.7 和 1.19.6 對本機模擬伺服器跑過，都會送到 `/provider/v1/chat/completions`，也都有帶 `x-session-id`。格式來源是 [OpenCode 的供應商文件](https://opencode.ai/docs/providers)與 [V1 轉換說明](https://opencode.ai/docs/migrate-v1)，標頭可以在[公開原始碼](https://github.com/anomalyco/opencode/blob/749499592f03a9d566f94e3a5feadb7f13cef7a8/packages/core/src/session/model-request.ts#L552-L553)看到。

有兩件事先知道：

- 代號 `commandcode` 已經在 OpenCode 使用的[公開模型目錄](https://github.com/anomalyco/models.dev/blob/dev/providers/commandcode/provider.toml)裡，網址和金鑰變數與官方文件一致。
- 除了你選的模型，OpenCode 還會另外送一個請求給小模型。我測到的是 2.6.7 用 GPT-6 Luna，1.19.6 用 Gemini 3.8 Flash，兩個都在 GOAT 的模型表裡。看到用量裡多了它們，不是金鑰外洩。

## Claude Code：網址怎麼填，為什麼先別買

Claude Code 會自己在基底網址後面加 `/v1/messages`（[官方說明](https://code.claude.com/docs/en/llm-gateway-protocol)），所以 `ANTHROPIC_BASE_URL` **不要再加** `/v1`：

```bash
export ANTHROPIC_BASE_URL="https://api.commandcode.ai/provider"
export ANTHROPIC_AUTH_TOKEN="<你的 Command Code API 金鑰>"
export ANTHROPIC_MODEL="claude-sonnet-5-5"
claude
```

最後送到的網址要是 `https://api.commandcode.ai/provider/v1/messages`。如果基底網址多寫了 `/v1`，會變成 `/provider/v1/v1/messages`，得到 404。

2026-12-26 的清單裡，支援 `/messages` 的模型包括：

- `claude-sonnet-5-6`、`claude-sonnet-5-5`、`claude-haiku-5-5`
- `deepseek/deepseek-v4.1-flash`
- `moonshotai/Kimi-K3`
- `z-ai/glm-5.3-flash`

### 為什麼不建議只為 Claude Code 買 GOAT

Claude Code 會在對話中間放 `role: "system"` 的訊息，Command Code 的 `/messages` 只收 `user` 和 `assistant`，所以回 400。回報在 [#1199](https://github.com/CommandCodeAI/command-code/issues/1199) 和更早的 [#1085](https://github.com/CommandCodeAI/command-code/issues/1085)，到 2026-12-26 兩個都還開著，也查不到修復公告。

目前有兩個變數：

- **新版 Claude Code 可能會自己繞過去。** [2.1.347 的更新紀錄](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md)寫到，遇到不明的 400 會重試，再關掉選用功能。我在本機模擬伺服器回同一句錯誤，2.1.345 直接失敗，2.1.347 和 2.1.358 在收到 3 次 400 後，第 4 次成功。連真正的 Command Code 會不會一樣，未知。
- **維護者提過暫時做法。** 維護者在 [#1187](https://github.com/CommandCodeAI/command-code/issues/1187#issuecomment-7660336741) 指向 `CLAUDE_CODE_MODEL_CAPABILITIES="*=-mid_conv_system"`。這個變數不在 Claude Code 的[環境變數文件](https://code.claude.com/docs/en/env-vars)裡。我在 2.1.358 模擬時，它對 DeepSeek V4.1 Flash 有效，對 Claude Sonnet 5.5 沒有效果。

所以**現在不建議只為了 Claude Code 買 GOAT**。已經有 GOAT 的人，可以先把 Claude Code 更新到 2.1.347 以上再試。

## Codex：可以設定，完整流程未知

Codex 的自訂供應商只支援 Responses（[官方設定說明](https://developers.openai.com/codex/config-reference)），所以模型一定要有 `/responses`。設定寫在 `~/.codex/config.toml`，專案裡的 `.codex/config.toml` 不會讀供應商設定：

```toml
model = "gpt-6-luna"
model_provider = "commandcode"

[model_providers.commandcode]
name = "Command Code"
base_url = "https://api.commandcode.ai/provider/v1"
env_key = "CMD_API_KEY"
wire_api = "responses"
```

Codex 0.180.0 在本機模擬時會送到 `/provider/v1/responses`，也有帶 `session-id`，和 [Codex 原始碼](https://github.com/openai/codex/blob/2c3aa99b28a441c46d5ccff3deb0e794d7cef93b/codex-rs/codex-api/src/requests/headers.rs#L30)一致。0.131 以前的版本用 `session_id`，官方也收。

Command Code 的 Provider 文件沒有 Codex 的設定範例，上面是照 Codex 文件的欄位組出來的。**長時間改程式能不能穩定跑完是未知**，目前還開著的回報有：

- 非 OpenAI 模型的回應少了 `phase` 欄位，Codex 可能話說到一半就結束這一輪（[#1206](https://github.com/CommandCodeAI/command-code/issues/1206)）。回報者測到 GPT-6 Luna 有這個欄位，所以範例用它。
- `deepseek/deepseek-v4.1-flash` 會漏掉 Codex 的自訂工具，影響 `apply_patch` 改檔（[#1185](https://github.com/CommandCodeAI/command-code/issues/1185)）。
- GOAT 使用者回報快取命中率只有約 5%，每週額度很快用完（[#1275](https://github.com/CommandCodeAI/command-code/issues/1275)）。

## 錯誤碼排除

先看 HTTP 狀態碼，再看訊息裡的代碼。同樣是 400 或 403，原因可能完全不同。

### 401 UNAUTHORIZED

**原因**：金鑰沒送到，或金鑰無效。不帶金鑰呼叫時，我收到的是 `Invalid 'Authorization' header or token.`，代碼是 `UNAUTHORIZED`。官方文件把這類錯誤寫成 `authentication_error`。

**下一步**：在啟動工具的同一個終端機執行 `[ -n "$CMD_API_KEY" ] && echo set || echo missing`。出現 `missing` 就重新設定變數。OpenCode 1 的 `{env:CMD_API_KEY}` 找不到變數時會變成空字串，看起來就像金鑰錯了。變數有值還是 401，到 Command Code Studio 重新建立金鑰。

用的是 Go 的話，先別換金鑰。[有第三方工具會把 403 顯示成 401](https://github.com/MAXeaglet/commandcode-proxy/issues/76)，真正的原因在下一節。

### 403 upgrade_required

**原因**：帳號是 Go 方案。訊息開頭是 `This method is not allowed. The $1 Go plan can only be used in the Command Code harness`。買點數不會解除這個限制。

**下一步**：留在 Command Code 的 CLI、桌面版或 VS Code 擴充裡用，或照[官方訊息](https://commandcode.ai/docs/plans/go)升級到 GOAT 以上，或改用 MOAT。換工具、換標頭都沒有用。

如果訊息是 `This version of Command Code is no longer supported`，代碼也是 `upgrade_required`，但原因是官方程式太舊，更新就能繼續用。版本要求和更新方法寫在 [Command Code 403、401 錯誤怎麼判斷](/2026/11/26/Command-Code-方案性價比分析/#Command-Code-403、401-錯誤怎麼判斷)。

### 403 MODEL_NOT_IN_PLAN

**原因**：方案有 API 資格，但不包含這個模型。這個代碼不在官方錯誤表裡，403 是看[使用者貼出的原始回應](https://github.com/CommandCodeAI/command-code/issues/930)：`MODEL_NOT_IN_PLAN: Muse Spark 1.1 available in Pro and above plans or extra on demand usage`。

**下一步**：對照 [GOAT](https://commandcode.ai/docs/plans/goat) 或 [Pro](https://commandcode.ai/docs/plans/pro) 的模型表，換成有包含的模型。真的要用那個模型，就加值按量付費或升級。

### 400 session_id_required

**原因**：GOAT、Pro 或 Max 的請求沒有工作階段識別碼。訊息開頭是 `Missing session ID. Send a CommandCode-Session-Id header`。常見情況是工具太舊，或中間的代理把標頭拿掉了。值是空的、`null` 或 `undefined` 也會被拒絕。

**下一步**：先更新工具，再拿掉中間的代理試一次。自己寫的腳本就在對話開始時產生一個 UUID，整段對話都帶同一個。[官方說明](https://commandcode.ai/docs/troubleshooting/errors/session_id_required)寫明這種請求不扣款。

### 400 system 角色遭拒

**原因**：訊息類似 `Invalid discriminator value. Expected 'user' | 'assistant' at messages.1.role`，表示 `/messages` 不收對話中間的 system 角色。它和缺少識別碼都是 400，但**補標頭救不了這個錯誤**。

**下一步**：執行 `claude --version`，低於 2.1.347 就先更新。更新後還是一樣，改用 OpenCode，並追蹤 [#1085](https://github.com/CommandCodeAI/command-code/issues/1085) 有沒有修好。

### 404 Not found

**原因**：最常見的是 `/v1` 重複或漏掉。回應的 `cause` 會寫出你實際打到的網址，例如 `POST https://api.commandcode.ai/provider/v1/v1/messages is not a registered API route`。

**下一步**：把 `cause` 裡的網址和前面的基底網址表比一次。Claude Code 填到 `/provider`，OpenCode 和 Codex 填到 `/provider/v1`。如果訊息說的是找不到模型，就重新查模型清單，換一個模型。#1199 的回報者遇過清單上有、上游卻已經改名的模型。

## 用非官方代理之前

網路上有人用代理改寫請求，來避開 system 角色的錯誤。請先想清楚兩件事：

- **代理看得到你的 API 金鑰、提示詞和它送出的程式碼。** 金鑰外流，別人就能用掉你的額度。
- **用代理把 Go 接到別的工具，違反方案限制。** Go 的官方頁面明寫不允許第三方工具、代理和腳本。

我沒有審過任何一個這類代理，所以這裡不推薦。想比較其他能接外部工具的方案，可以看 [OpenCode Go 方案分析](/2026/12/11/OpenCode-Go-方案性價比分析/)。

## 參考資料

- [Command Code Provider API 文件](https://commandcode.ai/docs/provider)
- [Command Code session_id_required 說明](https://commandcode.ai/docs/troubleshooting/errors/session_id_required)
- [Command Code Go 方案](https://commandcode.ai/docs/plans/go)、[GOAT 方案](https://commandcode.ai/docs/plans/goat)、[Pro 方案](https://commandcode.ai/docs/plans/pro)、[MOAT](https://commandcode.ai/docs/moat)
- [OpenCode 供應商設定](https://opencode.ai/docs/providers)
- [Claude Code 閘道協定](https://code.claude.com/docs/en/llm-gateway-protocol)
- [Codex 設定參考](https://developers.openai.com/codex/config-reference)
- GitHub 回報：[#1199](https://github.com/CommandCodeAI/command-code/issues/1199)、[#1085](https://github.com/CommandCodeAI/command-code/issues/1085)、[#1187](https://github.com/CommandCodeAI/command-code/issues/1187)、[#1206](https://github.com/CommandCodeAI/command-code/issues/1206)、[#930](https://github.com/CommandCodeAI/command-code/issues/930)
