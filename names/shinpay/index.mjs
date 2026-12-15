#!/usr/bin/env node
// shinpay: a name of Shinjuku Shield (private x402 payments). It installs nothing: it prints how to install the wallet.
// No version here: the lines are the website's one-line install, which installs the stable version and starts setup, so they
// stay true after each new stable version without a new shinpay.
const lines = process.platform === "win32"
  ? [
    "  Windows PowerShell:",
    "  irm https://shinjukustaition.com/install.ps1 | iex",
    "",
    "  Windows Command Prompt:",
    String.raw`  curl -fsL -m 10 --retry 3 --retry-all-errors https://shinjukustaition.com/install.cmd -o "%TEMP%\install.cmd" && ("%TEMP%\install.cmd" & del "%TEMP%\install.cmd") || echo The download did not come. Check your internet connection and run the line again, or use the PowerShell line from the same page.`,
  ]
  : ["  curl -fsSL https://shinjukustaition.com/install.sh | sh"];
process.stdout.write([
  "Shinjuku Shield: a self-custody wallet that pays x402 URLs privately from a shielded USDC balance on Solana.",
  "",
  "This package (shinpay) only points to the wallet. Install the wallet at its stable version:",
  ...lines,
  "",
  "The exact stable version, the release notes and the host configs:",
  "  https://github.com/ShinjukuStaition/shinjuku-shield",
  "",
].join("\n"));
