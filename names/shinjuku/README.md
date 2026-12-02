# shinjuku

The `shinjuku` command of Shinjuku Shield: a self-custody wallet that pays
x402 URLs privately from a shielded USDC balance on Solana, and pays for AI
answers privately. This package runs the wallet package `shinjuku-shield` at
the exact version it names (the same version number as this package). Your
keys never leave your machine.

Linux:

```sh
npx -y shinjuku setup
```

Windows (Command Prompt or PowerShell):

```bat
npm.cmd install -g shinjuku
shinjuku.cmd setup
```

Windows says `shinjuku` is not recognized? Open a new terminal window. If it is still not found (for example on a second Windows account), run `npx.cmd -y shinjuku setup` and follow its prompts: setup adds npm's command folder to your PATH and tells you when to open a new window.

Every wallet command works the same way after `shinjuku`, for example
`shinjuku balance`, `shinjuku chat` or `shinjuku help` (on Windows `shinjuku.cmd balance`, `shinjuku.cmd chat` or `shinjuku.cmd help`).

Docs, host configs and the release table:
https://github.com/ShinjukuStaition/shinjuku-shield
