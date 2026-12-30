<p align="center"><img src="assets/banner.png" alt="Shinjuku Shield. The privacy suite for AI. Shield once. Pay anywhere." width="100%"></p>

<p align="center">
<img alt="Solana mainnet" src="https://img.shields.io/badge/Solana-mainnet-D22B23?style=flat-square&labelColor=0C0707">
<img alt="x402 facilitator" src="https://img.shields.io/badge/x402-private%20facilitator-D22B23?style=flat-square&labelColor=0C0707">
<img alt="MCP" src="https://img.shields.io/badge/MCP-stdio-DEB868?style=flat-square&labelColor=0C0707">
<img alt="Self-custody" src="https://img.shields.io/badge/keys-self--custody-DEB868?style=flat-square&labelColor=0C0707">
<img alt="Tor" src="https://img.shields.io/badge/Tor-built%20in-ECE6DA?style=flat-square&labelColor=0C0707">
<a href="https://www.tensorblock.co/mcp/servers/github-shinjukustaition-shinjuku-shield-b9624abe"><img src="https://mcp-index.tensorblock.co/v1/servers/github-shinjukustaition-shinjuku-shield-b9624abe/badge.svg" alt="Indexed on TensorBlock MCP Index" /></a>
</p>

# Shinjuku Shield

**The privacy suite for AI. Shield once. Pay anywhere.**

Private, anonymous, untraceable. One private balance pays for web services and AI answers, and no payment names your wallet.

- **Pay x402 sellers on Solana, also ones you have never used before.** x402 is how apps and AI agents pay for web services by themselves. Your AI finds the service, pays it and brings back the answer.
- **Uncensored private AI.** Lyber's uncensored and abliterated models, 25% below Lyber's own price, with zero-data-retention models. No account, no email, no card.
- **Never on our disk.** Our server writes no AI question and no answer to disk.
- **Tor built in.** The wallet runs its own Tor, on by default, and hides your internet address.
- **You hold the keys.** The wallet makes them on your computer. We never have them.
- **No SOL needed.** Add USDC, a digital dollar, on Solana from any wallet or exchange. We pay the network fees.

Works on Windows and Linux: in your terminal, in Claude Code, and as private AI in Hermes.

<a name="get-started"></a>

## Install

**Windows.** Open PowerShell: press the Windows key, type `PowerShell` and press Enter.
Paste this line there and press Enter:

```powershell
irm https://shinjukustaition.com/install.ps1 | iex
```

**Linux.** Open a terminal, paste this line and press Enter:

```sh
curl -fsSL https://shinjukustaition.com/install.sh | sh
```

The line installs Shinjuku, and then setup starts. It asks a few questions: at most of them,
Enter keeps the default ([First steps](#first-steps) lists them). You need no Node.js and no
administrator rights.

To open Shinjuku later, open a new terminal window and type `shinjuku`.

If you use Command Prompt instead:

```bat
curl -fsL -m 10 --retry 3 --retry-all-errors https://shinjukustaition.com/install.cmd -o "%TEMP%\install.cmd" && ("%TEMP%\install.cmd" & del "%TEMP%\install.cmd") || echo The download did not come. Check your internet connection and run the line again, or use the PowerShell line from the same page.
```

## First steps

Tor is optional: setup asks whether to use it. On Windows and on Linux x64 the wallet runs its own Tor in the background: you start nothing.

### What the install line does

The line installs the `shinjuku` command for your user, with no sudo and no administrator
rights, and starts setup.
The line changes your PATH, so that each new window finds the command. On Windows it adds
its folder to your user PATH. On Linux it adds a line to your shell's start files (for
example `~/.bashrc` and `~/.profile`) when its folder is not on your PATH yet. To leave PATH as it is, set
`SHINJUKU_NO_MODIFY_PATH=1` before you run the line.
The line downloads Shinjuku from our website and Node.js from nodejs.org directly (Tor is not set
up yet), so both see your IP address for that download.

### If you install with npm on Windows

If you installed Shinjuku with npm on Windows and PowerShell says that running scripts is disabled, use the Command Prompt line above. If you install Shinjuku with npm on Windows, type the npm line and your first `shinjuku` in Command Prompt: Windows PowerShell's default setting refuses npm's script files ("running scripts is disabled"). After the first `shinjuku` in Command Prompt, plain `shinjuku` works in PowerShell too.

### Setup's questions

Setup asks these questions, in this order: make a new wallet or restore one; use Tor
(Enter = yes); which AI apps on this computer to add Shinjuku to (only when it finds
some); where to save your backup; and how much USDC to add (Enter = add money later). At
the end it asks one more question: when your private balance holds money, "Ask your first
private AI question now?"; else "Open Shinjuku now?". At the backup question, type a
number from the list or a folder (or s to skip for now). At the other questions, Enter
keeps the default.
It makes the wallet on your machine and a private passphrase file, and
downloads every proof file it needs (about 205 MB on Linux, 225 MB on Windows, checked by hash).
Some of these files are programs from us. The wallet runs them on your computer to make
the proofs for its private payments. The set of files is the one that this wallet version
names, or a newer one that our signed release list names, for example after an upgrade of
the payment program on Solana.

### Add it to your agent app

For Claude Code, run
`shinjuku setup --add-to claude-code` once. For Claude Desktop, Cursor and
other apps, setup prints the config at the end: paste it once (in Claude
Desktop, Settings > Developer > Edit Config opens its settings file). Then
restart the app once. On Windows, Claude Desktop keeps running when you close
its window: right-click its icon by the clock (it may be under the ^ arrow
there) and choose Exit, then open it again. On a Mac, press Command+Q. Your
agent app then starts the wallet by itself.

Setup also adds the wallet for you to other apps: `--add-to codex` for the ChatGPT desktop app (its Codex
side) and Codex CLI, `--add-to claude-desktop` for Claude Desktop, also
the Microsoft Store version, and `--add-to hermes` for Hermes Agent. Setup then
says how to restart and check that app. In the ChatGPT desktop app, use its Codex side: ChatGPT's own chat
cannot start a program on your computer.

### Add money

Ask your agent "Give me an address to add 1 USDC to my wallet." It gives
you a one-time address. If you skipped the backup in setup, it asks you to save the
backup first. Nothing moves until you send USDC on Solana to it
from your own wallet or an exchange. You need no SOL. A few minutes after it
arrives, the wallet moves it into your own private balance; it pays no one
and sends nothing out.

### Use it

Ask your agent to pay a URL, find a paid API, send money out,
or ask an AI model. Every feature below works from a plain request.

In a terminal, `shinjuku help` lists every command.

### Remove Shinjuku (beta)

In a terminal, type `shinjuku uninstall`. It shows what it will remove and asks first. It takes the
wallet out of your agent apps and removes the program (if you installed with npm, it shows the npm line to type). Your
wallet folder, with your keys and your money, stays on the computer, and a new install uses it again. Do not delete that
folder unless you have a backup of it.

## For builders

Shinjuku Shield is a privacy-only x402 payment facilitator on Solana.
An agent pays an x402 endpoint from a balance that it holds itself. No
transaction names its wallet as the payer.

- **Privacy-only.** We do not offer a cheaper path that is not private.
- **You keep your keys.** The wallet makes your keys on your machine. We
  never hold them, and only they can spend your balance.
- **We relay and pay the fees.** Our relayer sends your relayed deposits and
  exits and pays their network fees. Our facilitator pays the network fee of
  each payment that it settles.
- **One balance.** Your Shinjuku Shielded balance is a set of redeemable
  notes that you hold. The wallet shows it as one number.
- **Outside sellers work.** Any Solana x402 `exact` seller that takes USDC
  gets paid, whichever facilitator it uses (Coinbase CDP, PayAI, or any
  other). The seller changes nothing. Your wallet pays us privately, and we
  pay the seller from our own float. The chain shows Shinjuku paying the
  seller, never your wallet.

## What your agent gets

The private x402 facilitator, inside your agent.

Shinjuku Shield settles x402 payments from a shielded USDC balance on
Solana: on chain, a shielded payment names no payer. This MCP server
is how your agent uses it. It runs on your machine, under caps that only you
set.

- **Self-custody.** The server runs on your machine. Your keys never leave
  it. We never run it, and only your keys can spend your balance.
- **Shielded payments.** Your agent pays from a shielded balance. With Tor
  (setup asks; on by default), no server sees your IP address.
- **Set up in one step.** One line installs Shinjuku and starts setup. You need no
  Node.js. Setup makes the wallet, a private passphrase file, and the checked
  proof tools.
- **Add funds from 0.01 USDC.** Ask your agent to add funds.
  `wallet_add_funds` gives a one-time address. Send USDC to it from any
  wallet or exchange, and it becomes private by itself.
- **Caps that only you set.** Spending limits are optional; by default there
  is none (only the balance bounds a payment). Setup records the ones you set.
  A tool call can only lower them, never raise them.
- **Find sellers.** `find_paid_services` searches public x402 listings
  (Coinbase x402 Bazaar, PayAI, Dexter, and others) on your machine.
- **Pay any Solana `exact` seller.** A seller on Coinbase CDP, PayAI, or any
  other facilitator is paid through Shinjuku: your wallet pays us privately,
  and we pay the seller from our own float. Nothing to fill or set aside.
- **Look before you pay.** `check_price` shows the price and whether your
  caps allow it. It pays nothing.
- **No SOL.** `wallet_add_funds` and `wallet_shield` need only USDC. Our
  facilitator's relayer pays the network fee.
- **Never twice.** A retry with the same `request_id` resumes the same
  payment, deposit, or unshield. It never starts a second one.
- **No RPC, no sign-up, no API key.** Reads go through our relay by default.
  Your own RPC always wins if you give one.

This repository holds the setup guide, the [examples](examples/), the [docs](#docs), the
[changelog](CHANGELOG.md), and the published SHA-256 hashes of every wallet file and its proof tools
([Releases](#releases)). It holds no server code, no circuit code, and no wallet source code.

## Docs

- [How it works](docs/how-it-works.md): x402, our three schemes, the flow
  of one payment, and what runs where.
- [Privacy model](docs/privacy-model.md): what the chain, the seller, our
  facilitator, the RPC, and the MCP host see, with each limit.
- [Sell with Shinjuku Shielded](docs/sell-with-shinjuku.md): get paid by
  Shinjuku Shielded buyers with stock x402 middleware, and get listed.
- [Proof](docs/proof.md): live mainnet transactions, and what each one shows
  and hides.
- [FAQ](docs/faq.md): custody, cost, networks, Tor, recovery, and audits.
- [Changelog](CHANGELOG.md): what changed in each release. The first
  changelog of the wallet file, up to `08a4b56f` (npm 0.3.8):
  [changelog-to-0.3.8.md](docs/changelog-to-0.3.8.md).

> **Notice, 2026-11-01:** Shinjuku updated its on-chain program at 11:50 UTC.
> If you use version 0.3.131, update to the stable version 0.3.383: run the line in
> [Install](#install). Your balance is safe.
> The next release follows such an update by itself.

## Release 0.3.383

Stable version, pinned 2026-12-29. A self-custody wallet for AI agents. It
pays any x402 endpoint from a shielded balance, and no transaction names
your wallet as the payer. Setup is one line on Windows and on Linux. Your
agent does the rest from plain requests.

| | |
|---|---|
| Pinned version | `shinjuku-shield@0.3.383` |
| Wallet release | 63ab76a0 ([its hash](#releases)) |
| Network | Solana, USDC |

0.3.383 replaces 0.3.382. Its [changelog](CHANGELOG.md) entry lists each change.

### What changed since 0.3.382

- **Private AI in Hermes, paid from your wallet:** type `shinjuku hermes-key`. The wallet
  makes your Hermes key and puts USDC on it privately from your private balance.
- **Setup keeps the apps you left unticked,** also after an update.
- **Your AI app knows about a send you just made in the terminal:** the same send within
  10 minutes sends nothing new, and the app asks whether to send it again.
- **Over Tor:** the wallet tries another path when one does not open within 4 seconds, starts
  its own Tor again by itself after a short internet drop, and also refuses direct name
  lookups and UDP.
- **Your balance says when it was read** when it comes from an earlier read.

If Windows blocks the update line that an older wallet shows, use the line in
[Install](#install) at the top (or on the website): it installs 0.3.383 and keeps your wallet.

### Update from an older version

Your wallet, its address and its balance stay the same. Save a backup first: type
`shinjuku` and press b. Nothing updates by itself. Use the way you installed Shinjuku:

- **The one-line install:** run the line from [Install](#install) again. Setup starts by
  itself and moves your AI apps that use this wallet to the new version. Then restart
  those apps.
- **npm:** install the `shinjuku` package again with npm, as you did the first time (on Windows, in Command Prompt).
  Then type `shinjuku` (on Windows, in Command Prompt too): it moves your AI apps in the same way. Restart those apps. With
  a Node.js that is too old for the wallet, use the one-line install in place of this.
  Update the same way you installed: an npm install does not replace an older one-line
  install, and your terminal can then still start the older one.

Setup says one line for each app. When an app was not moved, the line gives the reason
and what to type. Two cases need you:

- **Claude Desktop or the ChatGPT app is open:** setup asks you to quit it first.
- **You added your own settings to the Shinjuku entry of an app:** setup can leave that
  entry as it is. An entry with no version in it also stays.

In 0.3.335 and in every candidate up to 0.3.356, the update notice in your agent app
does not name these steps. Use the steps above.

### Known limits

- After a break of a few hours, the next question of a long AI chat can take several
  times more from your AI credit than the one before it. The AI company then reads the
  whole chat again at its full price. A new chat costs less.
- The home screen tries to move each AI app once for each version. After a try that
  failed, type `shinjuku setup` to try again.
- To go back to an older version, install it again, then run `shinjuku setup` and tick
  each AI app. An older version does not move the apps or a running private AI address
  by itself.

## Release 0.3.382

The previous stable version, pinned 2026-12-26 and replaced by 0.3.383 on
2026-12-29.

| | |
|---|---|
| Pinned version | `shinjuku-shield@0.3.382` |
| Wallet release | 4cd6d3c9 ([its hash](#releases)) |
| Network | Solana, USDC |

0.3.382 replaced 0.3.380: seller payments that came back go through, one question per send,
and the same send twice within 10 minutes sends nothing new.

## Release 0.3.380

An older stable version, pinned 2026-12-24 and replaced by 0.3.382 on
2026-12-26.

| | |
|---|---|
| Pinned version | `shinjuku-shield@0.3.380` |
| Wallet release | 6b875d78 ([its hash](#releases)) |
| Network | Solana, USDC |

0.3.380 replaced 0.3.379: the home screen names a newer stable version and its install line.

## Release 0.3.379

An older stable version, pinned 2026-12-24 and replaced by 0.3.380 on
2026-12-24.

| | |
|---|---|
| Pinned version | `shinjuku-shield@0.3.379` |
| Wallet release | abbcdf73 ([its hash](#releases)) |
| Network | Solana, USDC |

0.3.379 replaced 0.3.378: clearer answers when you send, plainer failure messages, setup
says what a no does, and money you received can be sent out at once.

## Release 0.3.378

An older stable version, pinned 2026-12-22 and replaced by 0.3.379 on
2026-12-24.

| | |
|---|---|
| Pinned version | `shinjuku-shield@0.3.378` |
| Wallet release | a01beef8 ([its hash](#releases)) |
| Network | Solana, USDC |

0.3.378 replaced 0.3.374: Hermes asks again before 11 of the wallet's tools, amounts are
easier to type, plain words for a wallet too old for the pool and after a program
update, clearer deposit answers, and receipts with no seller transfer.

## Release 0.3.374

The previous stable version, pinned 2026-12-22 and replaced by 0.3.378 on
2026-12-22.

| | |
|---|---|
| Pinned version | `shinjuku-shield@0.3.374` |
| Wallet release | af2b4602 ([its hash](#releases)) |
| Network | Solana, USDC |

0.3.374 replaced 0.3.370: Windows lines with no `.cmd` file, one plain line for a slow
send in a terminal, a send of all of a balance made of received payments, and a stop
before adding money when its setup files are missing.

## Release 0.3.370

An older stable version, pinned 2026-12-18 and replaced by 0.3.374 on
2026-12-22.

| | |
|---|---|
| Pinned version | `shinjuku-shield@0.3.370` |
| Wallet release | 617a6308 ([its hash](#releases)) |
| Network | Solana, USDC |

0.3.370 replaced 0.3.368: Tor bridges remembered between tries, plain words when no way
into Tor works, a balance check before a private AI question with several paid steps,
and the Windows install lines.

## Release 0.3.368

An older stable version, pinned 2026-12-18 and replaced by 0.3.370 on
2026-12-18.

| | |
|---|---|
| Pinned version | `shinjuku-shield@0.3.368` |
| Wallet release | bc510a57 ([its hash](#releases)) |
| Network | Solana, USDC |

0.3.368 replaced 0.3.366: Tor gets only the bridges that answer, true waiting words for
Tor, Tor starts again by itself, and less memory.

## Release 0.3.366

An older stable version, pinned 2026-12-16 and replaced by 0.3.368 on
2026-12-18.

| | |
|---|---|
| Pinned version | `shinjuku-shield@0.3.366` |
| Wallet release | 3e996fbe ([its hash](#releases)) |
| Network | Solana, USDC |

0.3.366 replaced 0.3.362: Tor through a bridge on a network that blocks it, a payment
that was cut off is checked again and never paid twice, and the wallet pays in USDC only.

## Release 0.3.362

An older stable version, pinned 2026-12-16 and replaced by 0.3.366 on
2026-12-16.

| | |
|---|---|
| Pinned version | `shinjuku-shield@0.3.362` |
| Wallet release | b498351e ([its hash](#releases)) |
| Network | Solana, USDC |

0.3.362 replaced 0.3.360: on Windows the wallet and the installers start Windows's own
programs only from the Windows folder, and a Hermes message that you stop and ask
again is paid once.

## Release 0.3.360

An older stable version, pinned 2026-12-16 and replaced by 0.3.362 on
2026-12-16.

| | |
|---|---|
| Pinned version | `shinjuku-shield@0.3.360` |
| Wallet release | f94e4f7c ([its hash](#releases)) |
| Network | Solana, USDC |

0.3.360 replaced 0.3.357: the wallet's Tor starts again after a long time without
use, the wallet keeps your saved AI model when the AI service gives it a new version
name, and setup shows only the AI apps that are on this computer.

## Release 0.3.357

The previous stable version, pinned 2026-12-14 and replaced by 0.3.360 on
2026-12-16.

| | |
|---|---|
| Pinned version | `shinjuku-shield@0.3.357` |
| Wallet release | 7a2ec16e ([its hash](#releases)) |
| Network | Solana, USDC |

0.3.357 replaced 0.3.335: the Windows proof programs carry the code signature of
Shinjuku Staition LLC, setup moves your AI apps to the new version after an
update, and the private AI address answers until its limit is really spent.

## Release 0.3.335

The previous stable version, pinned 2026-12-04 and replaced by 0.3.357 on
2026-12-14.

| | |
|---|---|
| Pinned version | `shinjuku-shield@0.3.335` |
| Wallet release | c9fef54e ([its hash](#releases)) |
| Network | Solana, USDC |

0.3.335 replaced 0.3.324: one line installs Shinjuku and starts setup, with no
Node.js needed, the home screen groups its keys and fits small windows, and
`shinjuku payments` lists your past payments.

## Release 0.3.324

The previous stable version, pinned 2026-12-02 and replaced by 0.3.335 on
2026-12-04.

| | |
|---|---|
| Pinned version | `shinjuku-shield@0.3.324` |
| Wallet release | 678b3514 ([its hash](#releases)) |
| Network | Solana, USDC |

0.3.324 replaced 0.3.322: a private balance below one cent stayed in the
wallet when you sent money out, and the backup step offered a folder window
only on a computer that can open one.

## Release 0.3.322

The previous stable version, pinned 2026-12-01 and replaced by 0.3.324 on
2026-12-02.

| | |
|---|---|
| Pinned version | `shinjuku-shield@0.3.322` |
| Wallet release | ab8896af ([its hash](#releases)) |
| Network | Solana, USDC |

0.3.322 replaced 0.3.281: a first setup asked fewer and plainer questions,
a send of the whole balance went out in whole cents, and the private AI
named the price Shinjuku quoted before it paid.

## Release 0.3.281

The previous stable version, pinned 2026-11-26 and replaced by 0.3.322 on
2026-12-01.

| | |
|---|---|
| Pinned version | `shinjuku-shield@0.3.281` |
| Wallet release | 8d5479bf ([its hash](#releases)) |
| Network | Solana, USDC |

0.3.281 replaced 0.3.270: setup added the wallet to your AI apps from a
checklist, npm installed it also on an older Node.js
22 or 24, and adding money showed one screen with the address and its QR
code.

## Release 0.3.270

The previous stable version, pinned 2026-11-24 and replaced by 0.3.281 on
2026-11-26.

| | |
|---|---|
| Pinned version | `shinjuku-shield@0.3.270` |
| Wallet release | c1161b8c ([its hash](#releases)) |
| Network | Solana, USDC |

0.3.270 replaced 0.3.269: "send all" worked from a wallet that holds only
payments it received, a balance read in an app that starts the wallet for
each request stayed current, and a payment or send question that closed
with no answer said so.

## Release 0.3.269

The previous stable version, pinned 2026-11-24 and replaced by 0.3.270 on
2026-11-24.

| | |
|---|---|
| Pinned version | `shinjuku-shield@0.3.269` |
| Wallet release | 5ad25174 ([its hash](#releases)) |
| Network | Solana, USDC |

0.3.269 replaced 0.3.266: setup became shorter to read, USDC that reached a
closed add-money address went in by itself, a send back to the wallet you added
money from asked each time, and the balance answer came in about 3 seconds.

## Release 0.3.266

The previous stable version, pinned 2026-11-23 and replaced by 0.3.269 on
2026-11-24.

| | |
|---|---|
| Pinned version | `shinjuku-shield@0.3.266` |
| Wallet release | ef26aca4 ([its hash](#releases)) |
| Network | Solana, USDC |

0.3.266 replaced 0.3.218: the npm package carried the Tor program, setup checked
its proof files faster, a send whose network dropped went on by itself, and
each payment through Shinjuku got its own fee.

## Release 0.3.218

An older stable version, pinned 2026-11-11 and replaced by 0.3.266 on
2026-11-23.

| | |
|---|---|
| Pinned version | `shinjuku-shield@0.3.218` |
| Wallet release | 947a6309 ([its hash](#releases)) |
| Network | Solana, USDC |

0.3.218 was the 0.3.217 code plus fixes for price checks, update messages,
the backup question in Hermes and payment links.

## Release 0.3.217

An older stable version, pinned 2026-11-11 and replaced by 0.3.218 on
2026-11-11.

| | |
|---|---|
| Pinned version | `shinjuku-shield@0.3.217` |
| Wallet release | 80851766 ([its hash](#releases)) |
| Network | Solana, USDC |

0.3.217 passed live runs with real USDC on production on 2026-11-11 in the
Hermes desktop app (install, price check, a paid call, a pay-me link,
receipts) and in a terminal (the speed check with and without Tor).

## Release 0.3.210

An older stable version, pinned 2026-11-11 and replaced by 0.3.217 on
2026-11-11.

| | |
|---|---|
| Pinned version | `shinjuku-shield@0.3.210` |
| Wallet release | 2b7c138c ([its hash](#releases)) |
| Network | Solana, USDC |

0.3.210 passed live runs with real USDC on production on 2026-11-11, in a
terminal and through the wallet's MCP tools: setup, add money, balance, pay a
new seller with and without Tor, send to your own wallet, cancel, receipts,
private AI answers, and a price check in the Hermes app.

## Release 0.3.131

An older stable version, pinned 2026-10-30 and replaced by 0.3.210 on
2026-11-11.

| | |
|---|---|
| Pinned version | `shinjuku-shield@0.3.131` |
| Wallet release | 3c8b302d ([its hash](#releases)) |
| Network | Solana, USDC |

### Features

Each feature here passed a live run on the published 0.3.131 package, on
production, with real USDC: the check of the stable version, from
2026-10-30 23:51 UTC to 2026-10-31 00:33 UTC, in Claude Code and in a
terminal. No other agent app was run on 0.3.131. Three tools have new names since then:
`pay_for_service`, `check_price` and `find_paid_services` (in 0.3.131: `x402_pay`, `x402_preview` and
`x402_discover`; the old names still work). One feature has no run
of its own on 0.3.131: one question with `shinjuku infer`.

**Add money**

- **Add funds** (`wallet_add_funds`, `shinjuku add-funds`). A new one-time
  address for each deposit, from 0.01 USDC. Send from any wallet or exchange;
  no SOL needed. The wallet makes it private by itself after it lands, even
  if your agent app closed. Ask: "Give me an address to add 1 USDC to my wallet."
  Terminal: `shinjuku add-funds --route exchange --amount 1`
- **Make public USDC private** (`wallet_shield`). USDC that sits on the
  wallet's own public address moves into the shielded balance. The
  facilitator pays the network fee. Ask: "Make the USDC on my address
  private."

**Pay**

- **Pay any x402 endpoint** (`pay_for_service`, `shinjuku pay`, `shinjuku curl`).
  Pays an x402 URL from the shielded balance and returns the answer. The
  seller gets paid as usual; no transaction names your wallet as the payer. The
  price and the fee show in the answer. Ask: "Pay for this endpoint and show
  me what it returns: <url>"
- **Price preview** (`check_price`). Shows what a URL costs before you pay.
  Nothing is paid or signed. Ask: "How much does this URL cost?"
- **Find paid APIs** (`find_paid_services`). Searches public x402 endpoints for a
  job. Your search words stay on your machine; nothing is paid. Ask: "Find a
  paid API for Brazil inflation data."
- **Automatic refunds** (`pay_for_service`). If the seller fails before it takes the
  money, the full amount comes back to the private balance by itself. If the
  seller took the money and gave nothing, the receipt says so with the
  seller's transaction. Nothing to ask: the receipts show each refund and its
  transaction.
- **Slow sellers, never paid twice** (`pay_for_service`). When a seller is slow, the
  wallet answers early and keeps waiting. Asking again with the same request
  continues the same payment. It never pays twice. Ask again with the same
  request when the agent tells you the seller is still working.
- **Images and files** (`pay_for_service`). A paid answer that is an image or a file
  is saved in the wallet folder, with its path and hash. Ask: "Buy a QR code
  for this text from <url>."
- **Cancel** (`wallet_cancel`, `shinjuku cancel`). Closes a payment that can
  no longer settle, so its reserved money comes back. A finished payment
  cannot be taken back, and the wallet says so. Ask: "Cancel that payment."

**Send money out**

- **Send to an address** (`wallet_unshield`, `shinjuku unshield`). Sends some
  or all of the private balance to any Solana wallet as plain USDC. The
  facilitator pays the network fee. Ask: "Send my whole private balance to my
  main wallet." Terminal: `shinjuku unshield --amount all --to <address>`
- **Send all of it** (`wallet_unshield`, `shinjuku unshield --amount all`). A
  balance from several deposits is readied by itself when you send all of it.
  You do nothing extra. Ask: "Send all of it."
- **Spend a received payment** (`wallet_unshield`). A wallet that only
  received private payments can send them out directly, with no extra step.
  Ask: "Send what I received to <address>."

**Your wallet**

- **Balance** (`wallet_balance`, `shinjuku balance`). One number: what you can
  spend. It also shows any public USDC on the wallet's own address and any
  money still on its way. Ask: "What is my private balance?"
- **Receipts** (`wallet_receipts`). Every payment, refund, deposit and send,
  newest first, with the seller, the price, the fee and the transactions.
  Ask: "Show my receipts from today. Did I get my money back on failed
  payments?"
- **Spending limits** (`--max-payment`, `--max-session`, `shinjuku limits`).
  Optional limits per payment and per 24 hours. A payment over a limit is
  refused before anything is paid, and the answer says how to change the
  limit. Set them in setup or in your host's MCP entry, for example
  `--max-payment 0.05`.
- **Version pin and update notice** (`npx ... shinjuku-shield@0.3.383 mcp`).
  Your host runs the exact version it names. When a new stable version is ready,
  the wallet tells you in your agent app. [Update](#update-from-an-older-version)
  says what to do for each way to install.

**Private AI**

- **Ask an AI model** (`inference_chat`). Your agent asks an AI model and pays
  for the answer from the shielded balance. No transaction names your wallet
  as the payer. Ask: "Ask a private AI model: what is the capital of France?"
- **Terminal chat** (`shinjuku chat`). A private AI chat in your terminal. On your
  computer the conversation stays in memory only and is gone when you exit.
  Shinjuku's server, the AI service and the company that runs the model see your
  words and the answers (with Tor on, not your IP address). Shinjuku's
  server keeps each answer in its memory for about 10 minutes, to send it again. Terminal:
  `shinjuku chat`, then `/cost` and `/exit`
- **One question** (`shinjuku infer`). One question, one paid answer, no setup
  flags. Terminal: `shinjuku infer "Say hello"` or
  `echo "Say hello" | shinjuku infer -`
- **Private AI address for your apps** (`shinjuku infer start`,
  `inference_server`). A local OpenAI-compatible address
  (`http://127.0.0.1:11402/v1`) with an API key. Any app that speaks the
  OpenAI chat API gets private paid answers. The address accepts the streaming
  format, and the text arrives when the answer is complete. It runs in
  the background after the terminal closes, but not after the computer
  restarts: then run `shinjuku infer start` again (the API key
  stays the same). Ask: "Start my local private AI address." Terminal: `shinjuku infer start`, `shinjuku infer status`,
  `shinjuku infer stop`

**Privacy and setup**

- **Tor** (`setup --tor`, `--tor`, `--no-tor`). With Tor, every request goes
  through Tor and reaches the facilitator through its onion service, so no
  server sees your IP address. On a network that blocks Tor, the wallet goes in through a Tor
  bridge: the bridge sees your IP address, but not what you open. Setup asks before it uses a
  volunteer's computer (Snowflake) or downloads its public files straight from our site; then
  they see your IP address. After a Tor setup, every command uses Tor by
  itself. On Windows and on Linux x64 the wallet runs its own Tor in the background: you start nothing. On Linux on
  another processor (arm64), run your own Tor with `HTTPTunnelPort 127.0.0.1:9080` in its `torrc`, then
  `setup --tor`.
- **Self-custody** (`shinjuku setup`, `backup-export`). The keys are made and
  kept on your machine. Only your keys move your balance. The facilitator
  settles and pays network fees; only your keys can spend your balance. Back up after
  setup: `shinjuku help backup-export`
- **The terminal command**
  (setup offers to install it). Every
  wallet action from a terminal: setup, add-funds, balance, pay, unshield,
  chat, infer and more. Terminal: `shinjuku help`

### Speed

The time from "pay" to the seller's data, for the first payment to a seller
the wallet never paid before (a fresh wallet process, production,
2026-10-23, version 0.3.86):

| Route | First seller | Second seller |
|---|---|---|
| Direct | 4.85 s (payai.agentstools.dev) | 11.31 s |
| Over Tor | 9.94 s (werner.ddns.net) | 18.14 s |

### Fixed since 0.3.86

These seven issues of the older stable version 0.3.86 are fixed in 0.3.131.
Each fix passed a live run when it came out (0.3.87 to 0.3.91).

1. When a seller fails before it takes the money, the answer starts with
   "Paid". The money is not taken and comes back by itself.
2. The terminal send prints one internal line that starts with
   `SELLER_STORE`.
3. `shinjuku chat` can print raw Tor lines while Tor is slow.
4. When the spending limit comes from the host's MCP entry, the refusal names
   setup as the place to change it.
5. Before a send that needs the balance readied first, the agent may not
   tell you it takes about 2 minutes.
6. In a terminal, balance, infer and unshield print internal Tor, RPC and
   history lines.
7. A plain `shinjuku balance` right after a deposit can show no number.
   `shinjuku balance --refresh` shows it.

Payments to outside sellers show the price and the seller on chain as any
x402 payment does; no transaction names the wallet that paid. Every
release and its changes: [CHANGELOG.md](CHANGELOG.md).
## Talk to it in plain words

Ask your agent the way you would ask a person:

| You say | Your agent calls |
|---|---|
| "what is my balance" | `wallet_balance` |
| "add 0.50 USDC to my shielded balance" | `wallet_add_funds` |
| "shield 5 USDC" | `wallet_shield` |
| "find a seller of satellite images" | `find_paid_services` |
| "pay this URL" | `check_price`, then `pay_for_service` |
| "ask an AI model privately" | `inference_chat` |
| "send 2 USDC privately to <address>" | `wallet_unshield` |

Each answer tells the agent the exact next call. The wallet reads the chain
and writes an encrypted backup by itself, so you never run a command for
upkeep.

## Tools

### SETUP

On a machine with no wallet, the server starts in setup mode.

| Tool | What it does |
|---|---|
| `shinjuku_setup` | Asks you to confirm in your MCP client that it may create a Shinjuku Shielded wallet on this machine, and shows the caps. Then it runs the setup and switches the same server to the wallet tools. It never asks for a secret. A client that cannot ask is told to run the setup in a terminal. |
| `wallet_status` | Says whether the wallet is set up, and what to do next. |

In setup mode, every money tool answers `wallet_not_set_up` and does
nothing.

### FUND

| Tool | What it does |
|---|---|
| `wallet_add_funds` | Gives a new one-time Solana address of this wallet and a `solana:` pay link. Send USDC to it from any wallet or exchange, from 0.01 USDC. You need no SOL. A few minutes after the USDC arrives, it becomes private by itself while the MCP server runs. One round takes up to 5 USDC; a larger amount goes in by rounds. Use each address for one payer. The call itself moves no money. |
| `wallet_shield` | Moves USDC that is already on the wallet's own Solana key into your shielded balance: any amount from 0.01 USDC, while the shielded balance stays at most 5 USDC. It is a public step: the chain shows the wallet's own key. It is on with `--proof-tools`. `--no-shield` turns it off. Funding takes minutes: the first call starts it and returns a stage. Call again with the same `request_id` to see the stage. It never starts a second deposit. When the deposit lands, the wallet reads it from the chain and writes an encrypted backup. The wallet's own key needs the USDC and no SOL: our facilitator's relayer pays the network fee, and you pay the shield cost. |

### PAY

| Tool | What it does |
|---|---|
| `find_paid_services` | Searches public x402 listings (Coinbase x402 Bazaar, PayAI, Dexter, and others) on your machine and returns the sellers that match. Pays nothing. The first call takes about 15 s. |
| `check_price` | One unpaid request. Returns the seller's price, the scheme, and whether your caps allow it. Pays nothing. For a standard `exact` seller it adds `feeAtomic` (our fee) and `totalAtomic` (price plus fee, what leaves your balance). A seller that lists several networks is priced from its Solana offer. |
| `pay_for_service` | Pays the URL (if it asks for payment) and returns the answer. A URL that does not answer 402 is fetched once and nothing is paid. An image answer (image bytes, or JSON `image_base64`) comes back as an MCP image block, and the file is saved. A payment that landed, from a seller that gives no answer, closes as paid. If a standard `exact` seller does not take our payment, the answer is `p03_float_refund_pending`: price and fee come back to your balance by themselves within about 7 minutes. The old names `x402_pay` and `fetch_paid` still work. |
| `inference_chat` | One AI answer from Shinjuku's private AI service, paid privately from your shielded balance. There is no default model: you pick one by its name or number, and the wallet keeps your pick. The price depends on the model and on the longest answer you allow. With Tor on (the default) it runs only through Tor. |

### UNSHIELD

| Tool | What it does |
|---|---|
| `wallet_unshield` | Sends shielded USDC to a public Solana address. It is on with `--exit-proof-tools` and `--profile`. Our facilitator pays every network fee. The same `request_id` never unshields twice. An address that you named with `--unshield-to` is sent at once. Any other address is sent only after you confirm it in your MCP client: "Send X USDC from your shielded balance to <address>?". A decline, or no answer in 5 minutes, sends nothing. A client that cannot ask is refused, so a prompt injection cannot pick an address by itself. The wallet's own key is refused: it made the deposits, so an exit there would link them. |

### WALLET

| Tool | What it does |
|---|---|
| `wallet_balance` | ONE balance (`balanceAtomic`, what `pay_for_service` can spend) and UNSHIELDED (`unshieldedAtomic`, plain USDC on the wallet's own Solana key), with `ownAddress` and `status` (`"current"` when the balance is read). `breakdown` names what the one balance holds: `shieldedAtomic` (what `wallet_unshield` can send), `refundsInFlightAtomic` (a Shinjuku refund on its way back), and `setAsideAtomic` (value in pockets of an older version). A stale balance is read from the chain first. UNSHIELDED is one network read; if it fails, that line is empty and says why. |
| `wallet_receipts` | Your most recent paid receipts: `{ok, count, total, facilitatorNote, receipts}`. Each receipt has `kind` (`x402`, `inference`, or a move), the host (never the full URL), `amountAtomic`, and `transaction`. |
| `wallet_cancel` | Closes one unfinished payment (its reserved balance comes back), the pieces of a private send that did not start, or an add-funds link that no USDC reached. |

`wallet_shield` and `wallet_unshield` always appear in the tool list. When
one is off, it answers `"error": "mcp_tool_disabled"` and tells the agent
what to ask you.

What it pays:

- **`shielded-exact`**, from your shielded balance, whenever the seller
  offers it.
- **Standard Solana `exact`, through Shinjuku (float pay).** For a seller on
  any facilitator (Coinbase CDP, PayAI, or any other), `pay_for_service` pays us
  privately from your shielded balance: the seller's price plus a fee that
  each payment sets inside `feeRange` (0.0005 to 0.0015 USDC on 2026-11-23). We pay the seller at once from our
  own shared float. The chain shows Shinjuku paying the seller, never your
  wallet. `max_payment_atomic` must cover price plus fee. The largest price
  that one request can pay is `largestAtomic` in
  `GET https://pay.shinjukustaition.com/api/x402/float/config` (10 USDC on
  2026-10-22).
- A retry with the same `request_id` never pays twice.

Hidden amounts (scheme `confidential`, the V0b vault) are retired: the V0b
program was closed on chain on 2026-10-11.

Value that an older version put in pockets still counts in the one balance.
When the server has `--proof-tools`, `--exit-proof-tools`, and `--profile`,
it returns that value to the shielded balance by itself while it is idle.
`shinjuku pocket reshield` does the same by hand.

A balance from several deposits: one payment can spend only a few of them
at once. The server gathers them into one by itself (a private payment to
itself; nothing leaves the shielded balance, and our facilitator pays the
network fee). When no single deposit covers a price yet, `pay_for_service` says
so, the gathering starts within about a minute, and the answer says when
to pay again.

## Privacy modes

| | Default | `--tor` |
|---|---|---|
| On chain | A shielded payment names no payer. | The same. |
| Your IP | Payments go to `pay.shinjukustaition.com`, with no CDN in the path. Our server sees your IP. It keeps no access logs. | Hidden from everyone, us included. |
| The seller | Sees your IP. | Does not see your IP. |
| Speed | Faster. | About 1-2 s slower per request. |
| Needs | Nothing extra. | Nothing extra on Windows and on Linux x64: the wallet runs its own Tor. On Linux on another processor (arm64), your own Tor with `HTTPTunnelPort 127.0.0.1:9080 IsolateDestAddr` in its `torrc`. |
| When a path is slow | - | The wallet races our onion addresses and keeps the first that answers. A facilitator onion that gives no answer in 15 s brings in two spare onions. A history request with no answer moves to the next history onion, and a history source that is silent for 60 s ends with a plain error instead of a long wait. A stalled Tor circuit is replaced. A facilitator request never falls back to our clearnet address. |

## Setup

Setup runs on Windows and on Linux. macOS is not supported yet. The install line needs no Node.js.
The `npx` lines need Node.js 22.21 or later, or 24 or later. Use 24.22.1 or later (or 22.23.4 or
later): older versions have known security faults, and setup says so.

With your own Node.js on a minimal Linux server (for example Ubuntu Server), Node.js 25 and later need the library libatomic1 first:
`sudo apt install libatomic1` (Ubuntu, Debian) or `sudo dnf install libatomic` (Fedora).

The stable version is 0.3.383 (wallet release `63ab76a0`, pinned 2026-12-29).
The install line gives it, and the `npx` lines here name it. It uses npm tag `latest`.
[Status](#status) and the [changelog](CHANGELOG.md) list its changes.

A later stable version gets its own row in the
[Releases table](#releases): run its setup once and
put its version in your host's config. Your wallet, its address, and its balance stay the same.

### 1. Run the setup in a terminal

Windows PowerShell:

```powershell
irm https://shinjukustaition.com/install.ps1 | iex
```

Windows Command Prompt:

```bat
curl -fsL -m 10 --retry 3 --retry-all-errors https://shinjukustaition.com/install.cmd -o "%TEMP%\install.cmd" && ("%TEMP%\install.cmd" & del "%TEMP%\install.cmd") || echo The download did not come. Check your internet connection and run the line again, or use the PowerShell line from the same page.
```

Linux:

```sh
curl -fsSL https://shinjukustaition.com/install.sh | sh
```

It asks, in this order: make a new wallet or restore one; use Tor; which AI apps
on this computer to add Shinjuku to (only when it finds some); where to save your
backup; and how much USDC to add (Enter skips). When the `shinjuku` command is not
installed yet, setup installs it (the install line has already done this). At the
backup question, type a number from the list or a folder (or s to skip for now). At
the other questions, Enter keeps the default. A first setup does not ask for your own wallet address: you confirm
each send out when you make it. `--yes` asks nothing. `--add-to claude-code` (or
`claude-desktop`, `cursor`) also adds the server to that host's config; if
Claude Code already has a wallet entry for another wallet folder, setup asks
before it replaces it. In our 0.3.131 runs (2026-10-30), setup took about 17 s
on a fast line and about 80 s over Tor, with the setup-file download of about 191 MB then; since 0.3.208 the download is about 205 MB on Linux and 225 MB on Windows. At the end it prints a summary, for example:

```
Shinjuku Shield is set up.
  limits       no limit per payment, no limit in any 24 hours; Tor on
  settings     <home>/config.json
  passphrase   <home>/passphrase.txt
               (the wallet made this file: it locks your wallet file, and you never type it)
  wallet       created
  recovery     <home>/recovery-<time>.txt
```

Setup writes to `~/.shinjuku-shield` (or `SHIELDED_WALLET_HOME`; a wallet from an older version stays in its folder):

- The wallet, and a recovery file with the seed and the key. Copy the
  recovery file to two offline places, then delete it from this machine.
- `passphrase.txt`: a new random passphrase, readable by you alone. It is
  never printed, and no tool takes or returns it. Keep it: the wallet file
  opens only with it.
- The proof tools for your platform. Setup checks every file against the set that this wallet release pins, or against a set that the signed release channel lists for the pool after a program upgrade.
- `config.json`: the caps, the paths, and Tor. With it, `mcp` needs no
  flags. A flag on the command line still wins.

Spending limits are optional and off by default: with none, only the balance
bounds a payment. To set them, give `--max-payment`, `--max-session`, or
`--max-cumulative`, in USDC (`0.05` = 5 cents). A setup rerun lifts the
old default caps (0.05 / 1 / 20 USDC) of earlier versions. `--prefer-tor`
records Tor (see Privacy modes).

You can run `setup` again at any time. It never changes an existing wallet,
and it checks every proof-tool file again.

### 2. Add the server to your agent host

If you gave `--add-to`, this step is done. For Claude Code, the simplest way is
`shinjuku setup --add-to claude-code` (it runs the line below for you). Setup also
prints these lines. Add the wallet once: one entry named `shinjuku`.

Claude Code:

```sh
claude mcp add --scope user shinjuku -- npx -y --prefer-offline --no-audit --no-fund shinjuku-shield@0.3.383 mcp
```

`--no-audit --no-fund` stop npx from asking npm's audit and funding
services when it starts a new version. Once, that request held the start for
5 minutes. `--prefer-offline` runs the copy of the wallet that npm saved. If npm has not saved it yet, that start asks
npm once, directly, so npm sees your IP address that one time; later starts ask npm nothing.

On native Windows, the line that setup prints puts `cmd /c` before `npx`.
With a wallet folder that is not the default, it adds
`-e SHIELDED_WALLET_HOME=<home>` (or an `"env"` block in JSON).

Claude Desktop (`claude_desktop_config.json`), Cursor (`~/.cursor/mcp.json`),
and other JSON-config hosts:

```json
{
  "mcpServers": {
    "shinjuku": {
      "command": "npx",
      "args": ["-y", "--prefer-offline", "--no-audit", "--no-fund", "shinjuku-shield@0.3.383", "mcp"]
    }
  }
}
```

### Or: start the server first and accept the setup

You can also add the server first, with no wallet on the machine. Then the
server starts in setup mode. Ask your agent "what is my balance". Your MCP
client asks you to confirm: create a Shinjuku Shielded wallet on this
machine. Accept, and the setup runs (with the proof-tool download of about 205 MB on Linux, 225 MB on Windows). Then the same server switches to the wallet tools. You do not
restart it. A client that cannot ask is told to run the setup in a
terminal.

In a terminal, `shinjuku mcp` asks "Set up Shinjuku Shield now? (y/n)".

### 3. Add funds

The wallet starts empty. Ask your agent "Add 0.50 USDC to my shielded
balance". It calls `wallet_add_funds` and gives a one-time address. Send
that USDC on Solana from any wallet or exchange. Amounts from 0.01 USDC
work, and you need no SOL. The USDC becomes private by itself while the MCP
server runs: our relayer pays every fee.

From an exchange, in a terminal, whole USDC only:

```sh
shinjuku add-funds --route exchange --amount 2
```

It prints a one-time address. Withdraw exactly that amount of USDC (Solana
SPL) from the exchange to it, and it shields the USDC by itself. `--amount`
is a whole number of USDC (`2` = 2 USDC).

USDC that is already on the wallet's own address (`ownAddress` in
`wallet_balance`) goes in with `wallet_shield`. The steps are in
[First 10 minutes](examples/README.md#first-10-minutes).

### Verify a release

The wallet is one file, `shinjuku-wallet.mjs`. The same file, with the same
SHA-256, is in three places: the npm package `shinjuku-shield`, our website,
and the [Releases table](#releases) of this repository. The steps below check
the stable version 0.3.383 (wallet release `63ab76a0`). Its SHA-256 in the
Releases table is
`63ab76a0eefb9afde6005a32aed9ff4e380c670d52b859ad82e616335963d20e`.

1. Install the npm package into a new, empty folder. Type each line alone (on Windows, in Command Prompt: Windows PowerShell's default setting refuses npm's script files):

   ```sh
   mkdir shinjuku-check
   cd shinjuku-check
   npm init -y
   npm install --ignore-scripts shinjuku-shield@0.3.383
   ```

2. The npm copy. Hash the wallet file inside the installed package. The hash
   must equal the SHA-256 above.

   Linux: `sha256sum node_modules/shinjuku-shield/shinjuku-wallet.mjs`

   macOS: `shasum -a 256 node_modules/shinjuku-shield/shinjuku-wallet.mjs`

   Windows (PowerShell):

   ```powershell
   (Get-FileHash .\node_modules\shinjuku-shield\shinjuku-wallet.mjs -Algorithm SHA256).Hash
   ```

   PowerShell prints the hash in capital letters; the letters are the same.

3. The npm signatures. In the same folder:

   ```sh
   npm audit signatures
   ```

   It checks the registry signatures and the provenance attestations of the
   installed package. It must print "1 package has a verified registry
   signature" and "1 package has a verified attestation". It does not print
   who built the package.

4. Who built it. The provenance attestation is a statement, signed through
   Sigstore during the build, of where the package was built. To read it, open
   https://www.npmjs.com/package/shinjuku-shield/v/0.3.383, select the green
   check mark next to the version, then "View more details". "Source Commit"
   must be a commit of `ShinjukuStaition/shinjuku-shield`, and "Build File"
   must be `.github/workflows/publish.yml`.

5. The website copy. Download the file and check it. Go on only when the
   check prints `OK`:

   ```sh
   curl -fsSLO https://shinjukustaition.com/wallet/63ab76a0/shinjuku-wallet.mjs
   echo "63ab76a0eefb9afde6005a32aed9ff4e380c670d52b859ad82e616335963d20e  shinjuku-wallet.mjs" | sha256sum -c -
   ```

   On macOS, end the second line with `shasum -a 256 -c -` in place of
   `sha256sum -c -`.

   On Windows (PowerShell), type `curl.exe` in place of `curl`, then:

   ```powershell
   if ((Get-FileHash .\shinjuku-wallet.mjs -Algorithm SHA256).Hash -eq "63ab76a0eefb9afde6005a32aed9ff4e380c670d52b859ad82e616335963d20e") { "OK" } else { "MISMATCH" }
   ```

   The file and its hash are also in section 7b of
   https://shinjukustaition.com/skill.md. To run the file itself, replace
   `shinjuku` with `node /abs/path/shinjuku-wallet.mjs` in the commands.

What these steps show: the npm copy, the website copy and the Releases table
have the same hash; npm's signatures on the package are valid; and the
provenance names the repository and workflow that built the package. They do
not show the wallet's source code, which is not public. As npm says,
provenance does not guarantee that a package has no malicious code.

### Advanced: flags instead of config.json

`mcp` reads `config.json` only when you give no `--pool` and no `--wallet`.
To give the flags yourself (for example, for a wallet that you made with
`init` before 0.2.0):

```sh
claude mcp add --scope user shinjuku -- npx -y --prefer-offline --no-audit --no-fund shinjuku-shield@0.3.383 mcp \
  --max-payment 0.05 --max-session 0.2 --tor \
  --pool <pool> \
  --program 8PYPw3FSFTMbvSneXdcoH6jNoN4VD23nHwPY2A2riUy1 \
  --memo-service https://pay.shinjukustaition.com \
  --proof-tools /abs/path/shinjuku-proof-tools/proof-tools.json \
  --exit-proof-tools /abs/path/shinjuku-proof-tools/exit-proof-tools.json \
  --profile /abs/path/shinjuku-proof-tools/public-profile.json \
  --passphrase-file /abs/path/passphrase.txt
```

With `--pool`, `--program` and `--memo-service` are required. Setup writes the pool, the program, and the
facilitator into `config.json`: `<pool>` is the pool in your `config.json`.
`shinjuku help mcp` prints every flag.

Use absolute paths: a host starts the server from its own folder. On Windows,
write `C:/Users/you/...`. `--proof-tools` turns `wallet_shield` on.
`--exit-proof-tools` and `--profile` turn `wallet_unshield` on.

For an older wallet, you can also run `setup` once with
`SHIELDED_WALLET_HOME` set to your wallet folder and `--passphrase-file`
set to your passphrase file. It keeps your wallet and writes `config.json`
beside it.

A send to a new address needs a host that supports MCP elicitation (it shows
you the confirmation). With a host that does not, name each address with
`--unshield-to`.

## Use your private AI from your own code

Your wallet can run a private AI address on your computer. A program that
asks OpenAI's chat API text questions can use it, with tool calls too. It
does not take images or a reference to an earlier answer (send the whole
conversation each time), and it gives one answer per request. Each answer is
paid from your private balance.
With Tor on (the default), the address runs through Tor, so no server sees your
IP address. With Tor off, Shinjuku's server sees it and keeps no log of it.

Below: one short question each, with curl, TypeScript, Python and LangChain.

### 1. Pick a model and start the address

Show the models, then pick one by its number or name (beta; nothing is paid):

```
shinjuku model
shinjuku model 2
```

Start the address:

```
shinjuku infer start
```

It prints the address, an API key and the model. You need the first two:

```
base_url http://127.0.0.1:11402/v1
api key  <your key: 48 letters and numbers>
model    shinjuku (it uses the AI model you picked: ...)
```

The address keeps running in the background. It stops when your computer
restarts: then run the line again (the key stays the same). To stop it:
`shinjuku infer stop`.

### 2. Put your key where your program can find it

In the same window (Windows, Command Prompt):

```
set OPENAI_API_KEY=<your key from step 1>
```

On a Mac or Linux: `export OPENAI_API_KEY=<your key from step 1>`. This lasts
until you close the window. Keep the key to yourself: a program on your
computer that has it can spend from your balance.

### 3a. curl (no install needed on Windows 10 or 11)

In Command Prompt (one line; copy it as it is):

```
curl http://127.0.0.1:11402/v1/chat/completions -H "Authorization: Bearer %OPENAI_API_KEY%" -H "Content-Type: application/json" -d "{\"model\":\"shinjuku\",\"max_tokens\":4096,\"messages\":[{\"role\":\"user\",\"content\":\"What is the capital of Japan?\"}]}"
```

The answer is the text after `"content":`. The reply's `"paid_atomic"` is what
you paid, in millionths of a USDC (3118 = 0.003118 USDC).

### 3b. TypeScript or JavaScript (needs Node.js)

Node.js is already on your computer if the wallet runs. In a new folder (on Windows, in Command Prompt: Windows PowerShell's default setting refuses npm's and npx's script files):

```
npm install openai tsx
```

Save this as `ask.ts` (in Notepad: File, Save as, "Save as type: All files",
file name `ask.ts`):

```ts
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "http://127.0.0.1:11402/v1",
  apiKey: process.env.OPENAI_API_KEY,
});

async function main() {
  const answer = await client.chat.completions.create({
    model: "shinjuku",
    max_tokens: 4096,
    messages: [{ role: "user", content: "What is the capital of Japan?" }],
  });
  console.log(answer.choices[0].message.content);
}

main();
```

Run it: `npx tsx ask.ts`

### 3c. Python (needs Python 3)

If `python --version` says "Python was not found" or opens the Microsoft
Store, install Python from https://www.python.org/downloads/ and tick
"Add python.exe to PATH" in the installer. Then close the window and open a
new one (the old window does not see the new Python), go back to your folder
and set your key again (step 2).

```
pip install openai
```

pip can print yellow "not on PATH" warnings and a note about a newer pip.
They do no harm. Save this as `ask.py`:

```python
import os
from openai import OpenAI

client = OpenAI(
    base_url="http://127.0.0.1:11402/v1",
    api_key=os.environ["OPENAI_API_KEY"],
)

answer = client.chat.completions.create(
    model="shinjuku",
    max_tokens=4096,
    messages=[{"role": "user", "content": "What is the capital of Japan?"}],
)
print(answer.choices[0].message.content)
```

Run it: `python ask.py`

### 3d. LangChain (Python)

Do 3c first, then:

```
pip install langchain-openai
```

Save this as `ask_langchain.py`:

```python
import os
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    base_url="http://127.0.0.1:11402/v1",
    api_key=os.environ["OPENAI_API_KEY"],
    model="shinjuku",
    max_tokens=4096,
)
print(llm.invoke("What is the capital of Japan?").content)
```

Run it: `python ask_langchain.py`

### What it costs

The price is quoted before an answer runs, for the longest reply you allow
(`max_tokens`). You never pay more than the quoted price. The part you do not
use may not be paid back.

The models think before they answer, so use a `max_tokens` of at least 256. A
smaller value can be refused before anything is paid. A request with no
`max_tokens` gets the model's own default. `shinjuku infer models` (beta) shows
the price of a short question with each model, and pays nothing.
## Examples

[examples/](examples/) has complete configs and a walkthrough:

- [Claude Code](examples/claude-code.md): the setup command, the
  `claude mcp add` command, Tor, each flag explained, and how to check it
  works.
- [Claude Desktop](examples/claude-desktop.json) and
  [Cursor](examples/cursor.json): complete JSON configs.
- [Hermes Agent](examples/hermes.md): private AI in the Hermes desktop app on Windows (the Shinjuku plugin from [github.com/ShinjukuStaition/hermes-shinjuku](https://github.com/ShinjukuStaition/hermes-shinjuku) with Install from Git), or the `config.yaml` entry.
- [Vercel AI SDK](examples/vercel-ai-sdk.md): the server's tools in
  `generateText` through `@ai-sdk/mcp`, with no other package.
- [Solana Agent Kit](https://github.com/ShinjukuStaition/shinjuku-sak-plugin):
  npm `solana-agent-kit-plugin-shinjuku`, the wallet as Solana Agent Kit v2
  actions.
- [First 10 minutes](examples/README.md#first-10-minutes): set it up, add
  the server, add funds, pay, send, and check the balance.
- [Plain requests](examples/prompts.md): 13 requests, the tool each one
  calls, and the shape of the answer.

## Caps and flags

After setup, `config.json` holds the caps and the paths. You can add any of
these flags to the `mcp` command. A flag wins over `config.json`.

| Flag | |
|---|---|
| `--max-payment <usdc>` | Optional. The most one payment may cost, in USDC (`0.05` = 5 cents). Setup records it. Default: no limit. |
| `--max-session <usdc>` | Optional. The most this wallet may pay in any 24 hours, from every MCP process together. When you set both, it must be at least `--max-payment`. Setup records it. Default: no limit. |
| `--max-per-host-day <usdc>` | Optional. The most one seller host may receive in 24 hours, in USDC. |
| `--allow-host <host>` | Optional, repeatable. Pay only these seller hosts. |
| `--no-shield` | Optional. Turns `wallet_shield` off. It is on with `--proof-tools`. |
| `--max-shield <usdc>` | Optional. The most one shield call may move, and the most this wallet may shield in any 24 hours, in USDC. Without it, no cap beyond the balance. |
| `--allow-shield` | Accepted for older configs. `wallet_shield` is on without it. |
| `--exit-proof-tools <file>`, `--profile <file>` | Optional. Turn `wallet_unshield` on (with `--proof-tools`). |
| `--unshield-to <address>` | Optional, repeatable. These addresses receive with no confirmation. Any other address needs your confirmation in the MCP client. The wallet's own key is refused: the server does not start when you name it here. |
| `--ready-pockets <0-5>` | Accepted for older configs and ignored. Standard `exact` sellers are paid through Shinjuku, and the wallet fills no pocket. |
| `--no-auto-pockets` | Accepted for older configs. It also stops the idle return of old pockets to the shielded balance. |
| `--max-unshield <usdc>` | Optional. The most one unshield call may move, and the most this wallet may unshield in any 24 hours, in USDC. Without it, a send you confirm can move the whole shielded balance. |
| `--no-tor` | Optional. This run does not use the Tor that setup recorded. |
| `--tor` | Optional. Every request goes through Tor; our facilitator is reached over its onion service. On Windows and on Linux x64 the wallet runs its own Tor; on Linux on another processor (arm64) it needs your own Tor with `HTTPTunnelPort 127.0.0.1:9080` in its `torrc`. See Privacy modes. |
| `--rpc-file <file>` | Optional. Your own Solana RPC URL. Without it, reads go to our relay, which sees which addresses the wallet reads. |

The passphrase comes from `--passphrase-file` or `SHIELDED_WALLET_PASSPHRASE`
at start, never from a tool call. A refusal is a normal answer
(`{"ok": false, "error", "detail", "next"}`); the agent does what `next`
says. A cap refusal tells the agent to ask you: only you set the caps.

An unshield is your own money, so it does not count against the payment
budget of the wallet file (`init --max-payment`, `--max-cumulative`).
Payments to sellers still count. To show, change, or remove those
wallet-file caps, run `shinjuku limits` (`none` removes a cap). A
refusal by one of them tells the agent to ask you for this.

Upkeep is automatic. After a deposit lands, and before a payment or unshield
when the local balance is stale, the server reads the chain itself. By
default it reads the pool history through our facilitator's https history
proxy: a new wallet is ready in about 60 s. After
each shield and unshield, the wallet writes an encrypted backup to
`<SHIELDED_WALLET_HOME>/auto-backups/<pool>/`. It keeps the newest 5
complete, verified backups. They are on the same disk as the wallet: copy
one to another place.

<a name="what-others-can-see"></a>
<a name="what-the-privacy-covers-and-what-it-does-not"></a>

## Privacy details

**On the public record (the blockchain)**

- A payment from your private balance names no payer. When a seller takes `shielded-exact`, the record shows the time of the payment, not the amount.
- For a standard x402 seller that takes USDC, you pay us privately and we pay the seller. The record shows our wallet, the seller, the amount and the time. It comes within seconds of your private payment, so the time can pair the two.
- Money you add is public until it is private: the record shows the amount and the time at your one-time address. Use each address for one payer.
- Money you send out is public: the record shows the amount, the time and the address that gets it.
- `wallet_shield` moves USDC from the wallet's own public address into your private balance. That step is public: the address, the amount and the time.
- The seller's own payment service sees the same as the public record: our wallet, the seller, the amount and the time.
- More users make a match harder. Our pools are new and have few users, so an uncommon amount or a close time can pair two steps.

**What our server sees**

- Your payments, the money you add and the money you send out, with their times, and the internet address of each request. We keep no log of that address, and with Tor on we do not see it. On Linux arm64, the wallet uses a Tor that you install yourself.
- For a payment to an outside seller: the seller's address and the price, not your wallet. Our server deletes the seller's address when the payment is final. It keeps, encrypted and with no end date, a digest of your payment, the price, which of our wallets paid the seller, and the times. With the public record, this shows which seller was paid. Our server needs it for refunds and to recover after a fault.
- The link you pay: current wallets do not send it to us. A wallet of npm 0.3.131 or older still does. When you pay a private Shinjuku seller, our server settles that payment, sees the link and keeps it.
- For each time you add or send money: the amount, the time and the Solana transaction, encrypted, with no end date. Our server deletes your one-time address within about a day, and the address you sent to about 10 minutes after the send lands. The public record shows both.

**What the AI service sees**

- Shinjuku, Lyber and the company that runs the model read each question to answer it. It is not end-to-end encryption. Lyber gets the question from our server, without your wallet and without your internet address. What you write in a question can still identify you.
- Zero data retention is Lyber's policy for the models marked with it, with the exceptions that Lyber lists, such as a cache or a legal order.
- An abliterated model refuses much less. It can still refuse some questions.

**What others see**

- The seller sees your request, the price and the time. It sees your internet address unless you use Tor.
- Your AI app sees all that your agent handles: links, prices, paid answers and addresses. Its AI company sees what the app sends it. A model on your own computer removes the AI company, not the app.
- An AI app that supports it shows you a question before a send. The wallet trusts that app to show it. For a strict setup, name your addresses with `--unshield-to` and use an app without that question: then every other address is refused.
- The service that reads Solana for your wallet sees which accounts it reads. By default that is our server; with your own provider, it is that provider, and a provider link with your key in it names you.

**Keys and checks**

- The keys of our main payment pool came from a setup by one person, offline. No outside audit of the proofs has run.

## Which endpoints you can pay

- **A seller whose 402 offers `shielded-exact`.** The wallet pays it from
  your shielded balance, and our facilitator settles the payment.
- **Any other Solana x402 `exact` endpoint that takes USDC, whichever
  facilitator settles it (float pay).** `pay` (or the MCP `pay_for_service`) pays
  us privately from your shielded balance: the seller's price plus a fee of
  0.0005 to 0.0015 USDC, set for each payment. We then pay the seller at once from our own shared
  float. You fill nothing and set nothing aside. If the seller does not take
  the payment, we refund price and fee to your shielded balance by ourselves.
  This path, and every other payment, needs wallet release `08a4b56f` (npm
  `shinjuku-shielded@0.3.8`) or later: the pool program was upgraded on
  2026-10-11, and earlier releases refuse to pay.

The largest price that float pay can pay for one request is the size of our
largest float pocket. Read it, and the fee, before you pay:

```sh
curl -fsS https://pay.shinjukustaition.com/api/x402/float/config
```

`feeRange` is the range of the fee (each payment draws its own fee in it) and
`largestAtomic` is the largest price, in atomic USDC (1000000 = 1 USDC). On
2026-11-23 they were `500` to `1500` (0.0005 to 0.0015 USDC) and `10000000`
(10 USDC). A higher price is refused before anything is paid
(`p03_float_price_above_capacity`).

The 3D market game [Shinjuku Undermarket](https://shinjukustaition.com) is
our first customer and our live demo.

## Status

- Stable version (pinned 2026-12-29): wallet release `63ab76a0`, npm
  `shinjuku-shield@0.3.383`.
  Install that exact version. The wallet runs Tor for you,
  Windows needs no WSL, the `shinjuku` screen runs every job, setup offers a backup
  before the first deposit, and a wallet from an older version updates with no
  new setup. The [changelog](CHANGELOG.md) lists the rest.
  How to start: the [0.3.383 release notes](#release-03383).
  Hash: the `63ab76a0` row of [Releases](#releases).
- The stable version before it: wallet release `4cd6d3c9` (npm 0.3.382,
  pinned 2026-12-26): the [0.3.382 release notes](#release-03382).
- An older stable version: wallet release `6b875d78` (npm 0.3.380,
  pinned 2026-12-24): the [0.3.380 release notes](#release-03380).
- An older stable version: wallet release `abbcdf73` (npm 0.3.379,
  pinned 2026-12-24): the [0.3.379 release notes](#release-03379).
- An older stable version: wallet release `a01beef8` (npm 0.3.378,
  pinned 2026-12-22): the [0.3.378 release notes](#release-03378).
- An older stable version: wallet release `af2b4602` (npm 0.3.374,
  pinned 2026-12-22): the [0.3.374 release notes](#release-03374).
- An older stable version: wallet release `617a6308` (npm 0.3.370,
  pinned 2026-12-18): the [0.3.370 release notes](#release-03370).
- An older stable version: wallet release `bc510a57` (npm 0.3.368,
  pinned 2026-12-18): the [0.3.368 release notes](#release-03368).
- An older stable version: wallet release `3e996fbe` (npm 0.3.366,
  pinned 2026-12-16): the [0.3.366 release notes](#release-03366).
- An older stable version: wallet release `b498351e` (npm 0.3.362,
  pinned 2026-12-16): the [0.3.362 release notes](#release-03362).
- An older stable version: wallet release `f94e4f7c` (npm 0.3.360,
  pinned 2026-12-16): the [0.3.360 release notes](#release-03360).
- An older stable version: wallet release `7a2ec16e` (npm 0.3.357,
  pinned 2026-12-14): the [0.3.357 release notes](#release-03357).
- An older stable version: wallet release `c9fef54e` (npm 0.3.335,
  pinned 2026-12-04): the [0.3.335 release notes](#release-03335).
- An older stable version: wallet release `678b3514` (npm 0.3.324,
  pinned 2026-12-02): the [0.3.324 release notes](#release-03324).
- An older stable version: wallet release `ab8896af` (npm 0.3.322,
  pinned 2026-12-01): the [0.3.322 release notes](#release-03322).
- An older stable version: wallet release `8d5479bf` (npm 0.3.281,
  pinned 2026-11-26): the [0.3.281 release notes](#release-03281).
- An older stable version: wallet release `c1161b8c` (npm 0.3.270,
  pinned 2026-11-24): the [0.3.270 release notes](#release-03270).
- An older stable version: wallet release `5ad25174` (npm 0.3.269,
  pinned 2026-11-24): the [0.3.269 release notes](#release-03269).
- An older stable version: wallet release `ef26aca4` (npm 0.3.266,
  pinned 2026-11-23): the [0.3.266 release notes](#release-03266).
- An older stable version: wallet release `2b7c138c` (npm 0.3.210,
  pinned 2026-11-11): the [0.3.210 release notes](#release-03210).
- The stable version before that: wallet release `3c8b302d` (npm 0.3.131,
  pinned 2026-10-30). Its feature list: the
  [0.3.131 release notes](#release-03131).
- An older stable version: wallet release `b650bf06` (npm 0.3.86).
- What 0.3.131 changes: a send that stopped at
  any point finishes with the same plain command, a send to your own wallet
  needs no address, and a new limit applies without a restart.
  It shows the QR code of a
  deposit address in the chat (a picture in an app, text in a terminal), never
  as a file. It fixes known issues 1 to 7 of
  0.3.86, shows a QR code for a deposit, takes any amount from 0.01 USDC in a
  terminal, keeps every tool text short enough for agent apps to read in full,
  asks "Use Tor?" when an agent app sets up the wallet, waits for your answer
  in the setup box, names your recovery file when setup ends, says when you
  confirmed a send, and asks for each value in a terminal instead of a flag.
  It adds slash commands in Claude Code (type / and pick a command, then add
  its value, or press Enter and the agent asks), one default AI model
  (`qwen3-8-flash`, 4096 tokens for an answer) for the chat and the private AI address, and the
  time when a refund lands after a seller refuses at once. It says when a
  seller works too long before it charges (about 30 s) for any wallet to pay it.
  A private send keeps the money that its next payments need, so its last
  payment no longer waits until you cancel it. The balance then says when
  one payment can use the change of your last payment, and a request id
  that an earlier payment used gets one new request id named. A new
  deposit or send leaves its request id out, so an old send never answers
  for a new one. A new payment or AI question leaves it out too. Answers
  show you no request id, and the balance names a private send by its
  amount and address. A payment can go while a private send in parts
  runs from the same money, and it waits for one step of a part, not
  the whole part. A refund notice names its payment and stays until an
  answer shows it. A send that the agent app cut finishes at the next
  start without holding up the first payment, and a part that finishes
  before the chain marks it final waits and tries again. A new private
  send leaves in one transfer, and a terminal send of money you received
  goes straight to the address. The wallet reads the chain before it says
  your balance is 0, and a terminal command with no money says how to add
  money before it asks anything. The words of an answer name no tool
  and no field. The history reads go in fewer, shared requests. The
  search for paid APIs reads the seller lists through Shinjuku's copies,
  so every list works with Tor, and an answer names a list it could not
  read. An AI answer limit below 0.01 USDC, a price check on a low
  balance, a declined question and the AI model list say in plain words
  what stops a payment and what works.
- `shielded-exact` payments from the shielded balance: live on mainnet.
- Float pay to any Solana x402 `exact` endpoint that takes USDC: live on
  mainnet since 2026-10-11 (wallet release `e3348092` and later). On
  2026-10-11 it paid two stock sellers on the PayAI facilitator, 0.10 USDC in
  15 s and 1.50 USDC in 20 s, and a stock seller on our own facilitator
  (`488372b4` and later), 0.01 USDC in 16 s and 17 s: see
  [proof.md](docs/proof.md).
- Faster pool anchors: live on mainnet since the pool program upgrade of
  2026-10-11 (wallet release `08a4b56f` and later). The pool takes an anchor
  about every 30 s when it grew. In our test, 12 of 12 new deposits could pay
  within 45 s (median 18 s).
- Pool moves: live from wallet release `701809bd` (npm `shinjuku-shielded@0.3.9`). When we open a new
  pool, the old pool keeps serving until it is empty, and `move` moves your
  whole balance to the new pool privately: you pay our float in the old pool, and the float pays you
  in the new pool. Nothing goes through a public address.
- Per-user pockets: replaced by float pay. The wallet fills no new pocket
  for a payment. `pocket reshield` returns the USDC of an old pocket to your
  shielded balance.
- Hidden amounts (scheme `confidential`, the V0b vault): retired. The V0b
  program was closed on chain on 2026-10-11.
- The wallet file and its proof tools, served from our site and our onion
  service with SHA-256 hashes: live.
- Key ceremonies: a multi-party ceremony: not yet.
- Independent audit: none yet.

Listed in the official [MCP Registry](https://registry.modelcontextprotocol.io/v0/servers?search=io.github.ShinjukuStaition/shinjuku-shield)
as `io.github.ShinjukuStaition/shinjuku-shield` (the older name `io.github.ShinjukuStaition/shinjuku-mcp` is deprecated). npm: [`shinjuku-shield`](https://www.npmjs.com/package/shinjuku-shield) (the one package that holds the wallet; the older name `shinjuku-shielded` runs the same wallet at the same version, so wallets installed under it keep updating: from the release after 0.3.186 it is a small package that runs `shinjuku-shield`; 0.3.186 and earlier hold the same files),
published from this repository's workflow with npm provenance (from 0.1.1).

Live on Solana mainnet. The current wallet release is `63ab76a0` (npm
0.3.383, pinned 2026-12-29). How to start: [Release 0.3.383](#release-03383).

Every release and its changes: [CHANGELOG.md](CHANGELOG.md).

Float pay paid two stock sellers on the PayAI facilitator on
production on 2026-10-11, 0.10 USDC and 1.50 USDC, and a stock seller on our
own facilitator, 0.01 USDC twice: the transactions are in
[proof.md](docs/proof.md).

These transactions were made with real money through this MCP
server, against our production facilitator, on an earlier pool (retired
2026-10-10). The first two came from a new wallet with the default
setup and no SOL at any time (wallet release `94a357bc`). The others used
wallet release `1a336885` (2026-10-08).

| Tool | Transaction |
|---|---|
| `wallet_shield` (no SOL) | [`5np1EYjN…fH2`](https://solscan.io/tx/5np1EYjNkr5w7Tt6ng2KQ9cp7RgNkhpwAKtzkm2nyRKMgi1FsmM3TMZMx8EkyiAV4sUtoQ3mTtTbuehas1qV3fH2) |
| `x402_pay` to a public satellite-imagery seller (0.013 USDC, JPEG answer in 8 s) | [`iC6gnjFM…DHwC`](https://solscan.io/tx/iC6gnjFMBwHaqArgcRL6C5GdNbcWMom82cZqcQ2C2xup9aXJX91HXmWozQcVvAyTSTZsRptynfdbBPjjxG9DHwC) |
| `wallet_shield` (1 USDC in) | [`hWzDiR1R…izn`](https://solscan.io/tx/hWzDiR1RnC1gFXMMrCxRBCZ4R5dgMreWGX7vyQCTUTWkKaKnYvxmro6PQuE9KMYVbrq3NkNu9YaJzj7XaqrDizn) |
| `wallet_unshield` (0.5 USDC out) | self-pay [`5evVHz8X…r9uv`](https://solscan.io/tx/5evVHz8XvMdSYF76BQ1xv3TazwS9P38FEXp81gipNMMSqn61Rj7EUc1DdgpYz591wQbBZMWcpNVznixXPsfZr9uv) · exit [`4yY2YXLS…pgF2i`](https://solscan.io/tx/4yY2YXLSj1EyUWDb7X9985KmyeNGQieF8skg3uN3sv3Pds3zSb42J5owDWMUTshui6XACkP4zwGxUmXXTVapgF2i) |
| `wallet_unshield` with your confirmation (0.25 USDC, release `1a336885`) | self-pay [`3jQyPgrA…QEWw`](https://solscan.io/tx/3jQyPgrA5AtFcqzyWHDWRcfNv66sM5qfCStxsByYDqGm7W5uRWkUMHpLoFUFm2jc98Aor7CXSToAChSHD7dWQEWw) · exit [`4yA3qkHU…jCoh`](https://solscan.io/tx/4yA3qkHUto7e7iUGM9q6321avTm8aZQJ6zNMMh18SoAACnvgtvbWpVydry3mCq9iKaSZv92FfH43NJu557zjCoh) |
| `x402_pay` (pocket `exact`, before float pay) | [`kX2zbbuR…8wW`](https://solscan.io/tx/kX2zbbuRbskBQ2EnazyDBu7oZ7BtySVT7zDmtBn7ZivMm3guhLWrJGiPFFLzTEyxwTKUkeSAJjTJLSWLHYP48wW) |

No unshield transaction contains the wallet that shielded; our facilitator
paid every network fee of each unshield.

Full guide: https://shinjukustaition.com/skill.md ·
Onion: http://2kfhlfuyuwvhmibjrpxqsg4nrbcxasjgjq7kmnfzgfwzptkhhznz3dad.onion/skill.md ·
X: [@Shin_StAItion](https://x.com/Shin_StAItion)

## Check a release with verify.mjs

`verify.mjs` checks one published release with one command. It needs Node.js 22 or later and nothing else:

```
git clone https://github.com/ShinjukuStaition/shinjuku-shield
cd shinjuku-shield
node verify.mjs 0.3.383
```

- It downloads the npm package `shinjuku-shield` and checks it against its npm sha512.
- It checks the sha256 of the wallet file inside it against the package's own record.
- It checks the wallet file against its row in the Releases table below.
- It checks the wallet file against the hash our website serves.
- It reads the npm provenance and checks that it names this exact package file, this repository and `.github/workflows/publish.yml`.
- It does the same download and provenance checks for the `shinjuku` and `shinjuku-shielded` packages of that version. A small pointer package must depend only on `shinjuku-shield` at that version and hold no wallet file. An older full copy must hold the same wallet file.

Each check prints `OK` or `FAIL`. A package that npm does not have at that version prints `SKIP`, and the last line counts it. The script runs no downloaded file.
It does not check the Sigstore signature of the provenance. To check it, run `npm audit signatures` in a folder where the package is installed.

## Releases

Each release is one file, `shinjuku-wallet.mjs`, and a set of proof tools.

From npm 0.3.208 (`bf8c2b52`) on, a release pins one V2 set per platform, and
the table names its Linux x64 set; its other sets are Windows x64 `e60caaec`
(225,115,541 bytes) and Linux ARM64 `ce903e38` (203,798,977 bytes). The V1 set
`eb4cbf8a` stays pinned only as the fallback for a server that serves no V2
set. From npm 0.3.212 (`2dd06d0d`) on, after a program upgrade the wallet also
installs a V2 set that the signed release channel lists for the pool: since the
upgrade of 2026-11-12 the website serves `f8ea3738` (Linux x64, 205,459,679
bytes), `0d7e1b50` (Windows x64, 225,117,531) and `150f8bf8` (Linux ARM64,
203,800,967), and a new setup with 0.3.212 or later downloads those. Releases
0.3.208 to 0.3.211 install only their own pinned set, so their setup stops on
these; use the current release.
Our website serves the files and their SHA-256 hashes at
`https://shinjukustaition.com/wallet/<sha8>/` and
`https://shinjukustaition.com/proof-tools/<sha8>/`. This repository is a
second, separate place for those hashes: each release adds its row here.

The stable version is `63ab76a0`, on npm as `shinjuku-shield@0.3.383`
(pinned 2026-12-29). Use it for a new install.
A row marked "candidate" records a
release served beside the stable version and published on npm under the
tag `next`, not `latest`; it becomes the stable version only when we say so here. Rows
marked "no longer served" are gone from the website; the other older rows
stay for the record. Some short-lived releases served between 2026-10-05 and
2026-10-07 have no row here. What changed in each release after `08a4b56f`
is in the [changelog](CHANGELOG.md).

| Released (UTC) | Wallet release | Wallet file SHA-256 | Bytes | Proof tools | SHA-256 of the proof-tools file list | Proof-tools files |
|---|---|---|---|---|---|---|
| 2026-10-02 | `68aac3c1` (no longer served) | `68aac3c1f7bcf9e21c44637c5db4cef3ad8ed52732cd5634f0884d1417a78b1d` | 9,476,013 | [`864898cb`](https://shinjukustaition.com/proof-tools/864898cb/SHA256SUMS) | `864898cb1a7db74c54bc567307795ba154f2b8ed70e36a1336bf8c6c06c5c702` | 29 (183,830,695 bytes) |
| 2026-10-05 | `f561eccf` (no longer served) | `f561eccf5c357731d9be5bc06a02accbc52e6368dd95ce95efb85542c039acc7` | 9,548,479 | [`864898cb`](https://shinjukustaition.com/proof-tools/864898cb/SHA256SUMS) | `864898cb1a7db74c54bc567307795ba154f2b8ed70e36a1336bf8c6c06c5c702` | 29 (183,830,695 bytes) |
| 2026-10-07 | `833aeed3` (no longer served) | `833aeed35eca3ad85a9b8b949b2452945a071081765677060c509fd786976ff4` | 9,602,171 | [`c777fa3e`](https://shinjukustaition.com/proof-tools/c777fa3e/SHA256SUMS) | `c777fa3eac5f874d0b8b07a4ed352ece37825412b9dfde206222f66a31a12252` | 29 (184,817,703 bytes) |
| 2026-10-07 | `cbd97cea` (no longer served) | `cbd97cea4c71cdf0b27df3b59d687cd65e4b6d93965e36a6a8f3f5a525c12c42` | 9,798,568 | [`c777fa3e`](https://shinjukustaition.com/proof-tools/c777fa3e/SHA256SUMS) | `c777fa3eac5f874d0b8b07a4ed352ece37825412b9dfde206222f66a31a12252` | 29 (184,817,703 bytes) |
| 2026-10-07 | `c0fb991f` (no longer served) | `c0fb991f0a59133c389486af11b40f0565732331152b9b8b82a84e62999d9bc3` | 9,932,761 | [`c777fa3e`](https://shinjukustaition.com/proof-tools/c777fa3e/SHA256SUMS) | `c777fa3eac5f874d0b8b07a4ed352ece37825412b9dfde206222f66a31a12252` | 29 (184,817,703 bytes) |
| 2026-10-07 | `a66228ab` (no longer served) | `a66228aba12d70e4f2cfc0fa83122bb09073bbd5734aec74a0b16ddebad044a9` | 9,937,880 | [`82b2d870`](https://shinjukustaition.com/proof-tools/82b2d870/SHA256SUMS) | `82b2d8709f28cfdd65c9a03707af4811b8d6e77b1231b4e1de6dd2d84f209c3b` | 26 (144,319,243 bytes) |
| 2026-10-07 | `c7abfaaf` (no longer served) | `c7abfaafb1fbcdae82adeb927b4322d79582cd45af5410f5af532141e2d74004` | 9,944,079 | [`82b2d870`](https://shinjukustaition.com/proof-tools/82b2d870/SHA256SUMS) | `82b2d8709f28cfdd65c9a03707af4811b8d6e77b1231b4e1de6dd2d84f209c3b` | 26 (144,319,243 bytes) |
| 2026-10-07 | `0a638498` (no longer served) | `0a6384984b20f971739f29ba3b7d1d54ff9f0861e79f330b7018812c06ba5e08` | 9,947,337 | [`82b2d870`](https://shinjukustaition.com/proof-tools/82b2d870/SHA256SUMS) | `82b2d8709f28cfdd65c9a03707af4811b8d6e77b1231b4e1de6dd2d84f209c3b` | 26 (144,319,243 bytes) |
| 2026-10-07 | `33d54d54` (no longer served) | `33d54d540882fdbe8d2cfaf85cfee3a34084f6de6f30a0ee7416f1996fb1f176` | 9,949,930 | [`82b2d870`](https://shinjukustaition.com/proof-tools/82b2d870/SHA256SUMS) | `82b2d8709f28cfdd65c9a03707af4811b8d6e77b1231b4e1de6dd2d84f209c3b` | 26 (144,319,243 bytes) |
| 2026-10-07 | `551f8ad9` (no longer served) | `551f8ad94c8a9eb17edd1322c22381e30b363d6e9478869ca92ee753162356ce` | 9,959,998 | [`82b2d870`](https://shinjukustaition.com/proof-tools/82b2d870/SHA256SUMS) | `82b2d8709f28cfdd65c9a03707af4811b8d6e77b1231b4e1de6dd2d84f209c3b` | 26 (144,319,243 bytes) |
| 2026-10-07 | `dc92be17` (no longer served) | `dc92be17c691b053e6a63e7b60c64d08952e56b375d8fb9010e735083d200562` | 9,994,933 | [`82b2d870`](https://shinjukustaition.com/proof-tools/82b2d870/SHA256SUMS) | `82b2d8709f28cfdd65c9a03707af4811b8d6e77b1231b4e1de6dd2d84f209c3b` | 26 (144,319,243 bytes) |
| 2026-10-07 | `bf2652a3` (no longer served) | `bf2652a341042f419a2dd63157bc82f354a63d01652ebb62f265540f77d71d0d` | 9,997,344 | [`82b2d870`](https://shinjukustaition.com/proof-tools/82b2d870/SHA256SUMS) | `82b2d8709f28cfdd65c9a03707af4811b8d6e77b1231b4e1de6dd2d84f209c3b` | 26 (144,319,243 bytes) |
| 2026-10-07 | `6909057a` (no longer served) | `6909057a6992ed86c302318cee394e8aa93bb27a7b4d006a0cf6f170939fd95c` | 10,000,534 | [`82b2d870`](https://shinjukustaition.com/proof-tools/82b2d870/SHA256SUMS) | `82b2d8709f28cfdd65c9a03707af4811b8d6e77b1231b4e1de6dd2d84f209c3b` | 26 (144,319,243 bytes) |
| 2026-10-07 | `c6afbdbe` (no longer served) | `c6afbdbe7e3da1d159a3f90af4ab1524a4397ca52f8d1668e5437ad10d026aaa` | 10,041,883 | [`82b2d870`](https://shinjukustaition.com/proof-tools/82b2d870/SHA256SUMS) | `82b2d8709f28cfdd65c9a03707af4811b8d6e77b1231b4e1de6dd2d84f209c3b` | 26 (144,319,243 bytes) |
| 2026-10-07 | `3765885f` (no longer served) | `3765885f2f9fdab66250967a4f3392708177f10c3feb7efd1f0e05cbbda39a8a` | 10,083,253 | [`82b2d870`](https://shinjukustaition.com/proof-tools/82b2d870/SHA256SUMS) | `82b2d8709f28cfdd65c9a03707af4811b8d6e77b1231b4e1de6dd2d84f209c3b` | 26 (144,319,243 bytes) |
| 2026-10-07 | `97d6703d` (no longer served) | `97d6703d6e3060fc07e00453022cdd800a7a67854a3be19d056c6993aed59a6b` | 10,085,139 | [`82b2d870`](https://shinjukustaition.com/proof-tools/82b2d870/SHA256SUMS) | `82b2d8709f28cfdd65c9a03707af4811b8d6e77b1231b4e1de6dd2d84f209c3b` | 26 (144,319,243 bytes) |
| 2026-10-07 | `721b8d65` (no longer served) | `721b8d6561911e580597559df09d3dbad0cee28b234204e1b58cc60634a464b9` | 10,086,778 | [`82b2d870`](https://shinjukustaition.com/proof-tools/82b2d870/SHA256SUMS) | `82b2d8709f28cfdd65c9a03707af4811b8d6e77b1231b4e1de6dd2d84f209c3b` | 26 (144,319,243 bytes) |
| 2026-10-07 | `061adadb` (no longer served) | `061adadb83970c5954fbca5a7650c7d48644df10bdeed01795bf256a59a94c71` | 10,087,516 | [`82b2d870`](https://shinjukustaition.com/proof-tools/82b2d870/SHA256SUMS) | `82b2d8709f28cfdd65c9a03707af4811b8d6e77b1231b4e1de6dd2d84f209c3b` | 26 (144,319,243 bytes) |
| 2026-10-07 | `b4c514cd` (no longer served) | `b4c514cdd74db9644478f804eb0f44274843916196f0be140b7788906d56ab0d` | 10,087,976 | [`82b2d870`](https://shinjukustaition.com/proof-tools/82b2d870/SHA256SUMS) | `82b2d8709f28cfdd65c9a03707af4811b8d6e77b1231b4e1de6dd2d84f209c3b` | 26 (144,319,243 bytes) |
| 2026-10-07 | `768001dd` (no longer served) | `768001dd1107bfa2bdcfaaffb53b791591a8b9e2c012889ce14b615a30b49ee7` | 10,098,493 | [`82b2d870`](https://shinjukustaition.com/proof-tools/82b2d870/SHA256SUMS) | `82b2d8709f28cfdd65c9a03707af4811b8d6e77b1231b4e1de6dd2d84f209c3b` | 26 (144,319,243 bytes) |
| 2026-10-07 | `57bfd2fd` (no longer served) | `57bfd2fd31e127d7bcfdbd11f067cb34085d23f6938be0daf3a106bd7226fb40` | 10,101,617 | [`82b2d870`](https://shinjukustaition.com/proof-tools/82b2d870/SHA256SUMS) | `82b2d8709f28cfdd65c9a03707af4811b8d6e77b1231b4e1de6dd2d84f209c3b` | 26 (144,319,243 bytes) |
| 2026-10-08 | `565c4f87` (no longer served) | `565c4f8710070da6e604d0fa5a25f3147ae5dc9826bbc556e51113abce8c5276` | 10,107,045 | [`82b2d870`](https://shinjukustaition.com/proof-tools/82b2d870/SHA256SUMS) | `82b2d8709f28cfdd65c9a03707af4811b8d6e77b1231b4e1de6dd2d84f209c3b` | 26 (144,319,243 bytes) |
| 2026-10-08 | `63316238` (no longer served) | `633162382f09c72a48eb6d1fc21a0e09a9b5e4d920da5e74ab6eb018e6dcaf85` | 10,110,248 | [`82b2d870`](https://shinjukustaition.com/proof-tools/82b2d870/SHA256SUMS) | `82b2d8709f28cfdd65c9a03707af4811b8d6e77b1231b4e1de6dd2d84f209c3b` | 26 (144,319,243 bytes) |
| 2026-10-08 | `b7d6f394` (no longer served) | `b7d6f394211c9d08ad158dc5e31495f31391c4dc5a9a60dc57a3773e443ba133` | 10,149,069 | [`82b2d870`](https://shinjukustaition.com/proof-tools/82b2d870/SHA256SUMS) | `82b2d8709f28cfdd65c9a03707af4811b8d6e77b1231b4e1de6dd2d84f209c3b` | 26 (144,319,243 bytes) |
| 2026-10-08 | `c4a50798` (no longer served) | `c4a50798e53cdde49c34a51ab16143d095278e1477eedcf0a72bc6f83ac61042` | 10,154,630 | [`82b2d870`](https://shinjukustaition.com/proof-tools/82b2d870/SHA256SUMS) | `82b2d8709f28cfdd65c9a03707af4811b8d6e77b1231b4e1de6dd2d84f209c3b` | 26 (144,319,243 bytes) |
| 2026-10-08 | `2c2f9874` (no longer served) | `2c2f9874f95619ef291f89fa88158b97d2125198a12abe8ecade9d6c2e9f10fc` | 10,175,816 | [`82b2d870`](https://shinjukustaition.com/proof-tools/82b2d870/SHA256SUMS) | `82b2d8709f28cfdd65c9a03707af4811b8d6e77b1231b4e1de6dd2d84f209c3b` | 26 (144,319,243 bytes) |
| 2026-10-08 | `1a336885` (no longer served) | `1a3368854f4bdfe185a2ac398106c9b39a7148225f1a3ec6a6dcead563c7ed53` | 10,176,434 | [`82b2d870`](https://shinjukustaition.com/proof-tools/82b2d870/SHA256SUMS) | `82b2d8709f28cfdd65c9a03707af4811b8d6e77b1231b4e1de6dd2d84f209c3b` | 26 (144,319,243 bytes) |
| 2026-10-08 | `11fe6b40` (no longer served) | `11fe6b40661d3af5e7fe50a20603a1efde4d0997fc243fb16709daad94fd8d29` | 10,289,404 | [`24e819a8`](https://shinjukustaition.com/proof-tools/24e819a8/SHA256SUMS) | `24e819a86928a3da7b2f0d297237f6411129cc0cccffbc77d92461022e617da0` | 26 (144,322,131 bytes) |
| 2026-10-08 | `94a357bc` (no longer works: pool program upgraded) | `94a357bc22e57592fde37c3a98a4a79a79d031ea5f1ab90261d2f25d7ad85aec` | 10,438,545 | [`262e1e98`](https://shinjukustaition.com/proof-tools/262e1e98/SHA256SUMS) | `262e1e98f871a12dbd7f3d6a41350982a098109e7e7356e44e854b96dac73f24` | 26 (144,322,131 bytes) |
| 2026-10-08 | `a8516e49` (no longer works: pool program upgraded) | `a8516e499a99fb8c0157cbdf5321ed3e9352d4511707b5ccc39e12277771c529` | 10,438,942 | [`262e1e98`](https://shinjukustaition.com/proof-tools/262e1e98/SHA256SUMS) | `262e1e98f871a12dbd7f3d6a41350982a098109e7e7356e44e854b96dac73f24` | 26 (144,322,131 bytes) |
| 2026-10-08 | `d2a7291f` (no longer works: pool program upgraded) | `d2a7291f11d583fab55b39ab67cc820808e5c7607618d1456c70cda34eb3450f` | 10,441,804 | [`262e1e98`](https://shinjukustaition.com/proof-tools/262e1e98/SHA256SUMS) | `262e1e98f871a12dbd7f3d6a41350982a098109e7e7356e44e854b96dac73f24` | 26 (144,322,131 bytes) |
| 2026-10-09 | `36d0219d` (no longer works: stale proof-tools pin) | `36d0219d0ccb169ff0dc6d81d60a0437c10e7c26d9878fe673d86cc4043fb581` | 10,759,010 | [`a9f18f88`](https://shinjukustaition.com/proof-tools/a9f18f88/SHA256SUMS) | `a9f18f88d1999f50f1c589ec80c746fda634262c7051a5e7d76c534fe9431db8` | 26 (144,324,423 bytes) |
| 2026-10-09 | `14dd9efa` (no longer works: pool AAG16 retired) | `14dd9efa7c6bbd2906a56e732a4aff9d23c7b867b6fd9fec4f005494acc3823b` | 10,759,068 | [`9975fdf8`](https://shinjukustaition.com/proof-tools/9975fdf8/SHA256SUMS) | `9975fdf857298f5fcb82feba64400b21faca0bad846c61e9126b9a0663d430be` | 26 (144,324,423 bytes) |
| 2026-10-10 | `f2ea6840` (no longer served) | `f2ea684051a96e03ea86d998ad5b2f4033de55fce3a4f9695376e611884fdbc6` | 10,788,620 | [`ad860e62`](https://shinjukustaition.com/proof-tools/ad860e62/SHA256SUMS) | `ad860e62dd9bde09008fce798dbe0970f59ef9f7fca846e5a5238c93d7f42597` | 26 (144,319,242 bytes) |
| 2026-10-11 | `e3348092` (no longer served) | `e3348092deb29664a3496827f72bdd6dafc9f5f67f41b463da4c2bc84432cfac` | 10,846,173 | [`ad860e62`](https://shinjukustaition.com/proof-tools/ad860e62/SHA256SUMS) | `ad860e62dd9bde09008fce798dbe0970f59ef9f7fca846e5a5238c93d7f42597` | 26 (144,319,242 bytes) |
| 2026-10-11 | `9f9b4039` (no longer served) | `9f9b4039a044f74189b8a1a932c489c9653c1cdd3609d6b062363ced61ca30c6` | 10,814,984 | [`ad860e62`](https://shinjukustaition.com/proof-tools/ad860e62/SHA256SUMS) | `ad860e62dd9bde09008fce798dbe0970f59ef9f7fca846e5a5238c93d7f42597` | 26 (144,319,242 bytes) |
| 2026-10-11 | `488372b4` (no longer works: stale program pin) | `488372b4f12886748870eb5fb6d5f25eb42a43b6ddc6f74c20cac033fe5f6927` | 10,818,483 | [`ad860e62`](https://shinjukustaition.com/proof-tools/ad860e62/SHA256SUMS) | `ad860e62dd9bde09008fce798dbe0970f59ef9f7fca846e5a5238c93d7f42597` | 26 (144,319,242 bytes) |
| 2026-10-11 | `19542942` (no longer served) | `195429425616ad43e2e4bbb61e31da7b25bd74b30301b28ae4f4aa18a08250b1` | 10,818,483 | [`47678912`](https://shinjukustaition.com/proof-tools/47678912/SHA256SUMS) | `47678912949d7da8b705c399edf03d2367465f6eb581b00a059356373baed28e` | 26 (144,322,174 bytes) |
| 2026-10-11 | `394d020a` (no longer served) | `394d020a4183ea7ff50282001e5f37cd5d5602822ef468df72569a0c3292061e` | 10,819,973 | [`47678912`](https://shinjukustaition.com/proof-tools/47678912/SHA256SUMS) | `47678912949d7da8b705c399edf03d2367465f6eb581b00a059356373baed28e` | 26 (144,322,174 bytes) |
| 2026-10-11 | [`08a4b56f`](https://shinjukustaition.com/wallet/08a4b56f/shinjuku-wallet.mjs) | `08a4b56f6452268ffdd513e67326de8782b53dcec16ba88adaddf16793581206` | 10,822,047 | [`47678912`](https://shinjukustaition.com/proof-tools/47678912/SHA256SUMS) | `47678912949d7da8b705c399edf03d2367465f6eb581b00a059356373baed28e` | 26 (144,322,174 bytes) |
| 2026-10-12 | [`701809bd`](https://shinjukustaition.com/wallet/701809bd/shinjuku-wallet.mjs) | `701809bdf80ea16a9d16105f067998029d2a0f03d69b885720a08d806eae30d4` | 10,943,907 | [`47678912`](https://shinjukustaition.com/proof-tools/47678912/SHA256SUMS) | `47678912949d7da8b705c399edf03d2367465f6eb581b00a059356373baed28e` | 26 (144,322,174 bytes) |
| 2026-10-12 | [`28f33853`](https://shinjukustaition.com/wallet/28f33853/shinjuku-wallet.mjs) | `28f33853062c9982283f59bef13a6bb33b6ce474ea62c0d30ae6e0d473e66da2` | 10,945,718 | [`5bed238f`](https://shinjukustaition.com/proof-tools/5bed238f/SHA256SUMS) | `5bed238f3696208ca3a8e66d206e5fffc85f1823e959abe1901c2d57c17bcdf3` | 26 (144,319,242 bytes) |
| 2026-10-12 | [`a9b9ea19`](https://shinjukustaition.com/wallet/a9b9ea19/shinjuku-wallet.mjs) | `a9b9ea19ca82a7e4fe991f01050aae148bea45db0bb46be31c22df310e081969` | 10,949,292 | [`5bed238f`](https://shinjukustaition.com/proof-tools/5bed238f/SHA256SUMS) | `5bed238f3696208ca3a8e66d206e5fffc85f1823e959abe1901c2d57c17bcdf3` | 26 (144,319,242 bytes) |
| 2026-10-13 | [`d769dad3`](https://shinjukustaition.com/wallet/d769dad3/shinjuku-wallet.mjs) | `d769dad321e1a1f88e0557c65b56336b2d6356fbd0167bc0f4acbed55793b27a` | 11,120,051 | [`5fa83692`](https://shinjukustaition.com/proof-tools/5fa83692/SHA256SUMS) | `5fa8369234088b532977254d91109e7eced3aef0228b9ed55c7c8a02e0a9a908` | 26 (144,322,314 bytes) |
| 2026-10-13 | [`d2ba7e62`](https://shinjukustaition.com/wallet/d2ba7e62/shinjuku-wallet.mjs) | `d2ba7e62eff143df57466d5f0ba534856e29c88007eafc22c3dfaeb89535eadb` | 11,120,794 | [`5fa83692`](https://shinjukustaition.com/proof-tools/5fa83692/SHA256SUMS) | `5fa8369234088b532977254d91109e7eced3aef0228b9ed55c7c8a02e0a9a908` | 26 (144,322,314 bytes) |
| 2026-10-13 | [`db079e37`](https://shinjukustaition.com/wallet/db079e37/shinjuku-wallet.mjs) | `db079e3700b17388873252fb91358d1918801ff69d1ee26f4e3e9f21bccbab34` | 11,121,670 | [`5fa83692`](https://shinjukustaition.com/proof-tools/5fa83692/SHA256SUMS) | `5fa8369234088b532977254d91109e7eced3aef0228b9ed55c7c8a02e0a9a908` | 26 (144,322,314 bytes) |
| 2026-10-13 | [`6a87b0a1`](https://shinjukustaition.com/wallet/6a87b0a1/shinjuku-wallet.mjs) | `6a87b0a15ec5979313adc3e9b7f19e239c2f14af1c46565e958054dbc60e8af7` | 11,122,024 | [`5fa83692`](https://shinjukustaition.com/proof-tools/5fa83692/SHA256SUMS) | `5fa8369234088b532977254d91109e7eced3aef0228b9ed55c7c8a02e0a9a908` | 26 (144,322,314 bytes) |
| 2026-10-13 | [`b32bffc7`](https://shinjukustaition.com/wallet/b32bffc7/shinjuku-wallet.mjs) | `b32bffc727e1e7e33fb134a3918638006259033511e1a2aaf455d037da1f70b3` | 11,124,201 | [`5fa83692`](https://shinjukustaition.com/proof-tools/5fa83692/SHA256SUMS) | `5fa8369234088b532977254d91109e7eced3aef0228b9ed55c7c8a02e0a9a908` | 26 (144,322,314 bytes) |
| 2026-10-13 | [`2ec5cd82`](https://shinjukustaition.com/wallet/2ec5cd82/shinjuku-wallet.mjs) | `2ec5cd82c2ae8b9008491d07b5dc4740a5db5904e92814870fd66080aec7fc7b` | 11,113,178 | [`5fa83692`](https://shinjukustaition.com/proof-tools/5fa83692/SHA256SUMS) | `5fa8369234088b532977254d91109e7eced3aef0228b9ed55c7c8a02e0a9a908` | 26 (144,322,314 bytes) |
| 2026-10-13 | [`6adb4430`](https://shinjukustaition.com/wallet/6adb4430/shinjuku-wallet.mjs) | `6adb44302a8db0b19245a1366e56090c0f0d27c443f37e69c1c2ef97151c9e74` | 11,115,097 | [`5fa83692`](https://shinjukustaition.com/proof-tools/5fa83692/SHA256SUMS) | `5fa8369234088b532977254d91109e7eced3aef0228b9ed55c7c8a02e0a9a908` | 26 (144,322,314 bytes) |
| 2026-10-14 | [`8b897dc9`](https://shinjukustaition.com/wallet/8b897dc9/shinjuku-wallet.mjs) | `8b897dc95ce8c17c9b0730c6ca5fddaf727b315d054489154d30bd795692a390` | 11,127,328 | [`5fa83692`](https://shinjukustaition.com/proof-tools/5fa83692/SHA256SUMS) | `5fa8369234088b532977254d91109e7eced3aef0228b9ed55c7c8a02e0a9a908` | 26 (144,322,314 bytes) |
| 2026-10-14 | [`c1963de1`](https://shinjukustaition.com/wallet/c1963de1/shinjuku-wallet.mjs) | `c1963de19cc61973bc35d2d55284b771db5846c323419f771e342f9cd3052e57` | 11,128,106 | [`5fa83692`](https://shinjukustaition.com/proof-tools/5fa83692/SHA256SUMS) | `5fa8369234088b532977254d91109e7eced3aef0228b9ed55c7c8a02e0a9a908` | 26 (144,322,314 bytes) |
| 2026-10-14 | [`79f40d94`](https://shinjukustaition.com/wallet/79f40d94/shinjuku-wallet.mjs) | `79f40d948e80ecdbe29b67d336b971ecc50c3f6b220349e0915ff7d8cae7178d` | 11,130,649 | [`5fa83692`](https://shinjukustaition.com/proof-tools/5fa83692/SHA256SUMS) | `5fa8369234088b532977254d91109e7eced3aef0228b9ed55c7c8a02e0a9a908` | 26 (144,322,314 bytes) |
| 2026-10-14 | [`00da3f6d`](https://shinjukustaition.com/wallet/00da3f6d/shinjuku-wallet.mjs) | `00da3f6dfb766d83cd9f1fdb8c3a335c2de51a5dbab0d13b0e6ce3d50106cf02` | 11,131,156 | [`78c71143`](https://shinjukustaition.com/proof-tools/78c71143/SHA256SUMS) | `78c71143ecedf22096fdc1901eda5160e29c141f6961cce935b92e714ff85bd9` | 30 (191,014,041 bytes) |
| 2026-10-14 | [`10c8bdfe`](https://shinjukustaition.com/wallet/10c8bdfe/shinjuku-wallet.mjs) | `10c8bdfe8bd677ce6f50d143c1af4b28d5b3f653c5c65f6356f1034e6f5840df` | 11,132,902 | [`78c71143`](https://shinjukustaition.com/proof-tools/78c71143/SHA256SUMS) | `78c71143ecedf22096fdc1901eda5160e29c141f6961cce935b92e714ff85bd9` | 30 (191,014,041 bytes) |
| 2026-10-14 | [`5e07378e`](https://shinjukustaition.com/wallet/5e07378e/shinjuku-wallet.mjs) | `5e07378e3416f54223cbb56fc04d28bed3106dfbdef58b62570ad0469f27aade` | 11,135,322 | [`78c71143`](https://shinjukustaition.com/proof-tools/78c71143/SHA256SUMS) | `78c71143ecedf22096fdc1901eda5160e29c141f6961cce935b92e714ff85bd9` | 30 (191,014,041 bytes) |
| 2026-10-14 | [`1505ebf0`](https://shinjukustaition.com/wallet/1505ebf0/shinjuku-wallet.mjs) | `1505ebf0afdb67fbbe6050d5065335f3b13e94cefd356fb422ce946f4fba3253` | 11,138,284 | [`78c71143`](https://shinjukustaition.com/proof-tools/78c71143/SHA256SUMS) | `78c71143ecedf22096fdc1901eda5160e29c141f6961cce935b92e714ff85bd9` | 30 (191,014,041 bytes) |
| 2026-10-15 | [`f2dc55fb`](https://shinjukustaition.com/wallet/f2dc55fb/shinjuku-wallet.mjs) | `f2dc55fb5d552bef98fe2d530d37c301045501d0f750a2c9a17ddf63b1a934f3` | 11,150,739 | [`78c71143`](https://shinjukustaition.com/proof-tools/78c71143/SHA256SUMS) | `78c71143ecedf22096fdc1901eda5160e29c141f6961cce935b92e714ff85bd9` | 30 (191,014,041 bytes) |
| 2026-10-15 | [`adb0f68b`](https://shinjukustaition.com/wallet/adb0f68b/shinjuku-wallet.mjs) | `adb0f68b23e192445ecb391a89f3e05dba89f05d0177aacdb092fbea3539fa85` | 11,154,518 | [`78c71143`](https://shinjukustaition.com/proof-tools/78c71143/SHA256SUMS) | `78c71143ecedf22096fdc1901eda5160e29c141f6961cce935b92e714ff85bd9` | 30 (191,014,041 bytes) |
| 2026-10-15 | [`dd6ce54a`](https://shinjukustaition.com/wallet/dd6ce54a/shinjuku-wallet.mjs) | `dd6ce54a50e0e58be863f647620b767cb760d1278ee089b74c10c98068383047` | 11,159,107 | [`78c71143`](https://shinjukustaition.com/proof-tools/78c71143/SHA256SUMS) | `78c71143ecedf22096fdc1901eda5160e29c141f6961cce935b92e714ff85bd9` | 30 (191,014,041 bytes) |
| 2026-10-15 | [`902397c7`](https://shinjukustaition.com/wallet/902397c7/shinjuku-wallet.mjs) | `902397c7c00f815b7f80b1275a1a987ca78871df5fdf370e7c80a282ecfb15a4` | 11,176,401 | [`78c71143`](https://shinjukustaition.com/proof-tools/78c71143/SHA256SUMS) | `78c71143ecedf22096fdc1901eda5160e29c141f6961cce935b92e714ff85bd9` | 30 (191,014,041 bytes) |
| 2026-10-15 | [`a523d67b`](https://shinjukustaition.com/wallet/a523d67b/shinjuku-wallet.mjs) | `a523d67b85ebcfd6f07f653c2a9bde16a7c9d87f908874ddae71cf91083fabc8` | 11,177,579 | [`78c71143`](https://shinjukustaition.com/proof-tools/78c71143/SHA256SUMS) | `78c71143ecedf22096fdc1901eda5160e29c141f6961cce935b92e714ff85bd9` | 30 (191,014,041 bytes) |
| 2026-10-15 | [`c8c82dc4`](https://shinjukustaition.com/wallet/c8c82dc4/shinjuku-wallet.mjs) | `c8c82dc4ce0277f8c560adec5cb16119709d00240a8efa4ebbb2a426e5161b6a` | 11,178,235 | [`78c71143`](https://shinjukustaition.com/proof-tools/78c71143/SHA256SUMS) | `78c71143ecedf22096fdc1901eda5160e29c141f6961cce935b92e714ff85bd9` | 30 (191,014,041 bytes) |
| 2026-10-15 | [`3ec79a83`](https://shinjukustaition.com/wallet/3ec79a83/shinjuku-wallet.mjs) | `3ec79a8335ea99f87cf8f2c34ea8723c70a30bd6f30fc5c0fb177edfa1816714` | 11,184,498 | [`78c71143`](https://shinjukustaition.com/proof-tools/78c71143/SHA256SUMS) | `78c71143ecedf22096fdc1901eda5160e29c141f6961cce935b92e714ff85bd9` | 30 (191,014,041 bytes) |
| 2026-10-15 | [`dae9ba88`](https://shinjukustaition.com/wallet/dae9ba88/shinjuku-wallet.mjs) | `dae9ba8800e48179602d5595c5bbc71029a758be726e72482d24a52126649ac9` | 11,184,999 | [`78c71143`](https://shinjukustaition.com/proof-tools/78c71143/SHA256SUMS) | `78c71143ecedf22096fdc1901eda5160e29c141f6961cce935b92e714ff85bd9` | 30 (191,014,041 bytes) |
| 2026-10-15 | [`b22ae0f7`](https://shinjukustaition.com/wallet/b22ae0f7/shinjuku-wallet.mjs) | `b22ae0f772097b698eba694cfec8b31061921a38948c11702df3653881361e9f` | 11,185,132 | [`78c71143`](https://shinjukustaition.com/proof-tools/78c71143/SHA256SUMS) | `78c71143ecedf22096fdc1901eda5160e29c141f6961cce935b92e714ff85bd9` | 30 (191,014,041 bytes) |
| 2026-10-15 | [`fc7329d0`](https://shinjukustaition.com/wallet/fc7329d0/shinjuku-wallet.mjs) | `fc7329d0267d82e7f06546009c64924d0ec713165c3bfe270512ba0672b94cbd` | 11,187,416 | [`78c71143`](https://shinjukustaition.com/proof-tools/78c71143/SHA256SUMS) | `78c71143ecedf22096fdc1901eda5160e29c141f6961cce935b92e714ff85bd9` | 30 (191,014,041 bytes) |
| 2026-10-15 | [`65889774`](https://shinjukustaition.com/wallet/65889774/shinjuku-wallet.mjs) | `658897741c5d9bce482ff9d932f4ade7e51cf98f834e78c3f693da1e1771e547` | 11,193,868 | [`78c71143`](https://shinjukustaition.com/proof-tools/78c71143/SHA256SUMS) | `78c71143ecedf22096fdc1901eda5160e29c141f6961cce935b92e714ff85bd9` | 30 (191,014,041 bytes) |
| 2026-10-15 | [`1335e815`](https://shinjukustaition.com/wallet/1335e815/shinjuku-wallet.mjs) | `1335e815f99108526e1a9d4e93f53a94d95910ea150e404987f09826c39fc547` | 11,195,840 | [`78c71143`](https://shinjukustaition.com/proof-tools/78c71143/SHA256SUMS) | `78c71143ecedf22096fdc1901eda5160e29c141f6961cce935b92e714ff85bd9` | 30 (191,014,041 bytes) |
| 2026-10-15 | [`a7255985`](https://shinjukustaition.com/wallet/a7255985/shinjuku-wallet.mjs) | `a72559850e57ae647a20df449f9f47be5d359e1cf1debda30ded104225bdacb5` | 11,212,421 | [`78c71143`](https://shinjukustaition.com/proof-tools/78c71143/SHA256SUMS) | `78c71143ecedf22096fdc1901eda5160e29c141f6961cce935b92e714ff85bd9` | 30 (191,014,041 bytes) |
| 2026-10-15 | [`5f5ca189`](https://shinjukustaition.com/wallet/5f5ca189/shinjuku-wallet.mjs) | `5f5ca189829786779ba9e05c237bb6edf057a06d4745f0a601212136aa0bf68f` | 11,216,201 | [`8d8db6a0`](https://shinjukustaition.com/proof-tools/8d8db6a0/SHA256SUMS) | `8d8db6a0ef847031d01a2b65608e4b456c231c0d348f893e01eba4ad908907f3` | 30 (191,017,113 bytes) |
| 2026-10-16 | [`5b21a788`](https://shinjukustaition.com/wallet/5b21a788/shinjuku-wallet.mjs) | `5b21a788efa0e47f3e83f413f73a4c11a70f068edda47f4f68be3bd6c0855955` | 11,226,333 | [`8d8db6a0`](https://shinjukustaition.com/proof-tools/8d8db6a0/SHA256SUMS) | `8d8db6a0ef847031d01a2b65608e4b456c231c0d348f893e01eba4ad908907f3` | 30 (191,017,113 bytes) |
| 2026-10-16 | [`387938b4`](https://shinjukustaition.com/wallet/387938b4/shinjuku-wallet.mjs) | `387938b415cfece575952e875ecafc7149e29279e202a4e862433f66f664a803` | 11,230,018 | [`8d8db6a0`](https://shinjukustaition.com/proof-tools/8d8db6a0/SHA256SUMS) | `8d8db6a0ef847031d01a2b65608e4b456c231c0d348f893e01eba4ad908907f3` | 30 (191,017,113 bytes) |
| 2026-10-16 | [`f55f1fb8`](https://shinjukustaition.com/wallet/f55f1fb8/shinjuku-wallet.mjs) | `f55f1fb8f1b63bf4caf94b552f06f6c3126ed8fd598d6d8fe8fc9abd7377b509` | 11,232,354 | [`8d8db6a0`](https://shinjukustaition.com/proof-tools/8d8db6a0/SHA256SUMS) | `8d8db6a0ef847031d01a2b65608e4b456c231c0d348f893e01eba4ad908907f3` | 30 (191,017,113 bytes) |
| 2026-10-16 | [`0ff1dea5`](https://shinjukustaition.com/wallet/0ff1dea5/shinjuku-wallet.mjs) | `0ff1dea585d7a2ca69e0a37f43684dcb411f5a28eafa84a3f7fee65f5cd13904` | 11,235,804 | [`8d8db6a0`](https://shinjukustaition.com/proof-tools/8d8db6a0/SHA256SUMS) | `8d8db6a0ef847031d01a2b65608e4b456c231c0d348f893e01eba4ad908907f3` | 30 (191,017,113 bytes) |
| 2026-10-16 | [`99e5ce60`](https://shinjukustaition.com/wallet/99e5ce60/shinjuku-wallet.mjs) | `99e5ce600a930373051d72e16b2fe75bec451cfbdd509439e58546d0e77058d2` | 11,247,206 | [`8d8db6a0`](https://shinjukustaition.com/proof-tools/8d8db6a0/SHA256SUMS) | `8d8db6a0ef847031d01a2b65608e4b456c231c0d348f893e01eba4ad908907f3` | 30 (191,017,113 bytes) |
| 2026-10-16 | [`54ae7e65`](https://shinjukustaition.com/wallet/54ae7e65/shinjuku-wallet.mjs) | `54ae7e6525d0c2a5330f3243891a2cbc5d728a4bcea81a61ba3aaf065bed8b63` | 11,266,570 | [`8d8db6a0`](https://shinjukustaition.com/proof-tools/8d8db6a0/SHA256SUMS) | `8d8db6a0ef847031d01a2b65608e4b456c231c0d348f893e01eba4ad908907f3` | 30 (191,017,113 bytes) |
| 2026-10-16 | [`fe90fa0a`](https://shinjukustaition.com/wallet/fe90fa0a/shinjuku-wallet.mjs) | `fe90fa0a418682c08b49b05bcda64ffd7b6cf8803166f95968205c80a2fcab4b` | 11,282,021 | [`8d8db6a0`](https://shinjukustaition.com/proof-tools/8d8db6a0/SHA256SUMS) | `8d8db6a0ef847031d01a2b65608e4b456c231c0d348f893e01eba4ad908907f3` | 30 (191,017,113 bytes) |
| 2026-10-16 | `efd1a80d` (no longer served) | `efd1a80db30f354b1fd326c9619666b7d63ce4051428a5e7a4f267a04ca568ea` | 11,284,496 | [`8d8db6a0`](https://shinjukustaition.com/proof-tools/8d8db6a0/SHA256SUMS) | `8d8db6a0ef847031d01a2b65608e4b456c231c0d348f893e01eba4ad908907f3` | 30 (191,017,113 bytes) |
| 2026-10-16 | `8d1268b7` (no longer served) | `8d1268b754e192e52be5ba3d5cf134ed42eee552605d96c11076a6004204c737` | 11,402,568 | [`8d8db6a0`](https://shinjukustaition.com/proof-tools/8d8db6a0/SHA256SUMS) | `8d8db6a0ef847031d01a2b65608e4b456c231c0d348f893e01eba4ad908907f3` | 30 (191,017,113 bytes) |
| 2026-10-16 | `4baf3bca` (no longer served) | `4baf3bca327b51694452760cdb6a4f65d8e869a4c64040c832e92937f66ab395` | 11,416,627 | [`8d8db6a0`](https://shinjukustaition.com/proof-tools/8d8db6a0/SHA256SUMS) | `8d8db6a0ef847031d01a2b65608e4b456c231c0d348f893e01eba4ad908907f3` | 30 (191,017,113 bytes) |
| 2026-10-18 | `491c1f01` (no longer served) | `491c1f0186d39c718fba9a7e275a88a72752a90a63fab845ae8844abfbf38694` | 11,537,195 | [`8d8db6a0`](https://shinjukustaition.com/proof-tools/8d8db6a0/SHA256SUMS) | `8d8db6a0ef847031d01a2b65608e4b456c231c0d348f893e01eba4ad908907f3` | 30 (191,017,113 bytes) |
| 2026-10-18 | `22fd74c5` (no longer served) | `22fd74c53ae9aa03fb33a848794e41f62e92c1d20e95697cc9d3233ca76c2432` | 11,593,541 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-19 | [`dfff2182`](https://shinjukustaition.com/wallet/dfff2182/shinjuku-wallet.mjs) | `dfff21825cc4452582636aa8ccf6fe96823b1f335bdb0514c723f9a5ae6f02dd` | 11,614,411 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-20 | [`667ac38b`](https://shinjukustaition.com/wallet/667ac38b/shinjuku-wallet.mjs) | `667ac38b9b42b60853ea07024e81b1074105b3dbfba4346d61d86ef3aabef1b3` | 11,939,765 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-21 | [`285d2c1d`](https://shinjukustaition.com/wallet/285d2c1d/shinjuku-wallet.mjs) | `285d2c1db3cfd9d8a5df47acc2c70e7e65816539c3f2ad216ede6a16358d762b` | 12,117,554 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-21 | [`70ff655b`](https://shinjukustaition.com/wallet/70ff655b/shinjuku-wallet.mjs) | `70ff655b113c19d39c8594566c77d38fe7d459ea415f66cda1c09919841ad1a9` | 12,128,720 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-21 | [`e18d1d95`](https://shinjukustaition.com/wallet/e18d1d95/shinjuku-wallet.mjs) | `e18d1d9537ea063f2a28f88b4db41a1b93067c5d5aa4f300daaddf80d8544074` | 12,133,623 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-22 | [`a5a9b7dd`](https://shinjukustaition.com/wallet/a5a9b7dd/shinjuku-wallet.mjs) | `a5a9b7ddd7aa96aa7feb6470868cd662c20f0f412df665093e768c07c4cda23c` | 12,153,017 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-22 | [`780f6896`](https://shinjukustaition.com/wallet/780f6896/shinjuku-wallet.mjs) | `780f6896d6051a0d49b5a716d0ed36d9ea1487342f5582b7f2bc1c91280342e7` | 12,157,954 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-22 | [`a18f4dcc`](https://shinjukustaition.com/wallet/a18f4dcc/shinjuku-wallet.mjs) | `a18f4dcc8553e48c173aa610e7b3632d8edb25dbe317dd1f820e44673dd0fa39` | 12,158,087 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-22 | [`ad143a47`](https://shinjukustaition.com/wallet/ad143a47/shinjuku-wallet.mjs) | `ad143a47257fa8b5e147ba3f6b662576794b06184abbedce42fd4f74993d9b7e` | 12,161,659 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-22 | [`fd8f40cf`](https://shinjukustaition.com/wallet/fd8f40cf/shinjuku-wallet.mjs) | `fd8f40cfc0110953e30d8479bfe751545e04952df8faf03b634073d7fd308c78` | 12,166,389 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-22 | [`d9319f9c`](https://shinjukustaition.com/wallet/d9319f9c/shinjuku-wallet.mjs) | `d9319f9cc0d4e5deebfa15e1ac35bee0bc4f4ffb95cd4f58e400ee322ac11076` | 12,167,009 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-22 | [`f3c65200`](https://shinjukustaition.com/wallet/f3c65200/shinjuku-wallet.mjs) | `f3c652001435e22d3e54232fe742166dd8dd5ae183b92c1a24274c7a52ed137c` | 12,174,893 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-22 | [`f7b2fe09`](https://shinjukustaition.com/wallet/f7b2fe09/shinjuku-wallet.mjs) | `f7b2fe093da4904a611ef95fb52e7888ad1f23b2f41681474d1bd9bef75a71f8` | 12,179,295 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-22 | [`f1563e53`](https://shinjukustaition.com/wallet/f1563e53/shinjuku-wallet.mjs) | `f1563e53fc8d137fe44e6fb65d7247fa157b3066b7129b41ef9f99d2e3061ba7` | 12,180,292 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-22 | [`402e7c36`](https://shinjukustaition.com/wallet/402e7c36/shinjuku-wallet.mjs) | `402e7c3666bf4dfe147de8229872bdf611540526a15d5fdb690392c81b878b9d` | 12,181,283 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-22 | [`4d9b6de2`](https://shinjukustaition.com/wallet/4d9b6de2/shinjuku-wallet.mjs) | `4d9b6de27c68f9fb53c414d063679fde5a62eb26a2a46f13bebfde9a4d74b042` | 12,186,827 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-22 | [`3d64f9b4`](https://shinjukustaition.com/wallet/3d64f9b4/shinjuku-wallet.mjs) | `3d64f9b47b1139c42d3a2ff22642951710beeb669bf633b934b31419e94cc843` | 12,187,129 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-22 | [`c6cbe0a6`](https://shinjukustaition.com/wallet/c6cbe0a6/shinjuku-wallet.mjs) | `c6cbe0a61037f0a435f7ce448d6ff6fc6a4a97a9b7336fea33c9e7a1e56c11e7` | 12,194,855 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-22 | [`ae568c80`](https://shinjukustaition.com/wallet/ae568c80/shinjuku-wallet.mjs) | `ae568c800e9c2e6ccaf4cad6958cf133aa07469a93428827e679d3a1be89505f` | 12,197,454 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-22 | [`61674c4e`](https://shinjukustaition.com/wallet/61674c4e/shinjuku-wallet.mjs) | `61674c4e8c6309ae6c93338211bf57a674837f572e498215300031a65b9aa743` | 12,200,396 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-22 | [`07990722`](https://shinjukustaition.com/wallet/07990722/shinjuku-wallet.mjs) | `07990722e8c34815b7af576fe293f456c602895b74cbe6f75d5ea3d8b5a1d578` | 12,201,104 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-22 | [`ff6f25bc`](https://shinjukustaition.com/wallet/ff6f25bc/shinjuku-wallet.mjs) | `ff6f25bccfd2a50929a8dc82137b4fb42172790f9d71a6c07f166bda3e052d22` | 12,210,958 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-22 | [`bf5ad0c1`](https://shinjukustaition.com/wallet/bf5ad0c1/shinjuku-wallet.mjs) | `bf5ad0c16095110ed0258b16525e55dc743dbaa36b6ba0e0738d4ab9c185ce90` | 12,226,842 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-23 | [`57e0bc6a`](https://shinjukustaition.com/wallet/57e0bc6a/shinjuku-wallet.mjs) | `57e0bc6a687a2bfdd99fe9ff69834c53f842829dac245c756dc02a49cc1bd0fa` | 12,235,821 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-23 | [`6d58045e`](https://shinjukustaition.com/wallet/6d58045e/shinjuku-wallet.mjs) | `6d58045e00745225ce82558f7a464bd8ad3379915ac3d909a4cd1c9a2ab7c84c` | 12,243,658 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-23 | [`e2b3bd72`](https://shinjukustaition.com/wallet/e2b3bd72/shinjuku-wallet.mjs) | `e2b3bd72ce01876258900e8683258e3d1606c598f9757c882fe49f57ac2868e5` | 12,248,891 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-23 | [`b840ab22`](https://shinjukustaition.com/wallet/b840ab22/shinjuku-wallet.mjs) | `b840ab22b761c3a08caa1fc73f7e9d0b4ae0139a21aeca10fdf71086a0092704` | 12,282,953 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-23 | [`2b67ac65`](https://shinjukustaition.com/wallet/2b67ac65/shinjuku-wallet.mjs) | `2b67ac65c0b0dbe5bb41d3c393c8c44970fdd9c43e7e84a96c6a9e373ad5c957` | 12,294,189 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-23 | [`98296ff0`](https://shinjukustaition.com/wallet/98296ff0/shinjuku-wallet.mjs) | `98296ff0ef88ddfa494d9e1f46963a55563d92b1ec6fc29cfc1b0f18debe81e0` | 12,313,625 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-23 (candidate, npm `next`) | [`63f08b62`](https://shinjukustaition.com/wallet/63f08b62/shinjuku-wallet.mjs) | `63f08b6256e8f9d53e9d4e2f24be3ac56580e8cb82d64517a8326e6749eaa928` | 12,448,432 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-23 (candidate, npm `next`) | [`eaf7063e`](https://shinjukustaition.com/wallet/eaf7063e/shinjuku-wallet.mjs) | `eaf7063ed1fe0dbcbf1c1f689e1ce60018401d669fe8bad7a7d4483cb875da0a` | 12,477,292 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-23 (candidate, npm `next`) | [`a59aa27b`](https://shinjukustaition.com/wallet/a59aa27b/shinjuku-wallet.mjs) | `a59aa27b98cd1822c4651ed0567cd35b3f03e087818d8e5cfdb71e6320b7ffae` | 12,484,127 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-23 (candidate, npm `next`) | [`b73f57e5`](https://shinjukustaition.com/wallet/b73f57e5/shinjuku-wallet.mjs) | `b73f57e58ae0466a090f5b1728e7852bab48e7d28ad6bb0f0ba9657b6cc681b1` | 12,505,075 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-23 (candidate, npm `next`) | [`654041bc`](https://shinjukustaition.com/wallet/654041bc/shinjuku-wallet.mjs) | `654041bce4139bfb928180cc1a3c1ff05e570d9fc51ddfa718e9d0ef7fbf9095` | 12,513,236 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-23 (stable until 2026-10-30) | [`b650bf06`](https://shinjukustaition.com/wallet/b650bf06/shinjuku-wallet.mjs) | `b650bf0682830e05207f52bad2ba426ec7f8fa1bbbfdb7e028057865e3d83d24` | 12,522,998 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-23 (candidate, npm `next`) | [`c0b0b77b`](https://shinjukustaition.com/wallet/c0b0b77b/shinjuku-wallet.mjs) | `c0b0b77bafa0cc4e15bd9c01e207c73b8188102f8ed1c9fe5e74e67c7bde008b` | 12,523,149 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-23 (candidate, npm `next`) | [`17d8275d`](https://shinjukustaition.com/wallet/17d8275d/shinjuku-wallet.mjs) | `17d8275d7939ba1783b53b5839277d88fdb473fd4e1cfb1e59e6f0226e13d8fb` | 12,524,840 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-24 (candidate, npm `next`) | [`9af59797`](https://shinjukustaition.com/wallet/9af59797/shinjuku-wallet.mjs) | `9af59797297cdea3750a86cc8bc6287cab8952e4a8fc5da4bdb8d3e48ab2bd67` | 12,528,864 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-24 (candidate, npm `next`) | [`4cda1792`](https://shinjukustaition.com/wallet/4cda1792/shinjuku-wallet.mjs) | `4cda1792a58d926b79cdd34975b53b9177940b1f3e266318695cb32d7f70b295` | 12,682,087 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-24 (candidate, npm `next`) | [`1d784246`](https://shinjukustaition.com/wallet/1d784246/shinjuku-wallet.mjs) | `1d7842469a3a56390eae2b339649cb42551a19ef63c2f9b1d5716f875ce11b52` | 12,694,423 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-24 (candidate, npm `next`) | [`afa037c8`](https://shinjukustaition.com/wallet/afa037c8/shinjuku-wallet.mjs) | `afa037c8868c722838c0642335b1767af4bcc0040878ae441e83cb94dd9aeea2` | 12,692,822 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-24 (candidate, npm `next`) | [`6048ca61`](https://shinjukustaition.com/wallet/6048ca61/shinjuku-wallet.mjs) | `6048ca6123de12e425ab2f3575fa69838eb1ea93dbff3d2facab612e0004bf8a` | 12,704,961 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-24 (candidate, npm `next`) | [`af5b54d5`](https://shinjukustaition.com/wallet/af5b54d5/shinjuku-wallet.mjs) | `af5b54d5bce11c64a002dca7d59c8593767ddefe4b7177b8ef44cdefb27f0030` | 12,706,861 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-24 (candidate, npm `next`) | [`6304f680`](https://shinjukustaition.com/wallet/6304f680/shinjuku-wallet.mjs) | `6304f68098886ee10121039f4fb06e7b07fc812b608c5595292ffeaad1ff2ea9` | 12,720,423 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-24 (candidate, npm `next`) | [`4a3321b0`](https://shinjukustaition.com/wallet/4a3321b0/shinjuku-wallet.mjs) | `4a3321b081e721e8815c614b5e68bb8bf31405cda64ff0b1b9f3b98e62958bab` | 12,723,643 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-24 (candidate, npm `next`) | [`7438f0e3`](https://shinjukustaition.com/wallet/7438f0e3/shinjuku-wallet.mjs) | `7438f0e355051a345b05c050dcc5f2aac8a676e3972b1cf195cc48bb41883790` | 12,750,584 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-24 (candidate, npm `next`) | [`1fe3c2f7`](https://shinjukustaition.com/wallet/1fe3c2f7/shinjuku-wallet.mjs) | `1fe3c2f76f93108cbe16d3ca665e14e298d03ec14f081a9660f82e114011e87d` | 12,772,279 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-24 (candidate, npm `next`) | [`5023a291`](https://shinjukustaition.com/wallet/5023a291/shinjuku-wallet.mjs) | `5023a2917ba9f9f802a955c0782826c061664754b9b463c59aca590154c1539e` | 12,786,716 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-24 (candidate, npm `next`) | [`fe6cb068`](https://shinjukustaition.com/wallet/fe6cb068/shinjuku-wallet.mjs) | `fe6cb068e76316bd9c4fab329dbd3586d980d69f6fe42a0f01fa1a254abb4410` | 12,791,175 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-24 (candidate, npm `next`) | [`1c3d204e`](https://shinjukustaition.com/wallet/1c3d204e/shinjuku-wallet.mjs) | `1c3d204e7ba114b9d80654035efb4a244ac607f038e1961f23663b7af9b45dc5` | 12,794,106 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-24 (candidate, npm `next`) | [`3a984162`](https://shinjukustaition.com/wallet/3a984162/shinjuku-wallet.mjs) | `3a9841626e4a97d756f610278b4e03f2571b556a7b06207c418a850b2b5200bf` | 12,797,194 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-24 (candidate, npm `next`) | [`b5da74cb`](https://shinjukustaition.com/wallet/b5da74cb/shinjuku-wallet.mjs) | `b5da74cb566cf4df5a7381cbb3eb28797aff16377f170472b6fcefce230db2a2` | 12,800,520 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-26 (candidate, npm `next`) | [`2408266a`](https://shinjukustaition.com/wallet/2408266a/shinjuku-wallet.mjs) | `2408266a7f9cbcbb20184b9057f7a4b2c4f16aae5cc8bfc4860c9ec2ae491022` | 12,809,303 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-26 (candidate, npm `next`) | [`f8173150`](https://shinjukustaition.com/wallet/f8173150/shinjuku-wallet.mjs) | `f8173150b96135bb49254f76b2b0de6154439b0d8dd47133320c2df65499e494` | 8,272,978 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-27 (candidate, npm `next`) | [`28821f7e`](https://shinjukustaition.com/wallet/28821f7e/shinjuku-wallet.mjs) | `28821f7e8b417b970591f4d9e27071b1d4886575f770c29b29cb112f7ed89963` | 8,286,646 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-27 (candidate, npm `next`) | [`3163c1c6`](https://shinjukustaition.com/wallet/3163c1c6/shinjuku-wallet.mjs) | `3163c1c64f3d99abd84b0d2914132a07377d9a5ad2c08f803bd75ca8f042a67c` | 8,295,891 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-27 (candidate, npm `next`) | [`b09cef56`](https://shinjukustaition.com/wallet/b09cef56/shinjuku-wallet.mjs) | `b09cef5660e803ffc955922b067c8e00b717853b994c096d2fc591053bd59378` | 8,328,905 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-27 (candidate, npm `next`) | [`f6ab1c40`](https://shinjukustaition.com/wallet/f6ab1c40/shinjuku-wallet.mjs) | `f6ab1c4098bf84c9d5af4dbbcbf9aa077430dd347aa14912fbaf571741bd314a` | 8,332,382 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-27 (candidate, npm `next`) | [`ca9504f8`](https://shinjukustaition.com/wallet/ca9504f8/shinjuku-wallet.mjs) | `ca9504f8356a05d2a1fc36428f6443419e6943406d11e201d4fa2ff9d6c84814` | 8,333,810 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-27 (candidate, npm `next`) | [`1406c0d4`](https://shinjukustaition.com/wallet/1406c0d4/shinjuku-wallet.mjs) | `1406c0d44399772d43e33dc6b4cfb7428f9f24215e13389ac46f5dd6dc28d224` | 8,331,849 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-27 (candidate, npm `next`) | [`bfaedd12`](https://shinjukustaition.com/wallet/bfaedd12/shinjuku-wallet.mjs) | `bfaedd12d120b4b5421cdf6c9c06b07b7e338fd6d4e74b7225f2a0d3aa150cf4` | 8,339,853 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-27 (candidate, npm `next`) | [`dc0b6b99`](https://shinjukustaition.com/wallet/dc0b6b99/shinjuku-wallet.mjs) | `dc0b6b99ced49b6c454c44c8b92ee46d77d38d5fdabcf44154b4200894425006` | 8,345,095 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-27 (candidate, npm `next`) | [`148b3f52`](https://shinjukustaition.com/wallet/148b3f52/shinjuku-wallet.mjs) | `148b3f5279bf4b0914aa076c617b9fd51956480a57058dfee4492c208fd72e7a` | 8,348,544 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-28 (candidate, npm `next`) | [`458187f8`](https://shinjukustaition.com/wallet/458187f8/shinjuku-wallet.mjs) | `458187f8965d771cfb6028f26b902dea88f170e8d38c3943d7e3b3d5d1625593` | 8,387,014 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-28 (candidate, npm `next`) | [`396cdf6f`](https://shinjukustaition.com/wallet/396cdf6f/shinjuku-wallet.mjs) | `396cdf6f70b5fdf59dc7459886dfff44b027d1626accf8a8b0d53bb20c01796c` | 8,403,065 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-28 (candidate, npm `next`) | [`ec36e97e`](https://shinjukustaition.com/wallet/ec36e97e/shinjuku-wallet.mjs) | `ec36e97eb1f5e46885b1d6ed829214fdbc3d8429da8e82742533e55cd9ecb9fc` | 8,412,038 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-28 (candidate, npm `next`) | [`27af600c`](https://shinjukustaition.com/wallet/27af600c/shinjuku-wallet.mjs) | `27af600ce166932ba579f8155970ea89dfe489ec56ef98fd5f9e7f3db69d049a` | 8,450,204 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-28 (candidate, npm `next`) | [`967a5d2f`](https://shinjukustaition.com/wallet/967a5d2f/shinjuku-wallet.mjs) | `967a5d2f095fb69eab394061c62db26cc077bdcb3e7a0791480f2b4ed54308eb` | 8,458,850 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-28 (candidate, npm `next`) | [`b2d6f450`](https://shinjukustaition.com/wallet/b2d6f450/shinjuku-wallet.mjs) | `b2d6f4507136f85fea6e6305a0a958a98b95c3ba2b82a060cc182b4a6d6f26bd` | 8,471,165 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-28 (candidate, npm `next`) | [`67cedf24`](https://shinjukustaition.com/wallet/67cedf24/shinjuku-wallet.mjs) | `67cedf24617c4cd78d268b549ad4b346101b6de7338a5a3889df8f81a29c78a3` | 8,472,739 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-28 (candidate, npm `next`) | [`916f76a4`](https://shinjukustaition.com/wallet/916f76a4/shinjuku-wallet.mjs) | `916f76a4396c16a3e274e9644291fef6362b5ba89f462400859888f9d94f77f9` | 8,474,565 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-29 (candidate, npm `next`) | [`885a1cb2`](https://shinjukustaition.com/wallet/885a1cb2/shinjuku-wallet.mjs) | `885a1cb267c4c77037e8a92d4fc5f093768cf59dd51221d6d58b23b9360e6680` | 8,655,739 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-29 (candidate, npm `next`) | [`48f5c8ab`](https://shinjukustaition.com/wallet/48f5c8ab/shinjuku-wallet.mjs) | `48f5c8ab81e2ef98cc7c1d8daded7e7990caab27a7e9b7b0d85f45ec6a9cf806` | 8,708,740 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-29 (candidate, npm `next`) | [`ffeec7cc`](https://shinjukustaition.com/wallet/ffeec7cc/shinjuku-wallet.mjs) | `ffeec7cc3bbf725f6735af177fde4e435f76dc81bb5dd8b098b6840af828c99e` | 8,720,536 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-29 (candidate, npm `next`) | [`487128ca`](https://shinjukustaition.com/wallet/487128ca/shinjuku-wallet.mjs) | `487128ca5b4e0eb3583a73ee5d9bece578476a10e6652f283aa1688276b916f2` | 8,741,887 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-30 (candidate, npm `next`) | [`821b09a3`](https://shinjukustaition.com/wallet/821b09a3/shinjuku-wallet.mjs) | `821b09a3d1295b30eee38eafb6aad2665a60808a3163baddeb14c02366109e56` | 8,815,826 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-30 (candidate, npm `next`) | [`1de148b9`](https://shinjukustaition.com/wallet/1de148b9/shinjuku-wallet.mjs) | `1de148b9fd19cd1bac5b690267cb77c227a3e74300873fa9eda02085833ccb2f` | 8,826,955 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-30 (candidate, npm `next`) | [`8f281d4a`](https://shinjukustaition.com/wallet/8f281d4a/shinjuku-wallet.mjs) | `8f281d4a0dfc79a40a10dbf8c31de01823d8dffb15c151b6e774d781e96f1736` | 8,847,121 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-10-30 (stable until 2026-11-11, 0.3.131) | [`3c8b302d`](https://shinjukustaition.com/wallet/3c8b302d/shinjuku-wallet.mjs) | `3c8b302d8f0616edc98cc277f1b41b5cc47d121efb77a7b1cba3214ab60fb8b8` | 8,854,666 | [`a9af32df`](https://shinjukustaition.com/proof-tools/a9af32df/SHA256SUMS) | `a9af32df6b7ff7e3243bd607b7ff582da5732fa422f28afd9b8bc3e9f0d6c741` | 30 (191,112,305 bytes) |
| 2026-11-02 (candidate, npm `next`) | [`8ab2085b`](https://shinjukustaition.com/wallet/8ab2085b/shinjuku-wallet.mjs) | `8ab2085ba462b3c2dda5d50de087d053593a7e96d2210bf9dfaa6d763dbe20d2` | 9,047,711 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-03 (candidate, npm `next`) | [`d446c36d`](https://shinjukustaition.com/wallet/d446c36d/shinjuku-wallet.mjs) | `d446c36da9b526aea16cf685fb7b1532542f1eea13d0f2acabca373711bace8f` | 9,048,030 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-03 (candidate, npm `next`) | [`706b774a`](https://shinjukustaition.com/wallet/706b774a/shinjuku-wallet.mjs) | `706b774ac8ab6d671a81f7aa269e2a1d1e222d60f545ddde48945fbfdc8b0bcd` | 9,052,676 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-03 (candidate, npm `next`) | [`65d2837c`](https://shinjukustaition.com/wallet/65d2837c/shinjuku-wallet.mjs) | `65d2837cf983622ed22a9d2bfb488a3a6ff0f276cb0d561b1be6074415daab0f` | 9,055,610 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-03 (candidate, npm `next`) | [`003fb669`](https://shinjukustaition.com/wallet/003fb669/shinjuku-wallet.mjs) | `003fb669ed2395e72fbedad6336c943c92c940fba878d03c4fa03245e2b5ae78` | 9,056,153 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-03 (candidate, npm `next`) | [`46b6176b`](https://shinjukustaition.com/wallet/46b6176b/shinjuku-wallet.mjs) | `46b6176b85190a52572566a760686111c9f01d07b8057e83a3ea1d76a20a3f5f` | 9,069,628 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-03 (candidate, npm `next`) | [`7e2a4392`](https://shinjukustaition.com/wallet/7e2a4392/shinjuku-wallet.mjs) | `7e2a4392fba9ab1854f4b81a553759d92a07d500b9408515bcf3fb28f28c7f39` | 9,218,288 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-04 (candidate, npm `next`) | [`cefda627`](https://shinjukustaition.com/wallet/cefda627/shinjuku-wallet.mjs) | `cefda627cdfe4d2186085a15dd230f822175f98c4f3a10c4b5f1e1327114d627` | 9,244,374 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-04 (candidate, npm `next`) | [`eb6f9ba6`](https://shinjukustaition.com/wallet/eb6f9ba6/shinjuku-wallet.mjs) | `eb6f9ba6c43c52189f2d1f9124f1e23b23e471a168ffc0fe008c818c35f6b981` | 9,251,599 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-04 (candidate, npm `next`) | [`9bbc535c`](https://shinjukustaition.com/wallet/9bbc535c/shinjuku-wallet.mjs) | `9bbc535c39d7f3ca35992be853e343d8374075618e0130ef2ab4f526a300b091` | 9,260,169 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-04 (candidate, npm `next`) | [`424f0dda`](https://shinjukustaition.com/wallet/424f0dda/shinjuku-wallet.mjs) | `424f0dda8e881f18e02c8fb9b224deaa3c4f65476f26e5f66e4a6dbb30ff2d88` | 9,260,304 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-04 (candidate, npm `next`) | [`7a038d95`](https://shinjukustaition.com/wallet/7a038d95/shinjuku-wallet.mjs) | `7a038d95a5e6a448ffafbb485aac78f879c5ff57a261b73a263ffa5e9c9b6116` | 9,273,268 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-04 (candidate, npm `next`) | [`c7dd8df8`](https://shinjukustaition.com/wallet/c7dd8df8/shinjuku-wallet.mjs) | `c7dd8df81dd11b9f7cce75520a5c4ebacc1cd071faa64497a5454745cce12a8e` | 9,297,384 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-04 (candidate, npm `next`) | [`a896aa3c`](https://shinjukustaition.com/wallet/a896aa3c/shinjuku-wallet.mjs) | `a896aa3cf3bf8327b7e63ff433a9373a16c26437b16ba8a319c0668c32523fbe` | 9,298,619 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-05 (candidate, npm `next`) | [`162d3a00`](https://shinjukustaition.com/wallet/162d3a00/shinjuku-wallet.mjs) | `162d3a005e0491faedec0df58d95385a183a68993d209faa54e51dbdc2c81afb` | 9,298,964 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-05 (candidate, npm `next`) | [`6801635b`](https://shinjukustaition.com/wallet/6801635b/shinjuku-wallet.mjs) | `6801635b43f010f60eea3c04a763a1ad06ef772c20b6a77907c8bdc66fae8e75` | 9,301,251 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-05 (candidate, npm `next`) | [`7320b9c0`](https://shinjukustaition.com/wallet/7320b9c0/shinjuku-wallet.mjs) | `7320b9c07d69b0d94e0ee25c1821e1f674dde5964c65e84fe3de3be6c1ff7170` | 9,306,006 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-05 (candidate, npm `next`) | [`9ade26e6`](https://shinjukustaition.com/wallet/9ade26e6/shinjuku-wallet.mjs) | `9ade26e6a05c6891180751fdd695d76a8fef6376a8636b2c975b622192ac0002` | 9,313,549 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-05 (candidate, npm `next`) | [`1011ea8e`](https://shinjukustaition.com/wallet/1011ea8e/shinjuku-wallet.mjs) | `1011ea8eb912d2b6cdb1c8b5696e9c9c284ac665033663e9f9d4bf553c7843b1` | 9,317,658 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-05 (candidate, npm `next`) | [`b033b5f8`](https://shinjukustaition.com/wallet/b033b5f8/shinjuku-wallet.mjs) | `b033b5f8e1c224d3b32949534c3da43da92a43b991cc6943889b74701533bafb` | 9,331,413 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-05 (candidate, npm `next`) | [`020857fb`](https://shinjukustaition.com/wallet/020857fb/shinjuku-wallet.mjs) | `020857fbde16e97bd3ade045266b4f7476f966a68df61b34e8878e7cc92eac87` | 9,353,099 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-05 (candidate, npm `next`) | [`190dcbc3`](https://shinjukustaition.com/wallet/190dcbc3/shinjuku-wallet.mjs) | `190dcbc3bb63059691cef5a801d8c249f403dff69a2e45c031da5f5edbde9f29` | 9,389,003 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-05 (candidate, npm `next`) | [`1018a534`](https://shinjukustaition.com/wallet/1018a534/shinjuku-wallet.mjs) | `1018a5346c79bc828bd3200c8c6c7d741cac55e279d5b88a70f895f44cc105c6` | 9,392,332 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-05 (candidate, npm `next`) | [`dd3bab15`](https://shinjukustaition.com/wallet/dd3bab15/shinjuku-wallet.mjs) | `dd3bab15896a11e725fd452abbfd4fbad9b412640201141c884a77bd6c81d5dd` | 9,395,751 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-06 (candidate, npm `next`) | [`eb821202`](https://shinjukustaition.com/wallet/eb821202/shinjuku-wallet.mjs) | `eb8212021af756602a223fcb5e329e0eaf488b7b276850014abef3c6a917eb81` | 9,401,666 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-06 (candidate, npm `next`) | [`8d9526ec`](https://shinjukustaition.com/wallet/8d9526ec/shinjuku-wallet.mjs) | `8d9526ec3aa19b0a648557fb5ccb8568e7988f91bab9b208767fb00a50c8b71f` | 9,405,041 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-06 (candidate, npm `next`) | [`ab594bac`](https://shinjukustaition.com/wallet/ab594bac/shinjuku-wallet.mjs) | `ab594bac31fc1416d01a6b552a820a8b35f99418b00d66bffd63991692a3f5c6` | 9,406,427 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-06 (candidate, npm `next`) | [`839c305e`](https://shinjukustaition.com/wallet/839c305e/shinjuku-wallet.mjs) | `839c305ea9d4e06bfef8f435128052c21d778a3754eba202d27a99359774e897` | 9,442,293 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-06 (candidate, npm `next`) | [`4c74d099`](https://shinjukustaition.com/wallet/4c74d099/shinjuku-wallet.mjs) | `4c74d0997c8a9b3f885f16ddde11a7ed912e216fdf1ac5392ca1dcbda0b0e2d2` | 9,473,780 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-06 (candidate, npm `next`) | [`56086b8f`](https://shinjukustaition.com/wallet/56086b8f/shinjuku-wallet.mjs) | `56086b8fbc2942ce2fdf0a58d9d18c060af7b3d11fce2efd89e217827d0e777a` | 9,344,331 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-06 (candidate, npm `next`) | [`a38a1b54`](https://shinjukustaition.com/wallet/a38a1b54/shinjuku-wallet.mjs) | `a38a1b5453939a41409bd1049286eea2801c7c67ffa5c216ea43f6b3cb1f0f39` | 9,353,051 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-06 (candidate, npm `next`) | [`d67bcc6c`](https://shinjukustaition.com/wallet/d67bcc6c/shinjuku-wallet.mjs) | `d67bcc6c4e3910c2c10af366bc4f0dfab14e7023805cd9b15ebe92f68ba41098` | 9,344,406 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-06 (candidate, npm `next`) | [`fed76293`](https://shinjukustaition.com/wallet/fed76293/shinjuku-wallet.mjs) | `fed76293d7f682c50f249284a7f4bbf14d2d6c7d8926c052c6ef1f683419b8dd` | 9,349,716 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-06 (candidate, npm `next`) | [`cab378d1`](https://shinjukustaition.com/wallet/cab378d1/shinjuku-wallet.mjs) | `cab378d1d911f907711de448e5c6525febcd0e73ff8988efcb4ae7d1fa82e961` | 9,351,549 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-06 (candidate, npm `next`) | [`80d2ed10`](https://shinjukustaition.com/wallet/80d2ed10/shinjuku-wallet.mjs) | `80d2ed100a8e4a1f0c3926c4572c20f71ed5c333ff510dd0e291065480fe2d98` | 9,360,488 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-07 (candidate, npm `next`) | [`f02883e5`](https://shinjukustaition.com/wallet/f02883e5/shinjuku-wallet.mjs) | `f02883e5a9d69a70b2c237fb4bf3c3a80a722c19a0d1fc60042d749bfa263f69` | 9,334,675 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-07 (candidate, npm `next`) | [`6816afb5`](https://shinjukustaition.com/wallet/6816afb5/shinjuku-wallet.mjs) | `6816afb568f56eea0cdc61849cdbba1804ee43e3f22368f6c518c36c7cc2ec93` | 9,340,659 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-07 (candidate, npm `next`) | [`6b2545a2`](https://shinjukustaition.com/wallet/6b2545a2/shinjuku-wallet.mjs) | `6b2545a2de92f5fb8df1feebbf9543948db4f8d72ec205d3a1d07ebe89e79f48` | 9,341,379 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-07 (candidate, npm `next`) | [`af144e3c`](https://shinjukustaition.com/wallet/af144e3c/shinjuku-wallet.mjs) | `af144e3c6a627910142f0a31ac16fa0cf3337d464a85afce247eb28be6575a66` | 9,345,964 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-07 (candidate, npm `next`) | [`9491b5e0`](https://shinjukustaition.com/wallet/9491b5e0/shinjuku-wallet.mjs) | `9491b5e02a253f9ee9f72f83f676c678b2330dc8f7655eeeb6f1fcc4fd324a47` | 9,347,298 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-08 (candidate, npm `next`) | [`bceca311`](https://shinjukustaition.com/wallet/bceca311/shinjuku-wallet.mjs) | `bceca3110047bb17e9d30e8a10e2066f2d180f4d5b111bac1c6a5a2b1d88e625` | 9,362,565 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-08 (candidate, npm `next`) | [`8f28c026`](https://shinjukustaition.com/wallet/8f28c026/shinjuku-wallet.mjs) | `8f28c026829781a1271b3273a5ccd80808a7fa65a822143ec0243a619fe27813` | 9,384,791 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-08 (candidate, npm `next`) | [`33c8013b`](https://shinjukustaition.com/wallet/33c8013b/shinjuku-wallet.mjs) | `33c8013b5b98881e3247ff282f4997f433affbe6a72c2d65540c6df14746982c` | 9,396,980 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-08 (candidate, npm `next`) | [`2e69a649`](https://shinjukustaition.com/wallet/2e69a649/shinjuku-wallet.mjs) | `2e69a649217c7f9c78c5cab9d748fd478e50b0752c0b769e5be6533b65c717bd` | 9,406,056 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-08 (candidate, npm `next`) | [`9f713df2`](https://shinjukustaition.com/wallet/9f713df2/shinjuku-wallet.mjs) | `9f713df26eed69219dcf8555afe39ba224a2606edd8ba970e79786a4de4a79b9` | 9,433,979 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-08 (candidate, npm `next`) | [`a7aadb54`](https://shinjukustaition.com/wallet/a7aadb54/shinjuku-wallet.mjs) | `a7aadb545214ada4d5c61433b62539a78559d35e2ae00106e9a0516eff2ad256` | 9,445,994 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-09 (candidate, npm `next`) | [`30be98b7`](https://shinjukustaition.com/wallet/30be98b7/shinjuku-wallet.mjs) | `30be98b75cc5bfe572442c64facdc78894536998dfbea14c4693f43d62c1c5f1` | 9,454,034 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-09 (candidate, npm `next`) | [`00e93f65`](https://shinjukustaition.com/wallet/00e93f65/shinjuku-wallet.mjs) | `00e93f651c5151d2105472d1135cca61a9e68340553f742a990f0c3fa02d51d2` | 9,469,183 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-09 (candidate, npm `next`) | [`373e47b0`](https://shinjukustaition.com/wallet/373e47b0/shinjuku-wallet.mjs) | `373e47b02351671d49cb9b32f4c6d10d7695f424e8db567275ae4d7223dde2d3` | 9,484,585 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-09 (candidate, npm `next`) | [`571f1b88`](https://shinjukustaition.com/wallet/571f1b88/shinjuku-wallet.mjs) | `571f1b887cf0dbf6b36b6c44932d84de22f13951d26d6c5484dddb44cbfed643` | 9,479,351 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-09 (candidate, npm `next`) | [`70b69f2a`](https://shinjukustaition.com/wallet/70b69f2a/shinjuku-wallet.mjs) | `70b69f2aadc0757823442d0bc3a0b23409df574750044b69bf9cb4be83095588` | 9,493,365 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-09 (candidate, npm `next`) | [`b5d26888`](https://shinjukustaition.com/wallet/b5d26888/shinjuku-wallet.mjs) | `b5d26888908f60a311b42d9d0ba42bb5be37f1464a4bdcfe1ef3ea4534363443` | 9,493,844 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-09 (candidate, npm `next`) | [`3a493f91`](https://shinjukustaition.com/wallet/3a493f91/shinjuku-wallet.mjs) | `3a493f914e0d58e854685af40d3f380b1021aaca963528edb50a6a4447da7ff6` | 9,497,352 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-09 (candidate, npm `next`) | [`a7462936`](https://shinjukustaition.com/wallet/a7462936/shinjuku-wallet.mjs) | `a74629364f4ac22ce7b0ac74294824d926277cc1d2c5fb160f69087cb04a0303` | 9,497,703 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-09 (candidate, npm `next`) | [`f733f68a`](https://shinjukustaition.com/wallet/f733f68a/shinjuku-wallet.mjs) | `f733f68a13bd6ac7a1cbb747e88504c18a09eda4a5bb15bb6d5eb076698f4682` | 9,499,679 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-10 (candidate, npm `next`) | [`cb3d8f7d`](https://shinjukustaition.com/wallet/cb3d8f7d/shinjuku-wallet.mjs) | `cb3d8f7da30834d0d6bb95942a06afe07b394be9ad6f48bc19fff3718d4a05cc` | 9,504,181 | [`29a6a9c7`](https://shinjukustaition.com/proof-tools/29a6a9c7/SHA256SUMS) | `29a6a9c77ae04a76abf29670f580759df450e7e393e803d7756f21beabbf4838` | 30 (191,114,154 bytes) |
| 2026-11-11 (candidate, npm `next`) | [`bf8c2b52`](https://shinjukustaition.com/wallet/bf8c2b52/shinjuku-wallet.mjs) | `bf8c2b5242ddeb14e6f291ce51ae98d257b1f0cc85d920e85273d97b26d0e1e7` | 9,645,966 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-11 (stable until 2026-11-11, 0.3.210) | [`2b7c138c`](https://shinjukustaition.com/wallet/2b7c138c/shinjuku-wallet.mjs) | `2b7c138c4c824705da41d7d40c276b95bd8d546a6f80c782fdc5b698c8946996` | 9,650,108 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-11 (candidate, npm `next`, 0.3.211) | [`16c37be1`](https://shinjukustaition.com/wallet/16c37be1/shinjuku-wallet.mjs) | `16c37be1941f1e83a98ce3c15d4bd9bdb3528c5916f0d5aa7f6b3b0d2eeaa579` | 9,662,400 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-11 (candidate, npm `next`, 0.3.212) | [`2dd06d0d`](https://shinjukustaition.com/wallet/2dd06d0d/shinjuku-wallet.mjs) | `2dd06d0d1f1482e159084ac58482cb1a9f1a7d605d73cc74b291678481650edd` | 9,664,309 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-11 (candidate, npm `next`, 0.3.213) | [`451d8fb8`](https://shinjukustaition.com/wallet/451d8fb8/shinjuku-wallet.mjs) | `451d8fb860e4006d553a2b5611ff5d022557e2b0d2ec9a7c52be5d935f2ba6d9` | 9,702,875 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-11 (candidate, npm `next`, 0.3.214) | [`0356e4bf`](https://shinjukustaition.com/wallet/0356e4bf/shinjuku-wallet.mjs) | `0356e4bfd5a34def081801c4b51462cf718c217f411f400479e0e4b9c82eb130` | 9,715,960 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-11 (candidate, npm `next`, 0.3.215) | [`167ac278`](https://shinjukustaition.com/wallet/167ac278/shinjuku-wallet.mjs) | `167ac2788a26bee55b1042f37570ce152e7748aaa35675f831057c2e0975e86b` | 9,766,852 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-11 (candidate, npm `next`, 0.3.216) | [`11be1dd0`](https://shinjukustaition.com/wallet/11be1dd0/shinjuku-wallet.mjs) | `11be1dd024a789d9353884cbe72295cf14a0f70fa09e026f060b6d259f396e26` | 10,198,212 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-11 (stable until 2026-11-11, 0.3.217) | [`80851766`](https://shinjukustaition.com/wallet/80851766/shinjuku-wallet.mjs) | `808517662304749b5963afa0417a3bc175db75431d3793f73e64378abf7b3f13` | 10,206,582 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-11 (stable until 2026-11-23, 0.3.218) | [`947a6309`](https://shinjukustaition.com/wallet/947a6309/shinjuku-wallet.mjs) | `947a63099768d243c5d5c8e6cf59d0ca363c213f1e35da7860019e5ccdbb955e` | 10,214,358 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-12 (candidate, npm `next`, 0.3.219) | [`54382051`](https://shinjukustaition.com/wallet/54382051/shinjuku-wallet.mjs) | `5438205146b31ec0abaa67ff284ba82a2147b42368e57613a0f43cf12de67397` | 10,287,879 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-12 (candidate, npm `next`, 0.3.220) | [`a910db1e`](https://shinjukustaition.com/wallet/a910db1e/shinjuku-wallet.mjs) | `a910db1e1c876a207fdc040c809315913121206f32723a9d87192c8a75a7823c` | 10,294,711 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-12 (candidate, npm `next`, 0.3.221) | [`52c86335`](https://shinjukustaition.com/wallet/52c86335/shinjuku-wallet.mjs) | `52c863352dfca86ebd1266a905c55445c48cadc8b53b77d349725fd5062a2a62` | 10,298,934 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-12 (candidate, npm `next`, 0.3.222) | [`a2402ed7`](https://shinjukustaition.com/wallet/a2402ed7/shinjuku-wallet.mjs) | `a2402ed74f220f3e905e948b89b40c954b82b7dfe205a190256513a3b530976a` | 10,301,256 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-12 (candidate, npm `next`, 0.3.223) | [`91d53b34`](https://shinjukustaition.com/wallet/91d53b34/shinjuku-wallet.mjs) | `91d53b343519d56d1c1dc52e5418d8647f07822009ba8e42db9e3f1007660353` | 10,306,995 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-12 (candidate, npm `next`, 0.3.224) | [`1d84992b`](https://shinjukustaition.com/wallet/1d84992b/shinjuku-wallet.mjs) | `1d84992b84ede1559b296b31a0d0a67d0551a6dfb14a97830b10f019a71147a4` | 10,309,158 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-12 (candidate, npm `next`, 0.3.225) | [`2b4f7b51`](https://shinjukustaition.com/wallet/2b4f7b51/shinjuku-wallet.mjs) | `2b4f7b515193776162ffe330459c1be523d10c064f6da6d8d73cfb56581b4906` | 10,323,486 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-12 (candidate, npm `next`, 0.3.226) | [`70964256`](https://shinjukustaition.com/wallet/70964256/shinjuku-wallet.mjs) | `7096425674f5aabb225d920e2ca4d3dec6156dd90fe971676378d40b0ff7b9e0` | 10,327,140 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-12 (candidate, npm `next`, 0.3.227) | [`da51910f`](https://shinjukustaition.com/wallet/da51910f/shinjuku-wallet.mjs) | `da51910f9662ac1312087266c49458984d8652f64293bb925caa7b3d3ec38572` | 10,360,573 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-12 (candidate, npm `next`, 0.3.228) | [`d05836aa`](https://shinjukustaition.com/wallet/d05836aa/shinjuku-wallet.mjs) | `d05836aadc125852fc8e8753e062e73a432bad67f57f843b5492907318d72a18` | 10,368,741 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-13 (candidate, npm `next`, 0.3.229) | [`d1859cda`](https://shinjukustaition.com/wallet/d1859cda/shinjuku-wallet.mjs) | `d1859cdae27b3112ecce9c30b41b832a39f01811e03dfb37270eb692e5ddbce2` | 10,368,772 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-13 (candidate, npm `next`, 0.3.230) | [`2fc5d766`](https://shinjukustaition.com/wallet/2fc5d766/shinjuku-wallet.mjs) | `2fc5d76655c3647dc53aa68ae46db4a45cc69964f6f514a089e0ce253e7f70bc` | 10,371,626 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-13 (candidate, npm `next`, 0.3.231) | [`85d42668`](https://shinjukustaition.com/wallet/85d42668/shinjuku-wallet.mjs) | `85d42668d914c75fb1ebb54ae6a2f3915963bd346b4221aef2bbb4bbc6ac7837` | 10,387,804 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-16 (candidate, npm `next`, 0.3.232) | [`2f7cb807`](https://shinjukustaition.com/wallet/2f7cb807/shinjuku-wallet.mjs) | `2f7cb80719d593daf7009d1fd201163bf0e178bf71da9f2982f540cb88bef93c` | 10,397,692 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-17 (candidate, npm `next`, 0.3.233) | [`f57e91f4`](https://shinjukustaition.com/wallet/f57e91f4/shinjuku-wallet.mjs) | `f57e91f4ac8dd91b7c88bf7d1f12b403aeced0b1af85461b7c72baebda923fee` | 10,431,768 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-17 (candidate, npm `next`, 0.3.234) | [`a58340f4`](https://shinjukustaition.com/wallet/a58340f4/shinjuku-wallet.mjs) | `a58340f4851a631086255680831eba498530769d1468b0add3478959b264ec15` | 10,510,312 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-17 (candidate, npm `next`, 0.3.235) | [`fb00d7e7`](https://shinjukustaition.com/wallet/fb00d7e7/shinjuku-wallet.mjs) | `fb00d7e7c7adfd309912987afd9b4e4e521126a34be1976c8a9f93ebcb456992` | 10,519,290 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-17 (candidate, npm `next`, 0.3.236) | [`4cb5e7f6`](https://shinjukustaition.com/wallet/4cb5e7f6/shinjuku-wallet.mjs) | `4cb5e7f6ef5f0fc90fc57ac00e84b53dc965098c8904b9321c824a1d1f909489` | 10,530,582 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-17 (candidate, npm `next`, 0.3.237) | [`11630ede`](https://shinjukustaition.com/wallet/11630ede/shinjuku-wallet.mjs) | `11630ede58740a08c09a981cfccccb4155903ebe4f3b731734d68f0980140f98` | 10,520,904 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-17 (candidate, npm `next`, 0.3.238) | [`a3799770`](https://shinjukustaition.com/wallet/a3799770/shinjuku-wallet.mjs) | `a379977092fbc92d85f926e1bdd21e48119525ade577380e1f49786b829c3df9` | 10,543,849 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-17 (candidate, npm `next`, 0.3.239) | [`dd60a30f`](https://shinjukustaition.com/wallet/dd60a30f/shinjuku-wallet.mjs) | `dd60a30f807d02b8173861757e05e0854dd9715f4d3b70c023b9195b82ea236b` | 10,564,737 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-17 (candidate, npm `next`, 0.3.240) | [`c3499a14`](https://shinjukustaition.com/wallet/c3499a14/shinjuku-wallet.mjs) | `c3499a14d6d19dfc5ebdb191797c2e342d5221c731e7d45042375c8797f77122` | 10,585,284 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-17 (candidate, npm `next`, 0.3.241) | [`c2684fe1`](https://shinjukustaition.com/wallet/c2684fe1/shinjuku-wallet.mjs) | `c2684fe19752934e1929cfda02af086706f98bcea3b3281b787e74e3e55f6d2d` | 10,590,249 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-18 (candidate, npm `next`, 0.3.242) | [`e75bcabc`](https://shinjukustaition.com/wallet/e75bcabc/shinjuku-wallet.mjs) | `e75bcabc935518f276b000262314eec05e31939e7d62e362288f3d8bd74dbcd5` | 10,627,653 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-18 (candidate, npm `next`, 0.3.243) | [`fa78a728`](https://shinjukustaition.com/wallet/fa78a728/shinjuku-wallet.mjs) | `fa78a728de104369568a1fbed2604b1b67e8eea4208a8509a0594da9aef29076` | 10,635,223 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-19 (candidate, npm `next`, 0.3.244) | [`a623fa88`](https://shinjukustaition.com/wallet/a623fa88/shinjuku-wallet.mjs) | `a623fa88c6e6722cc7bfb502dcc6e74cb6c77a55a0f3dc44aad792c634422136` | 10,738,551 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-19 (candidate, npm `next`, 0.3.245) | [`094e863b`](https://shinjukustaition.com/wallet/094e863b/shinjuku-wallet.mjs) | `094e863bd00d1edeb0581990a5bd4693179c3c3ee380432452d687ab033bdf86` | 10,758,175 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-19 (candidate, npm `next`, 0.3.246) | [`e6713b6a`](https://shinjukustaition.com/wallet/e6713b6a/shinjuku-wallet.mjs) | `e6713b6aec41d26eb5320d4a7dea93eb4bc9277c734d9a133f189344dd2f7707` | 10,760,059 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-19 (candidate, npm `next`, 0.3.247) | [`9407457d`](https://shinjukustaition.com/wallet/9407457d/shinjuku-wallet.mjs) | `9407457d616737f1d77347d18f9a23090e46d3a48ff11cf2665fe70af4a68af1` | 10,789,161 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-19 (candidate, npm `next`, 0.3.248) | [`4bd16a47`](https://shinjukustaition.com/wallet/4bd16a47/shinjuku-wallet.mjs) | `4bd16a47a71602848c6d280510fef4c2d0294dd4b38127ce6e400e0bcac5723c` | 10,855,757 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-19 (candidate, npm `next`, 0.3.249) | [`9786bd45`](https://shinjukustaition.com/wallet/9786bd45/shinjuku-wallet.mjs) | `9786bd452ce1e842cd1ae34ad49a3ef14503a924b938c15074786465fce2f4f6` | 10,858,200 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-19 (candidate, npm `next`, 0.3.250) | [`4fa25c69`](https://shinjukustaition.com/wallet/4fa25c69/shinjuku-wallet.mjs) | `4fa25c693c863180704091d99307e6a0e2fb4d927c58784cdb7188a28bc81d76` | 10,861,624 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-19 (candidate, npm `next`, 0.3.251) | [`3d051c04`](https://shinjukustaition.com/wallet/3d051c04/shinjuku-wallet.mjs) | `3d051c043e06eaebf8444583ced47d2eaa87b070dab0db2bc92665553aeb3c50` | 10,865,570 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-19 (candidate, npm `next`, 0.3.252) | [`458a3a7a`](https://shinjukustaition.com/wallet/458a3a7a/shinjuku-wallet.mjs) | `458a3a7a8f9a45c34206796c14224b8dde4088c981eb817a9763b0040ca00f9b` | 10,870,453 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-19 (candidate, npm `next`, 0.3.253) | [`0593a173`](https://shinjukustaition.com/wallet/0593a173/shinjuku-wallet.mjs) | `0593a1731586d3389be05986bbeb6c5c9168ae0cea661417e7db211fb1d3ac82` | 10,871,936 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-20 (candidate, npm `next`, 0.3.254) | [`a1a6fcee`](https://shinjukustaition.com/wallet/a1a6fcee/shinjuku-wallet.mjs) | `a1a6fceeff167022d55c4b58f90dabe79565d545ea52e48fd73fa04c890534f6` | 10,875,671 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-20 (candidate, npm `next`, 0.3.255) | [`82657f55`](https://shinjukustaition.com/wallet/82657f55/shinjuku-wallet.mjs) | `82657f55e376e4d0998bbd34b3ac591bbddaa0ced57505f7f9f499c92e2b36f1` | 10,887,357 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-20 (candidate, npm `next`, 0.3.256) | [`1cc2d8ae`](https://shinjukustaition.com/wallet/1cc2d8ae/shinjuku-wallet.mjs) | `1cc2d8aed42c6841307e23300559b6d15e6e7d988248a656aaa727418bcff9b7` | 10,913,569 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-20 (candidate, npm `next`, 0.3.257) | [`e9ba9acf`](https://shinjukustaition.com/wallet/e9ba9acf/shinjuku-wallet.mjs) | `e9ba9acfdfff96248fb80f8c6567fb53429cd5cf4b3ff8d4ca037fdf445d059f` | 10,914,826 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-20 (candidate, npm `next`, 0.3.258) | [`61e6f19a`](https://shinjukustaition.com/wallet/61e6f19a/shinjuku-wallet.mjs) | `61e6f19aa363225262129cd83f18bf19ead5844bc6262654abb21f09157e36db` | 10,915,953 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-20 (candidate, npm `next`, 0.3.259) | [`f1f7b800`](https://shinjukustaition.com/wallet/f1f7b800/shinjuku-wallet.mjs) | `f1f7b800c107645a0b7e6982b4cffb0a7a9d1c8425cbeed495e86fef384bf6bf` | 10,916,690 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-20 (candidate, npm `next`, 0.3.260) | [`781a00e3`](https://shinjukustaition.com/wallet/781a00e3/shinjuku-wallet.mjs) | `781a00e3099283987fb798c91b9600a6e54b8c859496bbad66ff960ef89c3666` | 10,926,633 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-20 (candidate, npm `next`, 0.3.261) | [`39d6b422`](https://shinjukustaition.com/wallet/39d6b422/shinjuku-wallet.mjs) | `39d6b422eb0a522ea0d186f6691023e20400b095a111adc531628cbd8362fd48` | 10,925,806 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-20 (candidate, npm `next`, 0.3.262) | [`0080fe83`](https://shinjukustaition.com/wallet/0080fe83/shinjuku-wallet.mjs) | `0080fe831acbaab945c470e5ad7b5f643e78f7c5aa8e46bda67996721d98a2de` | 10,933,426 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-20 (candidate, npm `next`, 0.3.263) | [`31a97eaf`](https://shinjukustaition.com/wallet/31a97eaf/shinjuku-wallet.mjs) | `31a97eafc346c7bec1bdfbcdd51cb2c41a4de0c015b9ffe218161c4c10f7f94c` | 10,939,306 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-20 (candidate, npm `next`, 0.3.264) | [`ff45170b`](https://shinjukustaition.com/wallet/ff45170b/shinjuku-wallet.mjs) | `ff45170b7c0ae35cb0fe521742f7a6ecdd377ef439a3f0883b1d537a007f825b` | 10,960,773 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-20 (candidate, npm `next`, 0.3.265) | [`01fc3dba`](https://shinjukustaition.com/wallet/01fc3dba/shinjuku-wallet.mjs) | `01fc3dbad06e9586ce22c530a9ab59af95926f0dd3d9a7ad78ed67f4e470e616` | 10,962,419 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-22 (stable until 2026-11-24, 0.3.266) | [`ef26aca4`](https://shinjukustaition.com/wallet/ef26aca4/shinjuku-wallet.mjs) | `ef26aca415401a6c4c3fcfe00224e7f4f3276629d5449e953336bba00c9a117b` | 11,152,549 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-23 (candidate, npm `next`, 0.3.267) | [`1fe9065b`](https://shinjukustaition.com/wallet/1fe9065b/shinjuku-wallet.mjs) | `1fe9065bd82e1cc662aae06a4825784e203b69384050389936bb59c5b92ed442` | 11,297,153 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-24 (candidate, npm `next`, 0.3.268) | [`e1c009a7`](https://shinjukustaition.com/wallet/e1c009a7/shinjuku-wallet.mjs) | `e1c009a760aecad1f13e0ffbf3259402f3f9338c48db4bc4c6dcc72c9f04ca84` | 11,299,596 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-24 (stable until 2026-11-24, 0.3.269) | [`5ad25174`](https://shinjukustaition.com/wallet/5ad25174/shinjuku-wallet.mjs) | `5ad2517420dc00246bad058e4775d3118307a75ae30c4851650e4fb09bc43ae0` | 11,628,227 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-24 (stable until 2026-11-26, 0.3.270) | [`c1161b8c`](https://shinjukustaition.com/wallet/c1161b8c/shinjuku-wallet.mjs) | `c1161b8c3b5d112e80d7631bd529452db6d77e6e9731ab63fd547d4aee363cd7` | 11,653,401 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-25 (candidate, npm `next`, 0.3.272) | [`abf4c0b7`](https://shinjukustaition.com/wallet/abf4c0b7/shinjuku-wallet.mjs) | `abf4c0b7bcbd29d409187c6bfef43ecb641fab5c48bcf24b688b8df06fe7d9c3` | 11,733,371 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-25 (candidate, npm `next`, 0.3.273) | [`e1e76821`](https://shinjukustaition.com/wallet/e1e76821/shinjuku-wallet.mjs) | `e1e768214320b62a0cd2f7711386c5f06f56d4f8cf028e1869a49a7a66e7e27f` | 11,772,347 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-25 (candidate, npm `next`, 0.3.274) | [`f1f34fc3`](https://shinjukustaition.com/wallet/f1f34fc3/shinjuku-wallet.mjs) | `f1f34fc325048733425d8b5b6e8a99e41cc9d30164a7b0d926e7d46728fbc324` | 11,773,851 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-25 (candidate, npm `next`, 0.3.275) | [`4b450601`](https://shinjukustaition.com/wallet/4b450601/shinjuku-wallet.mjs) | `4b450601eccbc9c0d0bc55c3717ba31dbfe224eb8d33e637736231d95d71e680` | 11,779,884 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-25 (candidate, npm `next`, 0.3.276) | [`e60d4b59`](https://shinjukustaition.com/wallet/e60d4b59/shinjuku-wallet.mjs) | `e60d4b59a1c0da16e6b64d0960e19694df66ded8d15600323713db5ba6b1724f` | 11,788,230 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-26 (candidate, npm `next`, 0.3.277) | [`1c5f6806`](https://shinjukustaition.com/wallet/1c5f6806/shinjuku-wallet.mjs) | `1c5f6806bbeac07b87f85d83c1fa8ae3e526e08bddd56e7dee4671c019076327` | 11,789,671 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-26 (candidate, npm `next`, 0.3.278) | [`34c90c6e`](https://shinjukustaition.com/wallet/34c90c6e/shinjuku-wallet.mjs) | `34c90c6e078dd37f5baa26550c9f8ba234ad22d3cf9a8191416619a68cafd340` | 11,788,702 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-26 (candidate, npm `next`, 0.3.279) | [`098781a4`](https://shinjukustaition.com/wallet/098781a4/shinjuku-wallet.mjs) | `098781a4be388e45eefd7c3570f652545f51c8419d7c32cd8c8f924a06f4ef11` | 11,795,430 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-26 (candidate, npm `next`, 0.3.280) | [`976640e2`](https://shinjukustaition.com/wallet/976640e2/shinjuku-wallet.mjs) | `976640e290e749952b8f0c401b0b4a9584e0402943fc6ef43ce843555a114e9b` | 11,798,736 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-26 (stable until 2026-12-01, 0.3.281) | [`8d5479bf`](https://shinjukustaition.com/wallet/8d5479bf/shinjuku-wallet.mjs) | `8d5479bf555230e3166f81dbd0590af3cc580ce7994e09680675ab7ce2f4620f` | 11,807,783 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-26 (candidate, npm `next`, 0.3.282) | [`0aff7421`](https://shinjukustaition.com/wallet/0aff7421/shinjuku-wallet.mjs) | `0aff742174d1233ae386fdbe812af7b769ed8242def0f5fe451fe7dea91aa01c` | 11,900,680 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-26 (candidate, npm `next`, 0.3.283) | [`7e92f703`](https://shinjukustaition.com/wallet/7e92f703/shinjuku-wallet.mjs) | `7e92f703d2ebdf99b7442ed98b6d9872f66b19a94c6db077baae411d17f70a53` | 11,929,357 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-26 (candidate, npm `next`, 0.3.284) | [`5b88e293`](https://shinjukustaition.com/wallet/5b88e293/shinjuku-wallet.mjs) | `5b88e293540489ccb3ae2b836562ca87b1b47b78da7e921a2d605c2377a816ca` | 11,932,290 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-27 (candidate, npm `next`, 0.3.285) | [`5084aaeb`](https://shinjukustaition.com/wallet/5084aaeb/shinjuku-wallet.mjs) | `5084aaeb0e05b56a49714395ac13195fe406b6c8eefb872ed97c725472f4ca8e` | 11,942,327 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-27 (candidate, npm `next`, 0.3.286) | [`018a63c2`](https://shinjukustaition.com/wallet/018a63c2/shinjuku-wallet.mjs) | `018a63c2ff3fad34a1f070069b67a7a9dc52b2b5fc55b4fda838115a938fe5cc` | 11,946,500 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-27 (candidate, npm `next`, 0.3.287) | [`229d3ba6`](https://shinjukustaition.com/wallet/229d3ba6/shinjuku-wallet.mjs) | `229d3ba67d5d6b4247f320a8e87e0203e93ffdbc63ed0dec5e9304bd82052370` | 11,954,781 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-27 (candidate, npm `next`, 0.3.288) | [`94cb1313`](https://shinjukustaition.com/wallet/94cb1313/shinjuku-wallet.mjs) | `94cb1313231d123494314bb93b4a314d96916bb5ef4532dc5eff8e87af512ddf` | 11,984,281 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-27 (candidate, npm `next`, 0.3.289) | [`2485b0b9`](https://shinjukustaition.com/wallet/2485b0b9/shinjuku-wallet.mjs) | `2485b0b97c7079fd9a067050a9a61517deb34012044bd9521eee0d9b55f32901` | 12,060,705 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-27 (candidate, npm `next`, 0.3.290) | [`cc9a761a`](https://shinjukustaition.com/wallet/cc9a761a/shinjuku-wallet.mjs) | `cc9a761abad6d09101b1da5ae58c2d53679e81077d7393da55372107a5970e7e` | 12,377,152 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-27 (candidate, npm `next`, 0.3.291) | [`ab25dddd`](https://shinjukustaition.com/wallet/ab25dddd/shinjuku-wallet.mjs) | `ab25ddddbb6928b07107f087780e81a8de151a8a3a8714136801271215701196` | 12,384,703 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-27 (candidate, npm `next`, 0.3.292) | [`81158740`](https://shinjukustaition.com/wallet/81158740/shinjuku-wallet.mjs) | `811587403b7b21af2e70e38e4607b6f29e4905291801945bfc3f55bd2ef09d7d` | 12,394,488 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-27 (candidate, npm `next`, 0.3.293) | [`cb01aec6`](https://shinjukustaition.com/wallet/cb01aec6/shinjuku-wallet.mjs) | `cb01aec660852b4ac45431d14aceea97e324f47de81df7d7cc9beb1ec9e14137` | 12,424,849 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-27 (candidate, npm `next`, 0.3.294) | [`408a7067`](https://shinjukustaition.com/wallet/408a7067/shinjuku-wallet.mjs) | `408a70671a22aebab46e6b5fcac03d39ee9fc7a59bb8c0b537727c9acd63a699` | 12,432,384 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-28 (candidate, npm `next`, 0.3.295) | [`d8205844`](https://shinjukustaition.com/wallet/d8205844/shinjuku-wallet.mjs) | `d8205844354aaf17336bed58295aa2bcb803a1cf5adcfa87f5517605745b1469` | 12,561,736 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-28 (candidate, npm `next`, 0.3.296) | [`b64705ea`](https://shinjukustaition.com/wallet/b64705ea/shinjuku-wallet.mjs) | `b64705ea31de172770f1dea26ffc9d121c4ac79a8b003912fdd1c19435b324de` | 12,580,624 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-28 (candidate, npm `next`, 0.3.297) | [`a881fa61`](https://shinjukustaition.com/wallet/a881fa61/shinjuku-wallet.mjs) | `a881fa6116cd632a07c48f01026d5c7c73ac8ddc335f91e17ce5376ca3fce063` | 12,594,789 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-28 (candidate, npm `next`, 0.3.298) | [`e791c984`](https://shinjukustaition.com/wallet/e791c984/shinjuku-wallet.mjs) | `e791c98408cfa024b21c3f32145bd74959be66aeded4ec1b63b0d3bdf0b9978e` | 12,613,235 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-28 (candidate, npm `next`, 0.3.299) | [`db5c8a74`](https://shinjukustaition.com/wallet/db5c8a74/shinjuku-wallet.mjs) | `db5c8a74d6215627fd170b8b56cb247fc6eaabd320bc91e314b33358083b9f07` | 12,629,809 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-28 (candidate, npm `next`, 0.3.300) | [`f4212d55`](https://shinjukustaition.com/wallet/f4212d55/shinjuku-wallet.mjs) | `f4212d55e39cc6954bc7cf75c3a06a7f2841df819feb7b1a1e4e9d8204db7eb2` | 12,659,987 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-29 (candidate, npm `next`, 0.3.311) | [`a91f05b5`](https://shinjukustaition.com/wallet/a91f05b5/shinjuku-wallet.mjs) | `a91f05b5cb2ae5b930658fa40ed105a746267bf218aebf740ed1c172b973869f` | 12,884,158 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-30 (candidate, npm `next`, 0.3.312) | [`aefd3cbb`](https://shinjukustaition.com/wallet/aefd3cbb/shinjuku-wallet.mjs) | `aefd3cbbcbda10afab7783f58a45bf206f3812e36bfbac7f6c153e70edc2bd29` | 12,937,141 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-11-30 (candidate, npm `next`, 0.3.313) | [`323d6714`](https://shinjukustaition.com/wallet/323d6714/shinjuku-wallet.mjs) | `323d67140412c54d6cea9e75901002dfe4a9c0acf870f870955b74807f28c14a` | 12,980,476 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-12-01 (candidate, npm `next`, 0.3.314) | [`f8d6b93f`](https://shinjukustaition.com/wallet/f8d6b93f/shinjuku-wallet.mjs) | `f8d6b93f2684362fd944cc03a4c61f4df11767c1ebfcb16a65eb6f35a0ee1662` | 13,040,256 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-12-01 (candidate, npm `next`, 0.3.315) | [`8faff317`](https://shinjukustaition.com/wallet/8faff317/shinjuku-wallet.mjs) | `8faff317f49c3f00e6a8a6b0c23384100e62dc79ff6aac95bdfa749f85b20769` | 13,055,991 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-12-01 (candidate, npm `next`, 0.3.316) | [`94bd515c`](https://shinjukustaition.com/wallet/94bd515c/shinjuku-wallet.mjs) | `94bd515cac54eb8f3f72522b234def22a2f511993da5e49c2e5ae53028d77da9` | 13,078,459 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-12-01 (candidate, npm `next`, 0.3.317) | [`86c83e23`](https://shinjukustaition.com/wallet/86c83e23/shinjuku-wallet.mjs) | `86c83e23b5a024e25daaac4c635ddb2ea10e9594cf0e05f52b46bd0b5e5ef28c` | 13,082,610 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-12-01 (candidate, npm `next`, 0.3.319) | [`5ace8767`](https://shinjukustaition.com/wallet/5ace8767/shinjuku-wallet.mjs) | `5ace876727d7729b178460d30f7c618b1687d52083cb41decc1834a55047a063` | 13,100,843 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-12-01 (candidate, npm `next`, 0.3.320) | [`b3ed03d6`](https://shinjukustaition.com/wallet/b3ed03d6/shinjuku-wallet.mjs) | `b3ed03d6b1f0cdfee00ef23e88554b3d745b5ae21cedd0d26a81020442f326ee` | 13,126,958 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-12-01 (candidate, npm `next`, 0.3.321) | [`57e27ea4`](https://shinjukustaition.com/wallet/57e27ea4/shinjuku-wallet.mjs) | `57e27ea45633f45556bdad496b19538af260e14984bfeadacbd1545264e6bf11` | 13,153,387 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-12-01 (stable until 2026-12-02, 0.3.322) | [`ab8896af`](https://shinjukustaition.com/wallet/ab8896af/shinjuku-wallet.mjs) | `ab8896af063ec9795e1fcfcecaddd77afcdf949e0362b3aa2dd7f19ae654579d` | 13,179,905 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-12-01 (candidate, npm `next`, 0.3.323) | [`3d933751`](https://shinjukustaition.com/wallet/3d933751/shinjuku-wallet.mjs) | `3d9337519efee07ee110b31bec8f2a9839c2ca1ecf2edfaba0faf35384f73655` | 13,198,353 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-12-02 (stable until 2026-12-04, 0.3.324) | [`678b3514`](https://shinjukustaition.com/wallet/678b3514/shinjuku-wallet.mjs) | `678b3514c3831275db893a5629dae2c077516e1746e960dee1656e6488a1e311` | 13,220,056 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-12-02 (candidate, npm `next`, 0.3.325) | [`4495f3b0`](https://shinjukustaition.com/wallet/4495f3b0/shinjuku-wallet.mjs) | `4495f3b0a9d7b01cb9c9fe91e4e06d152597d91bcbadea984d043dbccdcb9565` | 13,254,494 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-12-02 (candidate, npm `next`, 0.3.326) | [`bb5cc654`](https://shinjukustaition.com/wallet/bb5cc654/shinjuku-wallet.mjs) | `bb5cc654a52a7eb63745d2f4ab38a19995947e5db4f92b1958b4ae0818d6c821` | 13,351,033 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-12-02 (candidate, npm `next`, 0.3.327) | [`b4aff4e4`](https://shinjukustaition.com/wallet/b4aff4e4/shinjuku-wallet.mjs) | `b4aff4e49e76629058d10eebc813fe0f962afc6ee5bb2e375b88b03236f5f546` | 13,376,493 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-12-02 (candidate, npm `next`, 0.3.328) | [`3f824062`](https://shinjukustaition.com/wallet/3f824062/shinjuku-wallet.mjs) | `3f82406217919425d56759e511701b0dd22e9b8334307907480798481cf78b49` | 13,471,765 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-12-02 (candidate, npm `next`, 0.3.329) | [`0e324d89`](https://shinjukustaition.com/wallet/0e324d89/shinjuku-wallet.mjs) | `0e324d89c61d6966a8a9ee33212b3402bd6302fb6f40dc8f6fcacf508085b371` | 13,491,484 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-12-03 (candidate, npm `next`, 0.3.330) | [`b4125391`](https://shinjukustaition.com/wallet/b4125391/shinjuku-wallet.mjs) | `b41253919889ef9ae4504494fee0ac51f172511cbb6965576c5e7e8cd477f90b` | 13,506,683 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-12-03 (candidate, npm `next`, 0.3.331) | [`42542314`](https://shinjukustaition.com/wallet/42542314/shinjuku-wallet.mjs) | `42542314c8ae0ade5f6529a288e47c6834c6891e280f70fbbbc24a2b996e7510` | 13,521,622 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-12-03 (candidate, npm `next`, 0.3.332) | [`5e5df248`](https://shinjukustaition.com/wallet/5e5df248/shinjuku-wallet.mjs) | `5e5df248c24c9ab4bed1d1e135fad9e8cba8a20e963f5594d41e33e3d81b7069` | 13,545,861 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-12-03 (candidate, npm `next`, 0.3.333) | [`f5f772ac`](https://shinjukustaition.com/wallet/f5f772ac/shinjuku-wallet.mjs) | `f5f772ac2752fdc852865b7e49f22316b3d9b9618faff3cac5a717a224b95121` | 13,559,190 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-12-03 (candidate, npm `next`, 0.3.334) | [`a62c6154`](https://shinjukustaition.com/wallet/a62c6154/shinjuku-wallet.mjs) | `a62c6154cf358394ee3a501e4c3ff46fdddf2e0c41371aa3c8b577be2675cd05` | 13,563,658 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-12-03 (stable until 2026-12-14, 0.3.335) | [`c9fef54e`](https://shinjukustaition.com/wallet/c9fef54e/shinjuku-wallet.mjs) | `c9fef54ec82d0a469a96e4605f8272aaad4fee9f67a3779c2ca544fe8f7abdcc` | 13,596,276 | [`ce2b7def`](https://shinjukustaition.com/proof-tools/ce2b7def/SHA256SUMS) | `ce2b7def940c93ff2436b876aad1b2a2f1447f06f78355dad4f594111d118ff6` | 36 (205,457,689 bytes) |
| 2026-12-04 (candidate, npm `next`, 0.3.336) | [`2ad7e71d`](https://shinjukustaition.com/wallet/2ad7e71d/shinjuku-wallet.mjs) | `2ad7e71d6d2a264328a0a9667684c7af4ebe3924a3aa74f0b00411cf7d4a3261` | 13,604,464 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-04 (candidate, npm `next`, 0.3.337) | [`9a915ef9`](https://shinjukustaition.com/wallet/9a915ef9/shinjuku-wallet.mjs) | `9a915ef9838be451b1aae70c604ce59af53ef2bda970db812cf213b4805f7403` | 13,606,698 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-04 (candidate, npm `next`, 0.3.338) | [`2c040042`](https://shinjukustaition.com/wallet/2c040042/shinjuku-wallet.mjs) | `2c04004240d76da6bd0614038316750bd4560c792afcdc11fcdfea4fa585d2b0` | 13,641,453 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-05 (candidate, npm `next`, 0.3.339) | [`26ace9bc`](https://shinjukustaition.com/wallet/26ace9bc/shinjuku-wallet.mjs) | `26ace9bc2a37502cc167a42b3b30e01709f1fe3d91a7c913629aad584ae21e91` | 13,667,675 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-05 (candidate, npm `next`, 0.3.340) | [`db354c52`](https://shinjukustaition.com/wallet/db354c52/shinjuku-wallet.mjs) | `db354c527df628c8a046b0737b8c500014f0e70f82f803468b537bf0cb312fe4` | 13,696,398 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-05 (candidate, npm `next`, 0.3.341) | [`a9a0321c`](https://shinjukustaition.com/wallet/a9a0321c/shinjuku-wallet.mjs) | `a9a0321ccae3bc09c2656976f309d7e5df3689e786bf0b07edb4659fe12b15ab` | 13,736,475 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-05 (candidate, npm `next`, 0.3.342) | [`5975cb5c`](https://shinjukustaition.com/wallet/5975cb5c/shinjuku-wallet.mjs) | `5975cb5cc49ded48dd4bd52e732d0fce31de4f1bdf49551e2ef5a201b08c6e9a` | 13,752,538 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-05 (candidate, npm `next`, 0.3.343) | [`3e136599`](https://shinjukustaition.com/wallet/3e136599/shinjuku-wallet.mjs) | `3e136599491801f845924629f59fc4f382578c21a14294718dfecc0eb1c31cc1` | 13,764,658 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-06 (candidate, npm `next`, 0.3.344) | [`4d192d3f`](https://shinjukustaition.com/wallet/4d192d3f/shinjuku-wallet.mjs) | `4d192d3fbc07dd2fc13d7ff7ca22d1c0964982628028f54f7b302deb8fda7b27` | 13,787,902 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-06 (candidate, npm `next`, 0.3.345) | [`70f1d4dd`](https://shinjukustaition.com/wallet/70f1d4dd/shinjuku-wallet.mjs) | `70f1d4dd4e9175b9189d769827bd2c49b148c55a9751a36aa1b401448118d422` | 13,813,619 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-07 (candidate, npm `next`, 0.3.346) | [`39ec580f`](https://shinjukustaition.com/wallet/39ec580f/shinjuku-wallet.mjs) | `39ec580fe5574cea2cd8516f4aef8840f3f5d45b16dfd1f91ffb5e602cb507db` | 13,829,270 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-07 (candidate, npm `next`, 0.3.347) | [`1b6b1910`](https://shinjukustaition.com/wallet/1b6b1910/shinjuku-wallet.mjs) | `1b6b1910a0db4f2ec94deea0fee41eb47b79d9eaacb2925c967b2d9f95c93fa0` | 13,860,524 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-08 (candidate, npm `next`, 0.3.348) | [`d948127a`](https://shinjukustaition.com/wallet/d948127a/shinjuku-wallet.mjs) | `d948127a1988d7b163046c8f50b4f8c07fab5abaca5a8c5726b1b471bee2062b` | 13,872,054 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-10 (candidate, npm `next`, 0.3.349) | [`752625b6`](https://shinjukustaition.com/wallet/752625b6/shinjuku-wallet.mjs) | `752625b6a015102b0ebe6db44c682f0a42431a770a28a00a1858b23629425944` | 13,885,060 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-10 (candidate, npm `next`, 0.3.350) | [`1fb23192`](https://shinjukustaition.com/wallet/1fb23192/shinjuku-wallet.mjs) | `1fb23192be2b79f7ef35814708bdd73367689a8a760b892fb5eee35f428ec64a` | 13,919,883 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-10 (candidate, npm `next`, 0.3.351) | [`acba5698`](https://shinjukustaition.com/wallet/acba5698/shinjuku-wallet.mjs) | `acba5698a8752fe6dfc7e12c5bb38e81be5887623788ea796d23fe02caca770c` | 13,922,855 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-10 (candidate, npm `next`, 0.3.352) | [`b5cd282f`](https://shinjukustaition.com/wallet/b5cd282f/shinjuku-wallet.mjs) | `b5cd282f471483271f99492e24383bae316028ea679dcc15f9f68c10f27caa13` | 13,959,518 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-11 (candidate, npm `next`, 0.3.353) | [`6bdcfacd`](https://shinjukustaition.com/wallet/6bdcfacd/shinjuku-wallet.mjs) | `6bdcfacdc1c7c4c9164e98ed7342014da7c772c8c9a4b5ab6904c65d9c3fed99` | 13,974,560 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-11 (candidate, npm `next`, 0.3.354) | [`d73fcd4e`](https://shinjukustaition.com/wallet/d73fcd4e/shinjuku-wallet.mjs) | `d73fcd4e91d000454baaffdb96e6e03f3b916254adeca78cc89cfaa0ee02daf5` | 13,983,041 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-12 (candidate, npm `next`, 0.3.355) | [`1052d381`](https://shinjukustaition.com/wallet/1052d381/shinjuku-wallet.mjs) | `1052d381bf846d7dd909d894de0234c865eb1695800d577df83c45997ff8b4ee` | 14,006,752 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-12 (candidate, npm `next`, 0.3.356) | [`70296358`](https://shinjukustaition.com/wallet/70296358/shinjuku-wallet.mjs) | `702963588400afd39ac86856bebce88739c6c87a30cf75d675d2354842279519` | 14,010,036 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-13 (stable until 2026-12-16, 0.3.357) | [`7a2ec16e`](https://shinjukustaition.com/wallet/7a2ec16e/shinjuku-wallet.mjs) | `7a2ec16e6d60b80a721eb4ff35c35c89e8a602c380790117fcc0cc1903a6ecb5` | 14,036,770 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-14 (candidate, npm `next`, 0.3.358) | [`40601bc8`](https://shinjukustaition.com/wallet/40601bc8/shinjuku-wallet.mjs) | `40601bc8c3958adb36dd679424326e395ea02e2b05d066666171950d6f5e8722` | 14,089,588 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-15 (candidate, npm `next`, 0.3.359) | [`eb3d9ffc`](https://shinjukustaition.com/wallet/eb3d9ffc/shinjuku-wallet.mjs) | `eb3d9ffce0dd8c9f16d78456dd2bbe530f6e7d1d2b90ede788bf4a152153d452` | 14,106,844 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-15 (stable until 2026-12-16, 0.3.360) | [`f94e4f7c`](https://shinjukustaition.com/wallet/f94e4f7c/shinjuku-wallet.mjs) | `f94e4f7c9c5cfdb58b1d9d8bdbb166f3cea36961fba0dee0abc18012fc3151dc` | 14,111,960 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-16 (candidate, npm `next`, 0.3.361) | [`1bc0af36`](https://shinjukustaition.com/wallet/1bc0af36/shinjuku-wallet.mjs) | `1bc0af365825b251f340db5b4c71127d6b3456a7ae21b4e68639210a87ac28a7` | 13,274,073 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-16 (stable until 2026-12-16, 0.3.362) | [`b498351e`](https://shinjukustaition.com/wallet/b498351e/shinjuku-wallet.mjs) | `b498351e596ad1cc17d11e55802d5e5646a1292a127362464c818d947be9d035` | 13,279,944 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-16 (candidate, npm `next`, 0.3.363) | [`1e708ac8`](https://shinjukustaition.com/wallet/1e708ac8/shinjuku-wallet.mjs) | `1e708ac8839f08560c797e29c4b0d8dcaa1dd7ec182ecf3f1a5eb539d84b392a` | 13,299,109 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-16 (candidate, npm `next`, 0.3.364) | [`5e681fe4`](https://shinjukustaition.com/wallet/5e681fe4/shinjuku-wallet.mjs) | `5e681fe413029ad3ed6d11ecb9343914819c1d18b9cf9f579c96388e141b041b` | 13,300,180 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-16 (stable until 2026-12-18, 0.3.366) | [`3e996fbe`](https://shinjukustaition.com/wallet/3e996fbe/shinjuku-wallet.mjs) | `3e996fbe3346120fe7396abf91c77de77ee7a9ab2b9ba62b08365bd10daec4c8` | 13,285,686 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-17 (candidate, npm `next`, 0.3.367) | [`b930fd8b`](https://shinjukustaition.com/wallet/b930fd8b/shinjuku-wallet.mjs) | `b930fd8b5fc567a4e3cebfbb9a643c749a0d633bb0970ad148b72baf37e872d4` | 13,296,302 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-18 (stable until 2026-12-18, 0.3.368) | [`bc510a57`](https://shinjukustaition.com/wallet/bc510a57/shinjuku-wallet.mjs) | `bc510a57860261a3d69d5c5b8aeb3109a2cc2ca2e5e7c45aa902147ce492862e` | 13,307,190 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-18 (stable until 2026-12-22, 0.3.370) | [`617a6308`](https://shinjukustaition.com/wallet/617a6308/shinjuku-wallet.mjs) | `617a6308633e3497eb7e5a1849a3ebd0a7d67f196cdae4925a435202d8a95497` | 13,333,383 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-21 (candidate, npm `next`, 0.3.371) | [`edeff844`](https://shinjukustaition.com/wallet/edeff844/shinjuku-wallet.mjs) | `edeff844861124c8708752c12a280123136eec0a2de86e315ab8d8b94307162f` | 13,349,428 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-21 (candidate, npm `next`, 0.3.372) | [`d7d4c433`](https://shinjukustaition.com/wallet/d7d4c433/shinjuku-wallet.mjs) | `d7d4c4331bb52930e693d8ff0ae47aa75c0033b9c43423933d35b92a6a4777ac` | 13,135,583 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-21 (candidate, npm `next`, 0.3.373) | [`b60bfbc9`](https://shinjukustaition.com/wallet/b60bfbc9/shinjuku-wallet.mjs) | `b60bfbc9129ce7bfa0086e0912ddec63c58add3ba111a03e21b1e5ec9edde42f` | 13,136,441 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-21 (stable until 2026-12-22, 0.3.374) | [`af2b4602`](https://shinjukustaition.com/wallet/af2b4602/shinjuku-wallet.mjs) | `af2b4602edff90295297b3b83117e27485a17e3b5064f6e32639cf5f32621c9f` | 13,145,578 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-22 (candidate, npm `next`, 0.3.376) | [`2f444144`](https://shinjukustaition.com/wallet/2f444144/shinjuku-wallet.mjs) | `2f444144ffb7ccd753cde3760b428adef4347bffd6b69d59e2d23dee10866288` | 13,070,639 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-22 (candidate, npm `next`, 0.3.377) | [`16d86cb8`](https://shinjukustaition.com/wallet/16d86cb8/shinjuku-wallet.mjs) | `16d86cb80446cd0f8e7756e06748c8f72c793338eb1dee517f5b6bc489be2c5a` | 13,106,893 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-22 (stable until 2026-12-24, 0.3.378) | [`a01beef8`](https://shinjukustaition.com/wallet/a01beef8/shinjuku-wallet.mjs) | `a01beef8f39704b85006f07e7d80608481154cf5d3496438c0a60e7ca310b40a` | 13,111,263 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-24 (stable until 2026-12-24, 0.3.379) | [`abbcdf73`](https://shinjukustaition.com/wallet/abbcdf73/shinjuku-wallet.mjs) | `abbcdf73f096a5cd95deafabbbe560099bb9a5e9ce247313096dde3446d89b56` | 12,998,567 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-24 (stable until 2026-12-26, 0.3.380) | [`6b875d78`](https://shinjukustaition.com/wallet/6b875d78/shinjuku-wallet.mjs) | `6b875d780da561bd317733c76bcd926ae186d2a8648150ee95042a28e423cc42` | 13,004,675 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-25 (candidate, npm `next`, 0.3.381) | [`06ab8141`](https://shinjukustaition.com/wallet/06ab8141/shinjuku-wallet.mjs) | `06ab8141781d4f7cee55b8b9a69ef6e21f4ac0396cce84e0dd9de19ac24b20a6` | 13,039,226 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-26 (stable until 2026-12-29, 0.3.382) | [`4cd6d3c9`](https://shinjukustaition.com/wallet/4cd6d3c9/shinjuku-wallet.mjs) | `4cd6d3c90b3f90435e5a19f7332914531cc73c837112caa5ba56459f63ed3e64` | 13,047,309 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |
| 2026-12-28 (stable from 2026-12-29, npm `latest`, 0.3.383) | [`63ab76a0`](https://shinjukustaition.com/wallet/63ab76a0/shinjuku-wallet.mjs) | `63ab76a0eefb9afde6005a32aed9ff4e380c670d52b859ad82e616335963d20e` | 13,065,501 | [`f8ea3738`](https://shinjukustaition.com/proof-tools/f8ea3738/SHA256SUMS) | `f8ea3738903128152725ef9f6505c53fb61ff142734ba1a63b218915eb96a3c8` | 36 (205,459,679 bytes) |

Beside each wallet file, the website also serves `LICENSE.txt` (the
copyright notice), `THIRD_PARTY_NOTICES.txt` (the open-source licenses inside
the file), and `manifest.json` (the source commit and every bundled package).
The manifest's source commit names our private development repository. This
public repository publishes the hashes, not the source code. Every release is
reproducible: two independent builds (Windows and Linux) of that commit give
the same SHA-256, and our server refuses to start if the file it serves differs
from the pinned hash.

## Advanced: the wallet file without npm

You do not need this part: `shinjuku setup` does all of it. It is for a
machine without npm, or to get and check each file yourself.

The wallet needs Node.js 24.22.1 or later (or Node.js 22.23.4 or later) and nothing
else. The stable release is `63ab76a0`: put it in place of `<sha8>` below.

### 1. Download

```sh
curl -fsSLO https://shinjukustaition.com/wallet/<sha8>/shinjuku-wallet.mjs
```

On Windows, type `curl.exe`, not `curl` (in Windows PowerShell, `curl` is a
different command).

Over Tor, from our onion service (production):

```sh
curl --socks5-hostname 127.0.0.1:9050 -fsSLO \
  http://2kfhlfuyuwvhmibjrpxqsg4nrbcxasjgjq7kmnfzgfwzptkhhznz3dad.onion/wallet/<sha8>/shinjuku-wallet.mjs
```

### 2. Check the SHA-256

Compare the file with the hash in the Releases table above. Go on only when the check
prints `OK`. On any other result, delete the file and do not run it.

Linux:

```sh
echo "<sha256>  shinjuku-wallet.mjs" | sha256sum -c -
```

macOS:

```sh
echo "<sha256>  shinjuku-wallet.mjs" | shasum -a 256 -c -
```

Windows (PowerShell):

```powershell
if ((Get-FileHash .\shinjuku-wallet.mjs -Algorithm SHA256).Hash -eq "<sha256>") { "OK" } else { "MISMATCH" }
```

Windows (cmd.exe): `certutil -hashfile shinjuku-wallet.mjs SHA256` prints
the hash. It must equal the SHA-256 in the table.

A match proves that your copy is complete and equals the file whose hash we
published here. It does not prove who made the file.

### 3. Read the help

```sh
node shinjuku-wallet.mjs help
node shinjuku-wallet.mjs help init
```

`help <command>` prints a working example, every flag, and the next step.
Exit code 0 means done. Exit code 1 means the command ran and failed (one
line says why). Exit code 2 means the command line is wrong (it shows a
working example).

With the wallet file alone, these commands work: every `help` page, `init`,
`backup-export`, `backup-verify`, `restore`, `balance` (without
`--refresh`), and `limits`. The money commands also need
the proof tools (next section).

### 4. Get the proof tools

`add-funds`, `deposit`, `recover`, `balance --refresh`, `pay`, `buy-item`,
`unshield`, and `pocket reshield` need the proof tools of the
facilitator that you use: two manifests, the facilitator's public profile,
Linux x86-64 provers, and the signed proving parameters (36 files, about
205 MB: the Linux x64 set that `/api/wallet/release` lists under
`proofToolsV2`, today `f8ea3738`).

Each system has its own set of provers (`proofToolsV2` lists them by platform).

- **Linux:** run the steps below as written.
- **Windows (x64):** run `shinjuku setup`: it downloads and checks the Windows
  x64 set (`win32-x64`) and runs those provers itself, with no WSL.
- **macOS:** not supported. Use a Linux machine or a Linux container.

```sh
mkdir shinjuku-proof-tools && cd shinjuku-proof-tools
base=https://shinjukustaition.com/proof-tools/<sha8>
curl -fsSO "$base/SHA256SUMS"
echo "<sha256 of the file list>  SHA256SUMS" | sha256sum -c -
while read -r sum path; do mkdir -p "$(dirname "$path")"; curl -fsS -o "$path" "$base/$path"; done < SHA256SUMS
sha256sum -c --strict --quiet SHA256SUMS && echo ALL_OK
chmod +x bin/* house/bin/*
```

Go on only when the list check prints `OK` and the last check prints
`ALL_OK`. Then give the wallet:

- `--proof-tools shinjuku-proof-tools/proof-tools.json`
  (`--payer-proof-tools` for `unshield`),
- `--exit-proof-tools shinjuku-proof-tools/exit-proof-tools.json`,
- `--profile shinjuku-proof-tools/public-profile.json`.

The wallet checks the SHA-256 of each binary again before every run.

### 5. Use the wallet file

The full guide is the wallet's own help. The steps below follow it.

#### What you need

- Node.js 24.22.1 or later, or Node.js 22.23.4 or later. (The two `privacy-cash` commands need Node.js 24 and
  the Privacy Cash SDK, which the wallet file does not include.)
- The proof tools (previous section).
- A Solana RPC URL in a private file, `rpc.txt`. With `--tor`, use an RPC
  URL that has no API key in it: a keyed URL names its owner.
- A private folder for the wallet, and a passphrase of 8 or more characters.
- The public identities (program, pool, mint, network, facilitator): run
  `node shinjuku-wallet.mjs help`. Each release names its own facilitator.

```sh
export SHIELDED_WALLET_HOME=<a private folder>
export SHIELDED_WALLET_PASSPHRASE=<your passphrase>
W=shinjuku-wallet.mjs
```

Keep the same passphrase in `passphrase.txt` and your RPC URL in `rpc.txt`.

#### Hide your IP

Add `--tor` to any command. On Windows and on Linux x64 the wallet runs its own Tor in the background: you start
nothing. On Linux on another processor (arm64), run your own Tor with one line in its `torrc`:
`HTTPTunnelPort 127.0.0.1:9080 IsolateDestAddr`. The wallet checks that it
reaches the network through Tor before it sends any other request, and it
refuses any connection that does not go through the proxy.

#### 1. Create the wallet

```sh
node $W init --pool $POOL --network $NETWORK --asset $MINT \
  --binding carbon-shielded-exact/svm-v3 --backup-out recovery.txt
```

Caps are optional: by default there is no limit, and only the balance bounds
a payment. `init --max-payment` and `--max-cumulative` set caps in the
wallet file. `limits` shows them, and changes or removes them later
(`none` removes a cap):

```sh
node $W limits --pool $POOL
node $W limits --pool $POOL --max-payment none --max-cumulative none
```

`init` writes your recovery text (the seed and the Solana secret key) only
to the new `--backup-out` file, never to the screen. Copy that file to two
offline places, then delete it from this machine. Keep the
`solanaFeePayer` and `seedFingerprint` that `init` prints beside it.

#### 2. Back up (after every step that moves value)

```sh
node $W backup-export --pool $POOL --to /backups/01-created
node $W backup-verify --pool $POOL --backup-dir /backups/01-created
```

#### 3. Add funds privately

```sh
node $W help add-funds
```

`add-funds` runs every funding step in order and waits between them. It ends
with `ready` and your balance. Three routes:

- `exchange`: withdraw the exact amount from an exchange to the one-time
  address that the wallet prints. The exchange knows you, the amount, and
  the address.
- `changenow`: a fixed-rate ChangeNOW swap to the one-time address, paid
  with Monero (best), BTC, or ETH. ChangeNOW sees the amount and the
  address.
- `privacy-cash`: your own wallet pays into the Privacy Cash pool; at least
  24 hours and 10 other deposits later, Privacy Cash pays the one-time
  address. It takes about a day.

Never fund the one-time address from a wallet that you use elsewhere. That
transfer links you.

#### 4. Pay

```sh
node $W help pay
```

- A seller whose 402 offers `shielded-exact`: `pay` pays it from your
  shielded balance at the seller's price.
- Any other Solana x402 `exact` endpoint that takes USDC: `pay` pays it
  through Shinjuku (float pay). Your wallet pays us privately, price plus
  the fee, and we pay the seller from our float. `--maximum-atomic` must
  cover price plus fee. Nothing to fill or set up.
- A rerun with the same `--request-id` never pays twice.

A balance that came in by several deposits (for example 0.779 and 2.000
USDC) cannot pay 2.001 USDC in one payment, although the total covers it.
`node $W help` names the command that readies such a balance for one
payment: nothing leaves the pool, and our relayer pays every fee. After it,
wait for the next pool anchor (usually within a minute), then pay.

#### 5. Check your balance and withdraw

```sh
node $W help balance
node $W help unshield
```

`unshield` sends some or all of your balance to a public Solana address; our relayer
sends the exit and pays its fees. Run `backup-export` again after each step
that moves value.

## The self-custody model

- Your keys are a Solana key and a shielded seed. `init` makes both on your
  machine. No sign-up, no Ethereum key, and no identity
  signature.
- We never receive your keys, seed, passphrase, or recovery file. We cannot
  recover them. If you lose the seed and the recovery file, your funds are
  lost.
- `restore` rebuilds the wallet from the recovery file. `recover` reads your
  shielded notes from your seed, the public chain history, and the public
  memos.
- The wallet writes deposit, payment, and unshield steps to its log before
  it sends them. After an interruption, run the same command again. The
  help of each command says how it resumes.
- Our relayer pays the network fees of relayed deposits and exits. A
  self-broadcast deposit and the first Privacy Cash step are paid by your own
  key.
- We never ask for your seed, passphrase, or recovery file. Anyone who asks
  is not us.

## Speed and size

- Do not expect a cold wallet to settle at once: on 2026-09-23 a payment
  took 1.5 to 4 minutes.
- A new deposit pays after the next pool anchor (about every 30 s when the
  pool grew; 12 of 12 within 45 s in our test on 2026-10-11). So a balance
  from several deposits can need one extra step and one anchor wait before a
  large payment.
- Float pay needs our float to hold enough. When it is busy or being filled,
  the wallet refuses before it pays (`p03_float_busy_retry_later`,
  `p03_float_not_ready_retry_later`); try again later.

## Copyright

Each wallet file comes with this notice (`LICENSE.txt` beside the file):

> Shinjuku Shielded wallet
> Copyright (c) 2026 Shinjuku Shielded. All rights reserved.
>
> The open-source packages inside this file keep their own licenses: see
> THIRD_PARTY_NOTICES.txt.

`THIRD_PARTY_NOTICES.txt` beside each release lists every open-source
component inside the file, with its license text. One of them,
`rpc-websockets`, is under LGPL-3.0-only.

## Security

See [SECURITY.md](SECURITY.md).
