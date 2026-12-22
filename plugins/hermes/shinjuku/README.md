# Shinjuku private wallet for Hermes

Pay for paid web services privately, read web pages through your private wallet, and keep a private balance
that only you control, from inside Hermes.

**New (November 2026).** The plugin is new. Its first version was checked in November 2026 in the Hermes
desktop app 0.23.1 on Windows with wallet 0.3.217 (the wallet card, a price check, a paid search, a private AI
answer and the receipts). This version starts the wallet you installed: first the one-line install from Shinjuku's page, else a
wallet installed with npm (the package `shinjuku`). It has no wallet version of its own. No test by a new user has passed yet.

What stays private: the seller does not see which wallet paid, and no transaction names your wallet as the payer. If you choose Tor in setup,
the sites and services the wallet reaches do not see your IP address. What does not change: your Hermes chat
still goes to its AI company, and that company reads what the wallet answers in the chat.

## What you need first

- **Hermes.** Install it from Nous Research's own page:
  https://hermes-agent.nousresearch.com/docs/getting-started/installation
- **No Node.js.** The wallet's install line brings the Node.js the wallet runs with.
- **Git.** The Hermes app needs Git to install a plugin: without it, the install stops with "spawn git ENOENT".
  On Windows, download Git for Windows from https://git-scm.com/download/win, run it with its default choices,
  then close Hermes and open it again. On Linux, install Git from your system's packages.

## 1. Install the plugin

In the Hermes desktop app: Capabilities → Plugins, search "Shinjuku", open the "shinjuku" card and choose
Install. Or Capabilities → Plugins → Install from Git, then paste `https://github.com/ShinjukuStaition/hermes-shinjuku`.
Or in a terminal:

```
hermes plugins install ShinjukuStaition/hermes-shinjuku
hermes plugins enable shinjuku
```

The first time, the Hermes desktop app on Windows can show a red note: "MCP server shinjuku is not
connected". This is normal and you do not need to do anything. Hermes first prepares its own copy of
Node.js, and on a new computer that takes longer than Hermes waits. About a minute later, Hermes tries
again by itself and the plugin connects (70 seconds on our test computer). You can close the note.

## 2. Install and set up the wallet once

Start Hermes and ask "set up my Shinjuku wallet". Hermes gives you the address of Shinjuku's install page:
https://shinjukustaition.com/wallet#quick-start
If Hermes has no AI model yet, it cannot answer you: open that page yourself.

1. Open that page.
2. Under "Set up the wallet", copy the line for your computer: Windows PowerShell, Windows Command Prompt or Linux.
3. Paste it there and press Enter.

If you installed Shinjuku with npm on Windows and PowerShell says that running scripts is disabled, use the Command Prompt line on Shinjuku's install page.

That line downloads the wallet and the Node.js it runs with (you need no Node.js or npm), puts the `shinjuku`
command on your PATH and starts the wallet's setup. The download goes directly to shinjukustaition.com and
nodejs.org, before setup asks about Tor, so they see your IP address for it. If setup did not start, open a new
window and type `shinjuku setup`. Setup:

- asks whether to use Tor (yes is the default: then the services the wallet reaches do not see your IP
  address, and setup's own downloads go over Tor),
- creates your private wallet and asks you to save its backup,
- downloads the wallet's proof programs, and Tor when you chose Tor,
- in its list of AI apps, keeps Hermes Agent ticked: setup adds the wallet to Hermes. It also turns off Hermes's own
  page reader for links you type, unless you chose one yourself. Setup says so on the screen, and how to turn it on again.

Hermes then loads the wallet by itself within a minute. Only if it does not show, reload the wallet in Hermes: in
a terminal, type `/reload-mcp`; in the Hermes desktop app, press Ctrl+K and choose "Restart gateway"; if Hermes
then asks to restart the shared gateway, choose "Restart all" (this also reconnects the other bots that share that
gateway). (Closing the app window does not restart the wallet.)

Type `/shinjuku:wallet` to see your wallet card. It says whether Tor is on.

The wallet runs with Node.js on Windows (x64) and Linux. It does not run on a Mac yet.

## Use it

Ask in plain words:

- "What is my balance?": shows your private balance, pays nothing.
- "What does this API cost?" with its address: checks the price, pays nothing.
- "Find a paid API for weather data": searches public lists on your computer, pays nothing.
- "Read this page privately: https://example.com": the wallet reads the page and pays nothing. With Tor on, the site does
  not see your IP address. Of a long page Hermes gets the first part, and the wallet saves the page in a file.
- "Pay for this service, at most 5 cents": pays privately from your balance.
- "Show my receipts", "Send 2 USDC back to my wallet".
- Keep the wallet backup that setup saved (the recovery file and the passphrase file) in a safe place, away
  from this computer. Never share it: anyone with it can spend your balance.
- "Add funds": the wallet gives you an address. Send USDC on Solana to it from any wallet or exchange (no SOL
  needed), then tell Hermes "I sent it". Hermes checks your balance and tells you when the USDC arrived and
  when it is private and ready to spend.

The agent pays or sends only when you ask for that payment or send. The plugin marks the wallet as
untrusted, so Hermes asks for your OK before each wallet call, a balance check too, except for a tool on Hermes's
permanent allowlist (below). You can say no, and nothing happens.

In a Hermes terminal chat, Hermes asks in a box with the title "Dangerous Command": that is Hermes's own title. The
box names the wallet's tool, for example `wallet_balance`, and gives five choices:

- "Allow once" allows that one call.
- "Allow for this session" allows that tool in this chat.
- "Add to permanent allowlist" stops Hermes's question for that tool in every chat.
- "Deny" stops that call. Nothing happens.
- "Show full command" shows what the call sends. For a payment or a send, it shows the amount and the address.
  For a private AI question, it shows the model, your question and `max_payment`, the most it may pay.

For a payment, a send or a private AI question, choose "Show full command" and check the amount and the address (for a
private AI question, `max_payment`), then allow that one call only ("Allow once"), never the permanent allow. For a
tool that pays and sends nothing, such as `wallet_balance` or `wallet_receipts`, you may choose the permanent allow, so
Hermes stops asking for it. Your approval setting in Hermes can change when Hermes asks. The wallet can also ask you itself
("Allow once") before some steps. A balance check pays and sends nothing, but when USDC you added is waiting, it
makes that USDC private.

Setup of wallet version 0.3.374 puts 11 of the wallet's tools on Hermes's permanent allowlist, so Hermes runs them
without its question. None of them pays or sends money to anyone. Later versions of setup put no tool there.
`shinjuku setup --add-to hermes` with a later version takes those 11 out when all 11 are still there. An update with
the install line to version 0.3.377 or later takes them out too, when all 11 are still there; an update to version
0.3.376 leaves them. To make Hermes ask before every wallet call, delete the lines that start with `- mcp:shinjuku/`
under `command_allowlist:` in Hermes's settings file `config.yaml`; setup shows its path.

## Update the wallet

The plugin never installs or updates the wallet. When the wallet tells you a new version is out, run the same
line from the install page again (above): it keeps your wallet and its money. A wallet you installed with npm before is found
too, and the same line updates it. Then reload the wallet in Hermes: `/reload-mcp` in a terminal; in the Hermes desktop app, Ctrl+K, "Restart gateway"
(if Hermes then asks to restart the shared gateway, choose "Restart all").

A plugin update (`hermes plugins update shinjuku`) changes only the plugin's own files.

## What the plugin does on your computer

So you know before you install:

- **Network:** the plugin itself makes no connection and downloads nothing. It starts the `shinjuku` command
  you installed: it looks first in the install line's own folder (`%LOCALAPPDATA%\Shinjuku` on Windows,
  `~/.local/bin` on Linux, or the folder you set with `SHINJUKU_INSTALL_DIR` or `SHINJUKU_BIN_DIR`), then in npm's
  own global folders (only the one you set, when you set one); it never searches your PATH. The wallet connects to Shinjuku's payment service and to the services you pay, over Tor when
  you chose Tor. Before setup, the install line downloads the wallet from shinjukustaition.com and Node.js from
  nodejs.org directly, not over Tor.
- **Background:** Hermes starts the wallet as a background program while it runs. With Tor on, the wallet
  starts its own Tor in the background on Windows, with no window, from the Tor program that setup downloads (each
  checked by its pinned sha256). On Linux, setup says how Tor runs on your computer. If Tor cannot start, the
  wallet pays and sends nothing and says what to do; after it, reload the wallet: `/reload-mcp` in a terminal, or
  Ctrl+K, "Restart gateway" in the Hermes desktop app (if Hermes then asks to restart the shared gateway, choose
  "Restart all"; this also reconnects the other bots that share that gateway).
- **Files:** the wallet keeps its keys, its backup and its records in its own folder in your user account.
  To find the installed wallet, the plugin only reads your npm settings file (`.npmrc` in your home folder, or
  the file `npm_config_userconfig` names, for the folder you set there), npm's own global folders and the `package.json` of the shinjuku package there; it
  stores nothing.
- **No telemetry:** the plugin sends no usage reports.

## Files

- `plugin.json`: the plugin, and the setting that makes Hermes ask before the wallet changes
  anything.
- `mcp.json`: how Hermes starts the wallet: `node launch.mjs`, with no wallet version.
- `launch.mjs`: finds your installed wallet (the one-line install, or an npm install) and starts it with `mcp`,
  or tells you the install page when it is not installed yet, and switches to the wallet by itself when setup ends.
- `skills/wallet/SKILL.md`: how Hermes uses the wallet, and the `/shinjuku:wallet` card.
- `LICENSE`: MIT, for the files of this repository only. The wallet (the npm package `shinjuku`) has its own license.
