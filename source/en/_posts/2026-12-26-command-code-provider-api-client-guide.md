---
title: "Command Code Provider API With OpenCode, Claude Code and Codex: Setup and Error Fixes"
date: 2026-12-26 21:00:00
updated: 2026-12-28 13:30:00
description: "Which Command Code plans work with OpenCode, Claude Code and Codex, a minimal OpenCode config, and what to do about 401, 403, 400 and 404 errors."
permalink: 2026/12/26/command-code-provider-api-client-guide/
translation_key: command-code-provider-api-client-guide
translations:
  zh-TW: /2026/12/26/command-code-provider-api-client-guide/
  zh-CN: /zh-cn/2026/12/26/command-code-provider-api-client-guide/
categories:
  - AI Tools
tags:
  - AI
  - Command Code
  - OpenCode
  - Claude Code
  - Codex
  - Developer Tools
---

![Flat illustration on a dark navy background: three dark gray terminal windows on the left each send a cyan line toward a glowing white hexagonal gate in the center; the top line turns bright green and passes through, the middle line turns orange and stops at the gate, the bottom line is a gray dashed line, and a row of light blue server racks stands on the right](cover.jpg)

**The $1 Go plan won't work with any of them, even if you buy credits.** GOAT, Pro, and accounts with credits but no plan can all use the API. How well that goes depends on the tool:

- **OpenCode**: start here. The official docs, the source code and my local mock test all agree, and you can paste the config below.
- **Claude Code**: don't buy GOAT just for this yet. The server rejects the system-role messages Claude Code sends, and I found no evidence of a fix.
- **Codex**: some users report connecting. Whether a full coding workflow holds up is unknown.

Already paid and stuck on an error? Jump to [Fix it by error code](/en/2026/12/26/command-code-provider-api-client-guide/#Fix-it-by-error-code).

Facts checked: December 26, 2026. I have not connected to Command Code with a paid key. I only tested each tool's paths and headers with a fake key against a mock server on my own machine.

<!--more-->

## Four plans, three tools

| Plan | OpenCode | Claude Code | Codex |
| :--- | :--- | :--- | :--- |
| **Go** | **No**, even with credits. You get a 403.<br>Evidence: official docs | **No**, even with credits. You get a 403.<br>Evidence: official docs | **No**, even with credits. You get a 403.<br>Evidence: official docs |
| **GOAT** | **Eligible**. Claude is limited to Sonnet 5.6, Sonnet 5.5 and Haiku 5.5.<br>Evidence: official docs, source code, local mock | **Eligible, but don't buy it just for this**. You may hit the system role 400.<br>Evidence: official docs, user reports, local mock | **Eligible, full workflow unknown**. The model needs /responses, so no Claude.<br>Evidence: official docs, user reports, local mock |
| **Pro** | **Eligible**. Adds Claude Sonnet 5, Sonnet 4.6 and Haiku 4.5 to the GOAT list.<br>Evidence: official docs, source code, local mock | **Eligible**, with the same system role 400 problem as GOAT.<br>Evidence: official docs, user reports, local mock | **Eligible, full workflow unknown**. Same limits as GOAT.<br>Evidence: official docs, user reports, local mock |
| **No plan, credits only** | **Eligible**. Usage is billed to your credits.<br>Evidence: official docs, source code, local mock | **Eligible**, with the same system role 400 problem.<br>Evidence: official docs, user reports, local mock | **Eligible, full workflow unknown**. Same limits as GOAT.<br>Evidence: official docs, user reports, local mock |

Eligibility comes from the [Provider API docs](https://commandcode.ai/docs/provider) and the [Go](https://commandcode.ai/docs/plans/go), [GOAT](https://commandcode.ai/docs/plans/goat) and [Pro](https://commandcode.ai/docs/plans/pro) plan pages. Being eligible only means your key can call the API. You still need to check the model and the tool, which is the next section.

If you only have Go, the allowed places to use it are Command Code's own CLI, desktop app and VS Code extension. The other official route is [MOAT](https://commandcode.ai/docs/moat), a paid membership. It works alongside Go, bills your credits, and uses a different URL from the `/provider/v1` one in this guide. Still choosing a plan? See the [Command Code pricing analysis](/en/2026/11/26/command-code-go-goat-moat-pricing-analysis/).

## Check which endpoints your model supports

Each tool calls a different endpoint. If the model isn't served there, the tool can't use it:

| Tool | Base URL you enter | What the tool adds | Endpoint the model needs |
| :--- | :--- | :--- | :--- |
| OpenCode (most models) | `https://api.commandcode.ai/provider/v1` | `/chat/completions` | `/chat/completions` |
| Claude Code | `https://api.commandcode.ai/provider` | `/v1/messages` | `/messages` |
| Codex | `https://api.commandcode.ai/provider/v1` | `/responses` | `/responses` |

You can read the model list without a key:

```bash
curl -s https://api.commandcode.ai/provider/v1/models \
  | jq -c '.data[] | select(.id == "deepseek/deepseek-v4.1-flash" or .id == "z-ai/glm-5.3-flash") | {id, supported_endpoints}'
```

This is what it returned on December 26, 2026:

```json
{"id":"deepseek/deepseek-v4.1-flash","supported_endpoints":["/chat/completions","/responses","/messages"]}
{"id":"z-ai/glm-5.3-flash","supported_endpoints":["/chat/completions","/messages"]}
```

Take Codex, which only uses `/responses`:

- **Supported**: `deepseek/deepseek-v4.1-flash` lists `/responses`, so you can go on to the config.
- **Not supported**: `z-ai/glm-5.3-flash` has no `/responses`, so Codex can't use it. Use it in OpenCode through `/chat/completions` instead.

Claude models only have `/messages`. The docs list the wrong-endpoint error as 400 `invalid_request_error`.

The list **doesn't tell you what your plan covers**. One GOAT user tried every model and got a 403 on 40 of 116 ([#1250](https://github.com/CommandCodeAI/command-code/issues/1250)), so check the model table on your plan page too.

## Send a session ID with every conversation

Since **December 23, 2026 at 23:59 UTC** (3:59 p.m. Pacific), chat, Responses and Messages requests on GOAT, Pro and Max get a 400 `session_id_required` if they don't carry a session ID.

**Keep the same value for the whole conversation, and use a new one when you start another.** The API looks for `CommandCode-Session-Id` first, then falls back to the header your tool sends:

| Tool | Header the API accepts |
| :--- | :--- |
| Any tool or script | `CommandCode-Session-Id` |
| OpenCode | `x-session-id` |
| Claude Code | `X-Claude-Code-Session-Id` |
| Codex | `session-id`, or `session_id` before 0.131 |

Header names are case-insensitive, and the value can be up to 256 printable ASCII characters. The docs don't say whether accounts without a plan are blocked too, so send one anyway.

Before you configure a tool, send one small request to check your key and plan. It uses a little of your allowance:

```bash
export CMD_API_KEY="<your Command Code API key>"
SESSION_ID=$(uuidgen)

curl -i https://api.commandcode.ai/provider/v1/chat/completions \
  -H "Authorization: Bearer $CMD_API_KEY" \
  -H "Content-Type: application/json" \
  -H "CommandCode-Session-Id: $SESSION_ID" \
  -d '{"model":"deepseek/deepseek-v4.1-flash","max_tokens":64,"messages":[{"role":"user","content":"Reply with OK"}]}'
```

If this fails, the problem is your key, plan or model. If this works and the tool doesn't, look at the tool's config.

## Minimal OpenCode config

Put the config in `~/.config/opencode/opencode.json` to use it everywhere, or in `opencode.json` at the root of a single project.

This is the OpenCode 2 format. It reads the key from the `CMD_API_KEY` environment variable, so the key never goes in the file:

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

Save it, then run this in the same terminal:

```bash
export CMD_API_KEY="<your Command Code API key>"
opencode run "Reply with OK"
```

If you see `build · deepseek/deepseek-v4.1-flash`, OpenCode picked the right model.

OpenCode 1 uses different field names:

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

I ran both against a local mock server, using OpenCode 2.6.7 and 1.19.6. Both called `/provider/v1/chat/completions` and sent `x-session-id`. The formats come from the [OpenCode provider docs](https://opencode.ai/docs/providers) and the [V1 migration guide](https://opencode.ai/docs/migrate-v1), and you can see the header in the [source code](https://github.com/anomalyco/opencode/blob/749499592f03a9d566f94e3a5feadb7f13cef7a8/packages/core/src/session/model-request.ts#L552-L553).

Two things to know:

- The `commandcode` ID already exists in the [public model catalog](https://github.com/anomalyco/models.dev/blob/dev/providers/commandcode/provider.toml) OpenCode uses, with the same URL and key variable as the official docs.
- OpenCode also sends an extra request to a small model. In my test, 2.6.7 used GPT-6 Luna and 1.19.6 used Gemini 3.8 Flash. Both are in the GOAT model table. If they show up in your usage, your key hasn't leaked.

## Claude Code: the right URL, and why to wait

Claude Code adds `/v1/messages` to the base URL by itself ([official docs](https://code.claude.com/docs/en/llm-gateway-protocol)), so **leave `/v1` out** of `ANTHROPIC_BASE_URL`:

```bash
export ANTHROPIC_BASE_URL="https://api.commandcode.ai/provider"
export ANTHROPIC_AUTH_TOKEN="<your Command Code API key>"
export ANTHROPIC_MODEL="claude-sonnet-5-5"
claude
```

Requests should end up at `https://api.commandcode.ai/provider/v1/messages`. With an extra `/v1` in the base URL they go to `/provider/v1/v1/messages` and return a 404.

Models that listed `/messages` on December 26, 2026 include:

- `claude-sonnet-5-6`, `claude-sonnet-5-5` and `claude-haiku-5-5`
- `deepseek/deepseek-v4.1-flash`
- `moonshotai/Kimi-K3`
- `z-ai/glm-5.3-flash`

### Why I wouldn't buy GOAT just for Claude Code

Claude Code puts `role: "system"` messages in the middle of a conversation. Command Code's `/messages` endpoint only accepts `user` and `assistant`, so it returns a 400. The reports are [#1199](https://github.com/CommandCodeAI/command-code/issues/1199) and the older [#1085](https://github.com/CommandCodeAI/command-code/issues/1085). Both were still open on December 26, 2026, and I found no announcement of a fix.

Two things could change the picture:

- **Newer Claude Code versions may recover on their own.** The [2.1.347 changelog](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) says it now retries after an unexplained 400, then turns off optional features. When my mock server returned the same error text, 2.1.345 failed outright, while 2.1.347 and 2.1.358 got three 400s and succeeded on the fourth request. Whether that also happens against the real Command Code API is unknown.
- **A maintainer has pointed to a workaround.** In [#1187](https://github.com/CommandCodeAI/command-code/issues/1187#issuecomment-7660336741), it's `CLAUDE_CODE_MODEL_CAPABILITIES="*=-mid_conv_system"`. That variable isn't in Claude Code's [environment variable docs](https://code.claude.com/docs/en/env-vars). In my mock test on 2.1.358 it worked for DeepSeek V4.1 Flash and did nothing for Claude Sonnet 5.5.

So **I don't recommend buying GOAT just for Claude Code right now**. If you already have GOAT, update Claude Code to 2.1.347 or later and try it.

## Codex: you can configure it, but the full workflow is unknown

Custom providers in Codex only support Responses ([config reference](https://developers.openai.com/codex/config-reference)), so your model must list `/responses`. The settings go in `~/.codex/config.toml`. Codex ignores provider settings in a project's `.codex/config.toml`:

```toml
model = "gpt-6-luna"
model_provider = "commandcode"

[model_providers.commandcode]
name = "Command Code"
base_url = "https://api.commandcode.ai/provider/v1"
env_key = "CMD_API_KEY"
wire_api = "responses"
```

Against my local mock, Codex 0.180.0 called `/provider/v1/responses` and sent `session-id`, which matches the [Codex source](https://github.com/openai/codex/blob/2c3aa99b28a441c46d5ccff3deb0e794d7cef93b/codex-rs/codex-api/src/requests/headers.rs#L30). Versions before 0.131 send `session_id`, which the API also accepts.

Command Code's Provider docs have no Codex example. I put this one together from the fields in the Codex docs. **Whether it gets through long coding sessions reliably is unknown**, and these reports are still open:

- Responses from non-OpenAI models lack a `phase` field, so Codex may end its turn halfway through ([#1206](https://github.com/CommandCodeAI/command-code/issues/1206)). The reporter found the field on GPT-6 Luna, which is why the example uses it.
- `deepseek/deepseek-v4.1-flash` drops Codex's custom tools, which affects file edits with `apply_patch` ([#1185](https://github.com/CommandCodeAI/command-code/issues/1185)).
- One GOAT user reports a cache hit rate of about 5%, which burned through the weekly limit fast ([#1275](https://github.com/CommandCodeAI/command-code/issues/1275)).

## Fix it by error code

Read the HTTP status first, then the code in the message. Two 400s or two 403s can have completely different causes.

### 401 UNAUTHORIZED

**Cause**: the key is missing or invalid. When I called the API without a key, I got `Invalid 'Authorization' header or token.` with the code `UNAUTHORIZED`. The docs call this `authentication_error`.

**Next step**: in the terminal you start the tool from, run `[ -n "$CMD_API_KEY" ] && echo set || echo missing`. If it says `missing`, set the variable again. In OpenCode 1, `{env:CMD_API_KEY}` turns into an empty string when the variable isn't set, which looks just like a bad key. If it's set and you still get a 401, create a new key in Command Code Studio.

On Go, don't replace the key yet. [At least one third-party tool shows a 403 as a 401](https://github.com/MAXeaglet/commandcode-proxy/issues/76), and the real cause is in the next section.

### 403 upgrade_required

**Cause**: your account is on Go. The message starts with `This method is not allowed. The $1 Go plan can only be used in the Command Code harness`. Buying credits doesn't lift this.

**Next step**: use Go in Command Code's CLI, desktop app or VS Code extension, or follow the [official options](https://commandcode.ai/docs/plans/go) and move to GOAT or above, or use MOAT. Switching tools or headers won't help.

If the message says `This version of Command Code is no longer supported`, the code is also `upgrade_required`, but the cause is an outdated official client. Updating fixes it. The minimum versions and update steps are in [How to read Command Code 403 and 401 errors](/en/2026/11/26/command-code-go-goat-moat-pricing-analysis/#How-to-Read-Command-Code-403-and-401-Errors).

### 403 MODEL_NOT_IN_PLAN

**Cause**: your plan has API access but doesn't include this model. The code isn't in the official error table. The 403 status comes from a [raw response a user posted](https://github.com/CommandCodeAI/command-code/issues/930): `MODEL_NOT_IN_PLAN: Muse Spark 1.1 available in Pro and above plans or extra on demand usage`.

**Next step**: check the model table for [GOAT](https://commandcode.ai/docs/plans/goat) or [Pro](https://commandcode.ai/docs/plans/pro) and pick a model that's included. If you need that exact model, buy credits or upgrade.

### 400 session_id_required

**Cause**: a GOAT, Pro or Max request had no session ID. The message starts with `Missing session ID. Send a CommandCode-Session-Id header`. Usually the tool is outdated, or a proxy in between stripped the header. Empty values, `null` and `undefined` are rejected too.

**Next step**: update the tool, then try without the proxy. In your own script, create a UUID when the conversation starts and send it on every request. The [official page](https://commandcode.ai/docs/troubleshooting/errors/session_id_required) says you aren't charged for these requests.

### 400 system role rejected

**Cause**: a message like `Invalid discriminator value. Expected 'user' | 'assistant' at messages.1.role` means `/messages` won't accept a system role in the middle of a conversation. It's a 400, just like a missing session ID, but **adding a header won't fix it**.

**Next step**: run `claude --version` and update if it's below 2.1.347. If the error is still there, use OpenCode and watch [#1085](https://github.com/CommandCodeAI/command-code/issues/1085) for a fix.

### 404 Not found

**Cause**: usually a doubled or missing `/v1`. The `cause` field shows the URL you actually called, for example `POST https://api.commandcode.ai/provider/v1/v1/messages is not a registered API route`.

**Next step**: compare the URL in `cause` with the base URL table above. Claude Code ends at `/provider`. OpenCode and Codex end at `/provider/v1`. If the message says the model wasn't found, check the model list again and pick another one. The author of #1199 ran into models that were still listed but had been renamed upstream.

## Before you use an unofficial proxy

Some people run a proxy that rewrites requests to get around the system role error. Think about two things first:

- **The proxy can see your API key, your prompts and any code it forwards.** If the key leaks, someone else can spend your allowance.
- **Using a proxy to connect Go to other tools breaks the plan's rules.** The official Go page says third-party tools, proxies and scripts are not allowed.

I haven't reviewed any of these proxies, so I'm not recommending one. To compare another plan that works with outside tools, see the [OpenCode Go pricing analysis](/en/2026/12/11/opencode-go-plus-pricing-analysis/).

## References

- [Command Code Provider API docs](https://commandcode.ai/docs/provider)
- [Command Code session_id_required page](https://commandcode.ai/docs/troubleshooting/errors/session_id_required)
- Command Code plans: [Go](https://commandcode.ai/docs/plans/go), [GOAT](https://commandcode.ai/docs/plans/goat), [Pro](https://commandcode.ai/docs/plans/pro) and [MOAT](https://commandcode.ai/docs/moat)
- [OpenCode provider config](https://opencode.ai/docs/providers)
- [Claude Code gateway protocol](https://code.claude.com/docs/en/llm-gateway-protocol)
- [Codex config reference](https://developers.openai.com/codex/config-reference)
- GitHub reports: [#1199](https://github.com/CommandCodeAI/command-code/issues/1199), [#1085](https://github.com/CommandCodeAI/command-code/issues/1085), [#1187](https://github.com/CommandCodeAI/command-code/issues/1187), [#1206](https://github.com/CommandCodeAI/command-code/issues/1206) and [#930](https://github.com/CommandCodeAI/command-code/issues/930)
