# shinpay

`shinpay` is a name of Shinjuku Shield (private x402 payments): a self-custody wallet that pays x402 URLs privately from
a shielded USDC balance on Solana.

This package installs nothing. It prints how to install the wallet:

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

The README of the repository below names the exact stable version.

Docs and host configs: https://github.com/ShinjukuStaition/shinjuku-shield
