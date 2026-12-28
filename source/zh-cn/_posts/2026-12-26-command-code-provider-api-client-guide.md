---
title: "Command Code 能接入 Claude Code、OpenCode、Codex 吗？套餐资格、配置与报错排查"
date: 2026-12-26 21:00:00
updated: 2026-12-28 13:30:00
description: "想把 Command Code GOAT 接入 OpenCode、Claude Code 或 Codex，先看套餐有没有 API 资格、模型走哪个接口。附 OpenCode 配置文件与 401、403、400、404 的原因和下一步，连不上时按错误码查。"
permalink: 2026/12/26/command-code-provider-api-client-guide/
translation_key: command-code-provider-api-client-guide
translations:
  zh-TW: /2026/12/26/command-code-provider-api-client-guide/
  en: /en/2026/12/26/command-code-provider-api-client-guide/
categories:
  - AI 科技
tags:
  - AI
  - Command Code
  - OpenCode
  - Claude Code
  - Codex
  - 开发工具
---

![深蓝色背景的扁平插画：左侧三个并排的深灰色终端窗口，各伸出一条青色线路，接到中央一个发光的白色六边形闸门；上方线路亮绿色并穿过闸门，中间线路在闸门前变成橙色并停住，下方线路是灰色虚线，右侧是一排浅蓝色的服务器机柜](cover.jpg)

**每月 $1 的 Go 接不了，充值也不行。** GOAT、Pro，还有没订阅、只充值的账号都有 API 资格，但能不能顺利用起来要看工具：

- **OpenCode**：先选这个。官方文档、源码和本机模拟的结果都对得上，配置文件照下面贴就行。
- **Claude Code**：先别只为了它买 GOAT。服务器会拒绝它发送的 system 角色消息，这个问题还没看到修好的证据。
- **Codex**：有人反馈能连上，完整工作流能不能用还是未知。

已经买了却连不上，直接跳到[报错排查](/zh-cn/2026/12/26/command-code-provider-api-client-guide/#报错排查)。

资料核对日期：2026-12-26。我没有用付费密钥连过 Command Code，工具部分只用假密钥在自己电脑的模拟服务器上测过路径和请求头。

<!--more-->

## 四种套餐 × 三个工具对照表

| 套餐 | OpenCode | Claude Code | Codex |
| :--- | :--- | :--- | :--- |
| **Go** | **不能用**，充值也一样，会收到 403。<br>依据：官方文档 | **不能用**，充值也一样，会收到 403。<br>依据：官方文档 | **不能用**，充值也一样，会收到 403。<br>依据：官方文档 |
| **GOAT** | **有资格**。Claude 只含 Sonnet 5.6、Sonnet 5.5、Haiku 5.5。<br>依据：官方文档、源码、本机模拟 | **有资格，但不建议只为它买**。可能遇到 system 角色 400。<br>依据：官方文档、用户反馈、本机模拟 | **有资格，完整流程未知**。模型要支持 /responses，Claude 不能用。<br>依据：官方文档、用户反馈、本机模拟 |
| **Pro** | **有资格**。Claude 比 GOAT 多了 Sonnet 5、Sonnet 4.6、Haiku 4.5。<br>依据：官方文档、源码、本机模拟 | **有资格**，system 角色 400 的问题和 GOAT 一样。<br>依据：官方文档、用户反馈、本机模拟 | **有资格，完整流程未知**，限制和 GOAT 一样。<br>依据：官方文档、用户反馈、本机模拟 |
| **无订阅，仅充值** | **有资格**，按用量从余额扣。<br>依据：官方文档、源码、本机模拟 | **有资格**，system 角色 400 的问题一样。<br>依据：官方文档、用户反馈、本机模拟 | **有资格，完整流程未知**，限制和 GOAT 一样。<br>依据：官方文档、用户反馈、本机模拟 |

资格依据是 [Provider API 文档](https://commandcode.ai/docs/provider)，以及 [Go](https://commandcode.ai/docs/plans/go)、[GOAT](https://commandcode.ai/docs/plans/goat) 与 [Pro](https://commandcode.ai/docs/plans/pro) 的套餐页。有资格只说明密钥能调用 API，模型和工具还要按下一节核对。

手上只有 Go 的话，官方允许的用法是 Command Code 自己的 CLI、桌面版和 VS Code 扩展。另一条官方途径是付费会员 [MOAT](https://commandcode.ai/docs/moat)。Go 也能搭配，费用从充值余额扣，地址和本文的 `/provider/v1` 不同。还在挑套餐，可以先看 [Command Code 套餐性价比分析](/zh-cn/2026/11/26/command-code-go-goat-moat-pricing-analysis/)。

## 先查模型支持哪个接口

三个工具走的接口不同，模型没开放那个接口就用不了：

| 工具 | 配置里填的 Base URL | 工具会拼上 | 模型要有的接口 |
| :--- | :--- | :--- | :--- |
| OpenCode（一般模型） | `https://api.commandcode.ai/provider/v1` | `/chat/completions` | `/chat/completions` |
| Claude Code | `https://api.commandcode.ai/provider` | `/v1/messages` | `/messages` |
| Codex | `https://api.commandcode.ai/provider/v1` | `/responses` | `/responses` |

模型列表不用密钥就能查：

```bash
curl -s https://api.commandcode.ai/provider/v1/models \
  | jq -c '.data[] | select(.id == "deepseek/deepseek-v4.1-flash" or .id == "z-ai/glm-5.3-flash") | {id, supported_endpoints}'
```

2026-12-26 查到的结果：

```json
{"id":"deepseek/deepseek-v4.1-flash","supported_endpoints":["/chat/completions","/responses","/messages"]}
{"id":"z-ai/glm-5.3-flash","supported_endpoints":["/chat/completions","/messages"]}
```

拿 Codex 来说，它只走 `/responses`：

- **支持的例子**：`deepseek/deepseek-v4.1-flash` 的列表里有 `/responses`，可以继续配置。
- **不支持的例子**：`z-ai/glm-5.3-flash` 没有 `/responses`，不能给 Codex 用，换成 OpenCode 走 `/chat/completions` 才对。

Claude 模型只有 `/messages`。发错接口时，官方列出的错误是 400 `invalid_request_error`。

这份列表**不会告诉你套餐能不能用**。有 GOAT 用户逐个测试，116 个模型里有 40 个返回 403（[#1250](https://github.com/CommandCodeAI/command-code/issues/1250)），所以还要对照套餐页的模型表。

## 每个对话都要带会话 ID

从 **2026-12-23 23:59 UTC**（北京时间 12 月 24 日早上 7:59）开始，GOAT、Pro、Max 的聊天、Responses、Messages 请求如果没带会话 ID，会收到 400 `session_id_required`。

规则是**同一个对话从头到尾用同一个值，开新对话就换一个**。官方会先找 `CommandCode-Session-Id`，没有才看工具自己的请求头：

| 工具 | 官方接受的请求头 |
| :--- | :--- |
| 任何工具或脚本 | `CommandCode-Session-Id` |
| OpenCode | `x-session-id` |
| Claude Code | `X-Claude-Code-Session-Id` |
| Codex | `session-id`，0.131 以前是 `session_id` |

请求头名称不区分大小写，值最多 256 个可打印的 ASCII 字符。官方没写无订阅的账号会不会被拦，建议一样带上。

配置工具之前，先发一个小请求，确认密钥和套餐没问题。这会用掉一点额度：

```bash
export CMD_API_KEY="<你的 Command Code API 密钥>"
SESSION_ID=$(uuidgen)

curl -i https://api.commandcode.ai/provider/v1/chat/completions \
  -H "Authorization: Bearer $CMD_API_KEY" \
  -H "Content-Type: application/json" \
  -H "CommandCode-Session-Id: $SESSION_ID" \
  -d '{"model":"deepseek/deepseek-v4.1-flash","max_tokens":64,"messages":[{"role":"user","content":"Reply with OK"}]}'
```

这里就失败，问题在密钥、套餐或模型。这里成功、工具却失败，再去查工具的配置。

## OpenCode 最小配置

配置文件放在 `~/.config/opencode/opencode.json`，对所有项目生效。只想用在一个项目，就在项目根目录放 `opencode.json`。

下面是 OpenCode 2 的写法，密钥从环境变量 `CMD_API_KEY` 读取，不用写进文件：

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

保存后，在同一个终端里执行：

```bash
export CMD_API_KEY="<你的 Command Code API 密钥>"
opencode run "Reply with OK"
```

看到 `build · deepseek/deepseek-v4.1-flash`，就说明选对了模型。

还在用 OpenCode 1 的话，字段名称不同：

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

这两份配置我用 OpenCode 2.6.7 和 1.19.6 对着本机模拟服务器跑过，都会发到 `/provider/v1/chat/completions`，也都带了 `x-session-id`。格式来源是 [OpenCode 的提供商文档](https://opencode.ai/docs/providers)与 [V1 迁移说明](https://opencode.ai/docs/migrate-v1)，请求头可以在[公开源码](https://github.com/anomalyco/opencode/blob/749499592f03a9d566f94e3a5feadb7f13cef7a8/packages/core/src/session/model-request.ts#L552-L553)里看到。

有两件事先知道：

- `commandcode` 这个代号已经在 OpenCode 使用的[公开模型目录](https://github.com/anomalyco/models.dev/blob/dev/providers/commandcode/provider.toml)里，地址和密钥变量与官方文档一致。
- 除了你选的模型，OpenCode 还会另外给小模型发一个请求。我测到的是 2.6.7 用 GPT-6 Luna，1.19.6 用 Gemini 3.8 Flash，两个都在 GOAT 的模型表里。看到用量里多了它们，不是密钥泄露。

## Claude Code：地址怎么填，为什么先别买

Claude Code 会自己在 Base URL 后面拼上 `/v1/messages`（[官方说明](https://code.claude.com/docs/en/llm-gateway-protocol)），所以 `ANTHROPIC_BASE_URL` **不要再加** `/v1`：

```bash
export ANTHROPIC_BASE_URL="https://api.commandcode.ai/provider"
export ANTHROPIC_AUTH_TOKEN="<你的 Command Code API 密钥>"
export ANTHROPIC_MODEL="claude-sonnet-5-5"
claude
```

最后请求的地址要是 `https://api.commandcode.ai/provider/v1/messages`。如果 Base URL 多写了 `/v1`，会变成 `/provider/v1/v1/messages`，得到 404。

2026-12-26 的列表里，支持 `/messages` 的模型包括：

- `claude-sonnet-5-6`、`claude-sonnet-5-5`、`claude-haiku-5-5`
- `deepseek/deepseek-v4.1-flash`
- `moonshotai/Kimi-K3`
- `z-ai/glm-5.3-flash`

### 为什么不建议只为 Claude Code 买 GOAT

Claude Code 会在对话中间放 `role: "system"` 的消息，Command Code 的 `/messages` 只收 `user` 和 `assistant`，所以返回 400。相关反馈在 [#1199](https://github.com/CommandCodeAI/command-code/issues/1199) 和更早的 [#1085](https://github.com/CommandCodeAI/command-code/issues/1085)，到 2026-12-26 两个都还开着，也查不到修复公告。

目前有两个变数：

- **新版 Claude Code 可能会自己绕过去。** [2.1.347 的更新日志](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md)写到，遇到不明的 400 会重试，再关掉可选功能。我在本机模拟服务器返回同一句错误，2.1.345 直接失败，2.1.347 和 2.1.358 在收到 3 次 400 后，第 4 次成功。连真正的 Command Code 会不会一样，未知。
- **维护者提过临时办法。** 维护者在 [#1187](https://github.com/CommandCodeAI/command-code/issues/1187#issuecomment-7660336741) 指向 `CLAUDE_CODE_MODEL_CAPABILITIES="*=-mid_conv_system"`。这个变量不在 Claude Code 的[环境变量文档](https://code.claude.com/docs/en/env-vars)里。我在 2.1.358 模拟时，它对 DeepSeek V4.1 Flash 有效，对 Claude Sonnet 5.5 没有效果。

所以**现在不建议只为了 Claude Code 买 GOAT**。已经有 GOAT 的人，可以先把 Claude Code 更新到 2.1.347 以上再试。

## Codex：可以配置，完整流程未知

Codex 的自定义提供商只支持 Responses（[官方配置说明](https://developers.openai.com/codex/config-reference)），所以模型一定要有 `/responses`。配置写在 `~/.codex/config.toml`，项目里的 `.codex/config.toml` 不会读取提供商配置：

```toml
model = "gpt-6-luna"
model_provider = "commandcode"

[model_providers.commandcode]
name = "Command Code"
base_url = "https://api.commandcode.ai/provider/v1"
env_key = "CMD_API_KEY"
wire_api = "responses"
```

Codex 0.180.0 在本机模拟时会发到 `/provider/v1/responses`，也带了 `session-id`，和 [Codex 源码](https://github.com/openai/codex/blob/2c3aa99b28a441c46d5ccff3deb0e794d7cef93b/codex-rs/codex-api/src/requests/headers.rs#L30)一致。早于 0.131 的版本用 `session_id`，官方也收。

Command Code 的 Provider 文档没有 Codex 的配置示例，上面是按 Codex 文档的字段拼出来的。**长时间改代码能不能稳定跑完是未知**，目前还开着的反馈有：

- 非 OpenAI 模型的响应少了 `phase` 字段，Codex 可能话说到一半就结束这一轮（[#1206](https://github.com/CommandCodeAI/command-code/issues/1206)）。反馈者测到 GPT-6 Luna 有这个字段，所以示例用它。
- `deepseek/deepseek-v4.1-flash` 会漏掉 Codex 的自定义工具，影响 `apply_patch` 改文件（[#1185](https://github.com/CommandCodeAI/command-code/issues/1185)）。
- 有 GOAT 用户反馈缓存命中率只有约 5%，每周额度很快用完（[#1275](https://github.com/CommandCodeAI/command-code/issues/1275)）。

## 报错排查

先看 HTTP 状态码，再看消息里的代码。同样是 400 或 403，原因可能完全不同。

### 401 UNAUTHORIZED

**原因**：密钥没发出去，或者密钥无效。不带密钥调用时，我收到的是 `Invalid 'Authorization' header or token.`，代码是 `UNAUTHORIZED`。官方文档把这类错误写成 `authentication_error`。

**下一步**：在启动工具的同一个终端执行 `[ -n "$CMD_API_KEY" ] && echo set || echo missing`。出现 `missing` 就重新设置变量。OpenCode 1 的 `{env:CMD_API_KEY}` 找不到变量时会变成空字符串，看起来就像密钥错了。变量有值还是 401，到 Command Code Studio 重新创建密钥。

用的是 Go 的话，先别换密钥。[有第三方工具会把 403 显示成 401](https://github.com/MAXeaglet/commandcode-proxy/issues/76)，真正的原因在下一节。

### 403 upgrade_required

**原因**：账号是 Go 套餐。消息开头是 `This method is not allowed. The $1 Go plan can only be used in the Command Code harness`。充值不会解除这个限制。

**下一步**：留在 Command Code 的 CLI、桌面版或 VS Code 扩展里用，或按[官方提示](https://commandcode.ai/docs/plans/go)升级到 GOAT 以上，或改用 MOAT。换工具、换请求头都没有用。

如果提示是 `This version of Command Code is no longer supported`，代码也是 `upgrade_required`，但原因是官方客户端版本太旧，更新后就能继续用。版本要求和更新方法见 [Command Code 403、401 报错怎么判断](/zh-cn/2026/11/26/command-code-go-goat-moat-pricing-analysis/#Command-Code-403、401-报错怎么判断)。

### 403 MODEL_NOT_IN_PLAN

**原因**：套餐有 API 资格，但不包含这个模型。这个代码不在官方错误表里，403 是看[用户贴出的原始响应](https://github.com/CommandCodeAI/command-code/issues/930)：`MODEL_NOT_IN_PLAN: Muse Spark 1.1 available in Pro and above plans or extra on demand usage`。

**下一步**：对照 [GOAT](https://commandcode.ai/docs/plans/goat) 或 [Pro](https://commandcode.ai/docs/plans/pro) 的模型表，换成包含在内的模型。确实要用那个模型，就充值按量付费或升级。

### 400 session_id_required

**原因**：GOAT、Pro 或 Max 的请求没有会话 ID。消息开头是 `Missing session ID. Send a CommandCode-Session-Id header`。常见情况是工具太旧，或中间的代理把请求头去掉了。值是空的、`null` 或 `undefined` 也会被拒绝。

**下一步**：先更新工具，再去掉中间的代理试一次。自己写的脚本就在对话开始时生成一个 UUID，整段对话都带同一个。[官方说明](https://commandcode.ai/docs/troubleshooting/errors/session_id_required)写明这种请求不扣费。

### 400 system 角色被拒

**原因**：消息类似 `Invalid discriminator value. Expected 'user' | 'assistant' at messages.1.role`，表示 `/messages` 不收对话中间的 system 角色。它和缺少会话 ID 都是 400，但**补请求头解决不了这个错误**。

**下一步**：执行 `claude --version`，低于 2.1.347 就先更新。更新后还是一样，改用 OpenCode，并关注 [#1085](https://github.com/CommandCodeAI/command-code/issues/1085) 有没有修好。

### 404 Not found

**原因**：最常见的是 `/v1` 重复或漏掉。响应里的 `cause` 会写出你实际请求的地址，例如 `POST https://api.commandcode.ai/provider/v1/v1/messages is not a registered API route`。

**下一步**：把 `cause` 里的地址和前面的 Base URL 表对一遍。Claude Code 填到 `/provider`，OpenCode 和 Codex 填到 `/provider/v1`。如果消息说的是找不到模型，就重新查模型列表，换一个模型。#1199 的反馈者遇到过列表里有、上游却已经改名的模型。

## 用非官方代理之前

网上有人用代理改写请求，来避开 system 角色的错误。请先想清楚两件事：

- **代理看得到你的 API 密钥、提示词和它转发的代码。** 密钥泄露，别人就能用掉你的额度。
- **用代理把 Go 接到别的工具，违反套餐限制。** Go 的官方页面明确写了不允许第三方工具、代理和脚本。

我没有审过任何一个这类代理，所以这里不推荐。想比较其他能接外部工具的套餐，可以看 [OpenCode Go 套餐分析](/zh-cn/2026/12/11/opencode-go-plus-pricing-analysis/)。

## 参考资料

- [Command Code Provider API 文档](https://commandcode.ai/docs/provider)
- [Command Code session_id_required 说明](https://commandcode.ai/docs/troubleshooting/errors/session_id_required)
- [Command Code Go 套餐](https://commandcode.ai/docs/plans/go)、[GOAT 套餐](https://commandcode.ai/docs/plans/goat)、[Pro 套餐](https://commandcode.ai/docs/plans/pro)、[MOAT](https://commandcode.ai/docs/moat)
- [OpenCode 提供商配置](https://opencode.ai/docs/providers)
- [Claude Code 网关协议](https://code.claude.com/docs/en/llm-gateway-protocol)
- [Codex 配置参考](https://developers.openai.com/codex/config-reference)
- GitHub 反馈：[#1199](https://github.com/CommandCodeAI/command-code/issues/1199)、[#1085](https://github.com/CommandCodeAI/command-code/issues/1085)、[#1187](https://github.com/CommandCodeAI/command-code/issues/1187)、[#1206](https://github.com/CommandCodeAI/command-code/issues/1206)、[#930](https://github.com/CommandCodeAI/command-code/issues/930)
