# Hermes Agent

Shinjuku works inside Hermes Agent. Hermes gets tools to pay for paid web services from your private balance,
check a price first, read web pages over Tor, and add or send money. Only you hold the keys.

## Private AI in the Hermes desktop app (Windows)

In the Hermes Agent desktop app on Windows, with Tor on (setup's default), ask a private AI model in plain
words. Each answer is paid from your private balance.

1. In the Hermes app, open Capabilities > Plugins > Install from Git, and type
   `https://github.com/ShinjukuStaition/hermes-shinjuku`. Hermes installs the Shinjuku plugin. It needs Git (see "You need" below).
2. Set up the wallet in a new terminal window (step 1 below). Answer the backup question (type a number from the list or a folder); press Enter at the other questions. Setup adds the wallet to Hermes, and an open Hermes shows it
   by itself.
3. In Hermes, ask in plain words which private AI models you can use, then ask one of them a question.

## The stable version (0.3.379)

You need:

- Linux, or Windows x64 (no WSL needed). macOS is not supported yet.
- Git, for the plugin: Hermes installs every plugin with Git. On Windows, Git for Windows from
  https://git-scm.com/download/win (then open Hermes again); on Linux, Git from your system's packages.

### 1. Set up the wallet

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

The line installs the `shinjuku` command for your user and starts setup. It needs no Node.js.
In a new terminal window, type `shinjuku` to open it.

If you installed Shinjuku with npm on Windows and PowerShell says that running scripts is disabled, use the Command Prompt line above.

Setup asks these questions, in this order:

- **Make a new wallet, or restore one?** Enter makes a new wallet.
- **Use Tor?** Tor hides your internet address from the sites the wallet pays and reads. With Tor, setup
  runs over Tor once it has Tor: the one download of Tor itself shows the Tor Project your internet
  address. On Windows the wallet starts its own Tor in the background.
- **Add Shinjuku to your AI apps?** Only when setup finds some on this computer.
- **Where to save your backup?** Type a number from the list or a folder (or, where a folder window
  opens, choose the place there).
- **How much USDC to add now?** Press Enter to add money later.

After the Tor question, setup makes the wallet and downloads the files it needs to make private payments (about 205 MB on Linux, 225 MB on Windows, checked
before use). It also writes a **recovery file**: copy it to two offline places, then delete it from this
computer. It is the only way to restore the wallet.

### 2. Add the wallet to Hermes

Setup can do this for you:

```sh
shinjuku setup --add-to hermes
```

It writes the `shinjuku` entry into Hermes' `config.yaml` (with `trust: untrusted` and `timeout: 600`).
Unless you chose your own page reader, it also sets Hermes to send no link you type to a web page service.
It keeps every other line and saves a copy of the old file first.

Or do it by hand: open Hermes' `config.yaml` (on Windows `%LOCALAPPDATA%\hermes\config.yaml`, on Linux `~/.hermes/config.yaml`)
and add these lines at the end. If the file already has an `mcp_servers:` line, put the `shinjuku:` part under
that line instead.

```yaml
mcp_servers:
  shinjuku:
    command: npx
    args: ["-y", "--prefer-offline", "--no-audit", "--no-fund", "shinjuku-shield@0.3.379", "mcp"]
    trust: untrusted
    timeout: 600
```

- `trust: untrusted`: Hermes asks you before each wallet call that can move money (Once, for this session, or
  Always). Calls that only read, such as the balance or a price, do not ask. Saying no is safe: nothing happens.
- `timeout: 600`: a payment or a send can take a few minutes. Hermes' own limit is 300 seconds per call.
- A wallet in another folder: add `env: {SHIELDED_WALLET_HOME: "<that folder>"}` under `shinjuku:`.

An open Hermes loads the wallet by itself within a minute. If it does not show: in a Hermes terminal chat, type
`/reload-mcp`; in the Hermes desktop app, press Ctrl+K and choose "Restart gateway" (if Hermes then asks to restart
the shared gateway, choose "Restart all"). Closing the app window does not reload it.

### 3. Use it

Ask in plain words:

- "What is my balance?"
- "Give me an address to add 0.50 USDC to my wallet." The wallet gives a one-time address for USDC on Solana. Send any
  amount from 0.01 USDC to it, from an exchange or a phone wallet.
- "How much does this cost?" with a link, then "Pay for it, at most 0.05 USDC."
- "Send 1 USDC back to my wallet."

If you skipped the terminal setup, ask "What is my balance?" anyway: the wallet asks Hermes to confirm that it
may set up a wallet on this computer, and Hermes shows an Approve button. Approve, and the setup runs.

**What stays private and what does not.** No transaction names your wallet as the payer, and the seller does not learn it. With Tor,
the sites do not see your internet address. Hermes itself still sends your chat to its AI company, and that
company sees what the wallet tools answer (links, prices, amounts, the address you send to). A local model
removes that observer.
