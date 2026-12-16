# Shinjuku Shield

Shinjuku Shield is a private wallet on your own computer. It pays for paid
web services and AI answers from your private balance, so the payment does
not show who paid. It works inside your AI app (Claude, Cursor, Codex) and in
a terminal. Only you hold the keys: they never leave your computer.

This is version {{VERSION}}. The command is `shinjuku`.

## Set up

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

The line installs the `shinjuku` command and starts setup. If you start setup with npm or npx instead,
setup installs the command by itself.
If you installed Shinjuku with npm on Windows and PowerShell says that running scripts is disabled, use the Command Prompt line above.

Setup does every step for you:

- It makes your wallet on this computer, with a passphrase file that only you
  can read.
- It asks "Use Tor?" (Tor hides your internet address; on by default). With
  Tor, on Windows and on Linux x64 the wallet gets Tor and runs it in the
  background for you: you start nothing yourself. On another system, setup
  gives the command that starts Tor.
- It downloads and checks the files the wallet needs (about 200 MB), so later
  payments do not wait for them. Some of them are programs from us: the wallet
  runs them on this computer to make the proofs for its private payments.
- It puts the `shinjuku` command on your PATH: open a new window after setup
  to type `shinjuku`.
- It writes a recovery file. Copy it to two offline places (for example two
  USB drives), then delete it from this computer. It is the only way to get
  your wallet back if this computer is lost.

Run setup again at any time: it never changes a wallet that exists.

## Add it to your AI app

Claude Code: run this line once. Setup then adds the wallet to Claude Code:

```sh
shinjuku setup --add-to claude-code
```

Then reconnect the wallet in Claude Code: type `/mcp`, pick `shinjuku`, and
choose Reconnect.

## Add money

Ask your AI app: "Give me an address to add 0.50 USDC to my wallet." It gives you a
one-time address. Send USDC on Solana to it from any wallet or exchange. Any
amount from 0.01 USDC works, and you need no SOL. The USDC becomes private by
itself.

In a terminal: `shinjuku add-funds`.

## Pay

Ask your AI app in plain words, for example:

- "Find a paid weather service."
- "What does this link cost?" (nothing is paid)
- "Pay for this link."

Each answer says what happened and what to do next. A payment that the seller
does not take comes back to your private balance by itself.

Spending limits are off by default: only your balance limits a payment. To
set limits, run `shinjuku limits`.

## Private AI

Each AI answer is paid from your private balance, through Tor. The AI service
sees your words, but not your internet address, and the payment does not show
who paid. The wallet keeps no copy of a conversation.

- `shinjuku chat`: chat with an AI in this terminal.
- `shinjuku infer start`: a private AI address for another app on this
  computer (an app that uses the OpenAI format). It prints the address and a
  key to put in that app. It keeps running after you close the terminal.
  `shinjuku infer status` shows it, and `shinjuku infer stop` stops it.
- In your AI app, ask "Ask a private AI: ..." for one private answer.

## The `shinjuku` command

Every wallet command starts with `shinjuku`, for example `shinjuku balance`,
`shinjuku add-funds` or `shinjuku chat`. `shinjuku help` lists them all.

## What you need

- Windows (x64) or Linux. macOS is not offered yet.
- The one-line install needs nothing more: it gets its own Node.js.
- An npm or npx install needs Node.js 24.22.1 or later, or Node.js 22.23.4 or later (older versions have known security faults; npm and the wallet warn about them).
  `node --version` shows yours.

## If setup cannot add the wallet to your app

Add it yourself. The name of the wallet in your app is `shinjuku`.

Claude Code:

```sh
claude mcp add --scope user shinjuku -- npx --offline --no-update-notifier -y --no-audit --no-fund shinjuku-shield@{{VERSION}} mcp
```

With Tor on, keep `--offline --no-update-notifier`: the app starts the copy of the wallet that setup saved over Tor,
and npm sends nothing, not even its own check for a newer npm. With Tor off, type `--prefer-offline` in place of
both: if npm has not saved the wallet yet, that start asks npm once, directly, so npm sees your IP address that one
time; later starts ask npm nothing.

## For builders: check what you install

The package has no install scripts. Do not let other users write to the npm
folders (`node_modules/.bin` and the global npm folder): the wallet in them
holds your keys.

This package holds one wallet release, unchanged. The `shinjukuRelease` and
`shinjukuSha256` fields in `package.json` name that release. Compare the hash
with the Releases table in
[ShinjukuStaition/shinjuku-shield](https://github.com/ShinjukuStaition/shinjuku-shield#releases).
Versions are published from GitHub Actions with npm provenance.

`shinjuku-shield` is the package that holds the wallet. `shinjuku-shielded`
{{VERSION}}, its older name, runs this package at the same version, so wallets
installed under that name keep updating. New installs use `shinjuku`.

The full guide is
[ShinjukuStaition/shinjuku-shield](https://github.com/ShinjukuStaition/shinjuku-shield).

## License

`LICENSE.txt` (the Shinjuku Shielded wallet license, all rights reserved) and
`THIRD_PARTY_NOTICES.txt` (the open-source packages inside the file) ship
unchanged from the release. `manifest.json` names the source commit and every
bundled package.
