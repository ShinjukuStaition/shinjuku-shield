# shinjuku-shielded

The older npm name of Shinjuku Shield, a self-custody wallet that pays x402
URLs privately from a shielded USDC balance on Solana, and pays for AI answers
privately. This package holds no wallet code: it runs the wallet package
`shinjuku-shield` at the exact version it names (the same version number as
this package). Agent apps and installs that still name `shinjuku-shielded`
keep working with it.

New installs use the `shinjuku` command:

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

Docs, host configs and the release table:
https://github.com/ShinjukuStaition/shinjuku-shield
