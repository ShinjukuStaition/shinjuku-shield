# Changelog

The Shinjuku Shielded MCP server is the `mcp` command of the wallet file
`shinjuku-wallet.mjs`. Each wallet release has its SHA-256 in the
[Releases table](README.md#releases) of this repository. Dates are UTC.

## 2026-12-28: wallet release `63ab76a0`, npm `shinjuku@0.3.383` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version `0.3.382`. To try the candidate, install its
exact version. 0.3.383 is the stable `0.3.382` with these changes:

- **Private AI in Hermes, paid from your wallet.** Type `shinjuku hermes-key`: the wallet makes your
  Hermes key and puts USDC on it privately from your private balance. Then install Shinjuku in Hermes
  (`hermes plugins install shinjuku-ai`), paste the key, and choose Shinjuku private AI in `hermes model`.
  Setup's app list names this step when Hermes is on your computer.
- **Setup keeps the apps you left unticked:** when you run setup again, for example
  after an update, they stay unticked. In a wallet that an earlier version set up, setup
  now ticks no app that does not have the wallet already. Before, setup ticked Claude
  Code again after you had chosen no app. You can still tick any app.
- **Your AI app knows about a send you just made in the terminal.** When you ask your AI
  app for the same send (the same amount to the same address) less than 10 minutes after
  that send went out from the wallet's terminal, nothing new is sent: the app says how many
  minutes ago it was made in this wallet's terminal and asks whether to send it again.
  While the terminal send may still be on its way, nothing new is sent either, and the
  answer says so.
- **A send on its way.** While a send is still on its way, the answer says to ask again
  in a minute whether it arrived.
- **Faster over a slow Tor path.** When the wallet reads its payment history over Tor and
  the path does not open within 4 seconds, it tries another path at once. Before, it
  waited 20 seconds.
- **Short internet drop:** if your internet drops while the wallet connects, it now starts its own Tor
  connection again by itself, usually in about half a minute. Before, it could wait for minutes.
- **Your balance says when it was read.** When the wallet shows your balance from an earlier read (for
  example right after your internet dropped), it now names the time of that read.
- **Stricter Tor runs.** In a run over Tor, the wallet now also refuses direct name lookups and UDP, as it
  already refused direct connections.
- **Less memory while idle.** The wallet in your AI app ends its helper threads after a minute with no work,
  and starts them again when new work comes.
- **Clearer words** in a few answers. On a Node.js version that cannot keep your requests private, the
  wallet says so in plain words and sends nothing.
- **Installers of this version**, for programs that check an installer by its SHA-256:
  - `https://shinjukustaition.com/wallet/63ab76a0/install-0.3.383.sh`
    `a6d8d982e506a996f7c7de2c5d3e46483b328ab3a1804f0d59bbd381a3dd49c1`
  - `https://shinjukustaition.com/wallet/63ab76a0/install-0.3.383.ps1`
    `4cec33adbefb3ea0c97d34a013f3605e637ad54c3d748b088028e9ca3ea88bf2`

## 2026-12-26: wallet release `4cd6d3c9`, npm `shinjuku@0.3.382` (stable, npm tag `latest`)

The new stable version. It replaces `0.3.380` (wallet release `6b875d78`).

- **Some seller payments that came back now go through.** A few sellers ask for extra
  payment details. The wallet now sends back only the details that the seller can use,
  so the payment is not refused and you get what you paid for.
- **One question per send.** Each send asks one question, with the amount and the
  whole address. Its first choice sends, its second sends nothing. An answer in less
  than one second sends nothing.
- **A send back to the wallet that added your money** says, in the same question, that
  people can guess it's the same person. After your first yes for that address, later
  sends to it show the plain question, also after a restart.
- **The same send twice.** When you ask again for a send with the same amount and address
  within 10 minutes of a finished one, the wallet does not send again: it says that the
  send was already made, how many minutes ago and at what time on your computer. A send
  that was never answered or was refused does not stop a new one.
- **No second question after you say no in your app.** When your app's own approval box
  was refused or ran out, nothing started: the agent says so and asks nothing more.
- **Shorter answers.** Answers name no transaction id and no explorer link unless
  you ask for them. Your payments list still shows them.
- **Added money that Shinjuku refuses no longer holds your wallet.** The wallet
  tries that USDC again by itself, at longer and longer gaps, and goes on with
  your other money.
- **USDC that arrives late comes in by itself.** USDC sent later to an add-money address
  that you stopped or that was already used goes into your private balance by
  itself. Less than 0.01 USDC stays at that address, and the wallet says so.
- **Private AI address.** Each wallet keeps its own port (11402, or the next free
  one), so two wallets on one computer each get their own address.
- **Retry times.** When a seller answers with a server error, the "try again in"
  time is right.
- **Installers of this version**, for programs that check an installer by its SHA-256:
  - `https://shinjukustaition.com/wallet/4cd6d3c9/install-0.3.382.sh`
    `2bc2e5573d86559f3a4e8bf41bee6154572608cd72cdd4b8abdc45c1d2ca51c1`
  - `https://shinjukustaition.com/wallet/4cd6d3c9/install-0.3.382.ps1`
    `09a7e22af8d3c02481402e08f35769d4d77deca4e6d3ba3affc55fc1021dffbe`

## 2026-12-25: wallet release `06ab8141`, npm `shinjuku@0.3.381` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version `0.3.380`. To try the candidate, install its
exact version. 0.3.381 is the stable `0.3.380` with these changes:

- **Added money that Shinjuku refuses no longer holds your wallet.** The wallet
  tries that USDC again by itself, at longer and longer gaps, and goes on with
  your other money.
- **USDC that arrives late comes in by itself.** USDC sent later to an add-money address
  that you stopped or that was already used goes into your private balance by
  itself. Less than 0.01 USDC stays at that address, and the wallet says so.
- **One question per send.** Each send asks one question, with the amount and the
  whole address. Its first choice sends, its second sends nothing. A send back to
  the wallet that added your money says that it shows both wallets are yours.
- **Shorter answers.** Answers name no transaction id and no explorer link unless
  you ask for them. Your payments list still shows them.
- **Private AI address.** Each wallet keeps its own port (11402, or the next free
  one), so two wallets on one computer each get their own address.
- **Retry times.** When a seller answers with a server error, the "try again in"
  time is right.
- **Installers of this version**, for programs that check an installer by its SHA-256:
  - `https://shinjukustaition.com/wallet/06ab8141/install-0.3.381.sh`
    `832b6df1fedb4e60b1d87332825962420021ec98a09a35bed49840baca6f2299`
  - `https://shinjukustaition.com/wallet/06ab8141/install-0.3.381.ps1`
    `de4618f0f2744854b5082b6be15eb9485880a85aa049673306bab1f89ecb2a35`

## 2026-12-24: wallet release `6b875d78`, npm `shinjuku@0.3.380` (stable, npm tag `latest`)

The new stable version. It replaces `0.3.379` (wallet release `abbcdf73`).

- **The home screen names a new version.** From this version on, when a newer stable
  version is out, the home screen of the terminal program says so. When you quit with
  q, it prints the line that installs the new version on your system.
- **Installers of this version**, for programs that check an installer by its SHA-256:
  - `https://shinjukustaition.com/wallet/6b875d78/install-0.3.380.sh`
    `f9f0314554d9c58242dc443008d92dba7b11429a3695361de5394277638a8e48`
  - `https://shinjukustaition.com/wallet/6b875d78/install-0.3.380.ps1`
    `688c5277f11de17f138bde3c51e40b0b76d0a41184a438fd06bb4f7f3f4a1983`

Set it up with one line: see Install in the README. To update an older
version, see Update in the README.

## 2026-12-24: wallet release `abbcdf73`, npm `shinjuku@0.3.379` (stable, npm tag `latest`)

The new stable version. It replaces `0.3.378` (wallet release `a01beef8`).

- **Clearer answers when you send.** When the send question cannot use the amount you
  typed, it says first what is wrong with what you typed, then asks again. A pasted
  link that it cannot use, also one without its start (such as `https://`), is not
  called a wrong number: the question says what it takes.
- **Plainer failure messages.** When a command cannot finish, it says why in plain words.
- **Setup says what a no does.** Each yes or no question in setup says what happens when
  you answer no. The Tor line is plainer, setup names the key for spending limits, and
  a backup saved on this computer says to copy it to a USB stick.
- **Money you received.** When your wallet holds money that you received, the wallet says
  first that you can send it out now. To pay a service or the AI chat with it, add money
  once. The home screen shows the key for each: send it out, or add money.
- **Installers of this version**, for programs that check an installer by its SHA-256:
  - `https://shinjukustaition.com/wallet/abbcdf73/install-0.3.379.sh`
    `602938d3c82d09cb639d067affde8acbcb6100b32a4334c54b4c08d20c4a1832`
  - `https://shinjukustaition.com/wallet/abbcdf73/install-0.3.379.ps1`
    `943a53b8a86f840042b94a9d351864927fcb6ffc926b54aeec85cae440474cca`

Set it up with one line: see Install in the README. To update an older
version, see Update in the README.

## 2026-12-22: wallet release `a01beef8`, npm `shinjuku@0.3.378` (stable, npm tag `latest`)

The new stable version. It replaces `0.3.374` (wallet release `af2b4602`). It is
the candidate 0.3.378 below with no other change.

- **Hermes asks you again.** Setup of 0.3.374 let Hermes run 11 of the wallet's tools
  without a question; none of them pays or sends. The update with the install line
  takes these approvals out, when all 11 are still there.
- **Installers of this version**, for programs that check an installer by its SHA-256:
  - `https://shinjukustaition.com/wallet/a01beef8/install-0.3.378.sh`
    `2e08dc5aca205d3282bcfb7f6d1d073a1b950a18ff5eb39967a76acffdb64157`
  - `https://shinjukustaition.com/wallet/a01beef8/install-0.3.378.ps1`
    `d63432ade68b4d2a8c7349ede0fc79c5f18fdbfc0d4d7b5c040610c051ba1955`

Set it up with one line: see Install in the README. To update an older
version, see Update in the README. The candidate entries 0.3.378, 0.3.377 and
0.3.376 below list each change since 0.3.374. 0.3.375 was not published.

## 2026-12-22: wallet release `a01beef8`, npm `shinjuku@0.3.378` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version `0.3.374`. To try the candidate, install its
exact version. 0.3.378 is the candidate `0.3.377` with these changes:

- **Amounts are easier to type.** Each question that asks for an amount of USDC
  (add money, send, make public USDC private, spending limits) also takes `.01`
  for 0.01 and `2.` for 2. No amount that the wallet took before means a
  different amount now. When the add-money, make-private or spending-limit
  question cannot use what you typed, it first says what is wrong with it (a
  comma, a sign, a letter, two points, more than 6 digits after the point, or 0),
  then asks again.
- **Plain text in files.** When the wallet's output goes to a file or to another
  program, for example `shinjuku payments 2> payments.txt`, it holds no colour
  codes, also when the other output still goes to the terminal.
- **Installers of this version**, for programs that check an installer by its SHA-256:
  - `https://shinjukustaition.com/wallet/a01beef8/install-0.3.378.sh`
    `2e08dc5aca205d3282bcfb7f6d1d073a1b950a18ff5eb39967a76acffdb64157`
  - `https://shinjukustaition.com/wallet/a01beef8/install-0.3.378.ps1`
    `d63432ade68b4d2a8c7349ede0fc79c5f18fdbfc0d4d7b5c040610c051ba1955`

## 2026-12-22: wallet release `16d86cb8`, npm `shinjuku@0.3.377` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version `0.3.374`. To try the candidate, install its
exact version. 0.3.377 is the candidate `0.3.376` with these changes:

- **A wallet that is too old for Shinjuku's pool.** When Shinjuku's pool changes
  and this wallet version cannot read it, the wallet says so in plain words: your
  money is safe, and here is the line that updates the wallet. It makes no new
  address in that state. An address made before stays yours, and USDC sent there
  waits for the update. After the update, run the same command again: your
  balance comes back, and an open send or deposit goes on where it stopped.
- **The update step fits your window.** On the home screen, the update step names
  the command as it was typed in that window, so it also works as typed in a
  Windows window.
- **Clearer deposit checks.** When the chain reader (RPC) that you named refuses
  the check of a deposit, the wallet says which setting to change, or to leave it out
  so that the wallet uses Shinjuku's own chain reader. These words no longer say
  that nothing moved, because a deposit that was sent can already be in the pool.
- **The Shinjuku bar stays on screen.** A typed command such as the add-money
  screen with its QR code keeps the Shinjuku bar on the two bottom rows of the
  window, as setup, the private AI chat and the home screen already do. The QR
  code is sized to fit above it.
- **Installers of this version**, for programs that check an installer by its SHA-256:
  - `https://shinjukustaition.com/wallet/16d86cb8/install-0.3.377.sh`
    `1bb79cea791291630e903f273668e9471b0bfd3d5298447fc8f46a0c26ca7769`
  - `https://shinjukustaition.com/wallet/16d86cb8/install-0.3.377.ps1`
    `7521772becc048b033e5817491571b87fd46599017ef8d27cea1926e63c9d3af`

## 2026-12-22: wallet release `2f444144`, npm `shinjuku@0.3.376` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version `0.3.374`. To try the candidate, install its
exact version. 0.3.376 is the stable version `0.3.374` with these changes:

- **Plain model names.** A model's name says its maker once, with size words in
  capitals: "Qwen4 35B A3B", not "Qwen Qwen4 35b A3b". The private AI chat, its price
  line and the answers to your agent use the same name.
- **Receipts with no seller transfer.** When a seller sends no transfer signature,
  the receipt says only what it can show: the seller served the request, so it was
  paid and no refund comes, and the receipt has no seller transaction to show.
- **A small balance in the private AI chat.** When your private balance is small,
  the chat now says once that the answer was paid at its full quoted price, in place
  of a request to add money.
- **After a Shinjuku program update.** When Shinjuku's program is updated,
  the wallet gets the new setup files by itself, once, and checks each file.
  If they do not come, the wallet is unchanged and tries again at the next
  command. In the minutes after an update, a balance read says in plain words
  that it only read and that nothing was sent or changed.
- **Payments on a restored wallet.** On a wallet restored on a computer, the
  payment list says that payments and sends from before the restore are not
  listed.
- **Clearer deposit answers.** When the USDC of a deposit can already have
  left its address (another payment of the wallet runs, or the deposit was sent
  and its result is not known yet), the answer no longer says the USDC is at
  the address. It says that nothing is lost and that the deposit goes on at the
  next check.
- **Installers of this version**, for programs that check an installer by its SHA-256:
  - `https://shinjukustaition.com/wallet/2f444144/install-0.3.376.sh`
    `b77774da9fad653ba49e1ff3c2cb70e3f6ba553aa9103627b5d7d46e401f754b`
  - `https://shinjukustaition.com/wallet/2f444144/install-0.3.376.ps1`
    `151e0c6e306e45bedbfd8545b92074181ed14419a99b6c97ebba12f6f7b6ed4c`

## 2026-12-22: wallet release `af2b4602`, npm `shinjuku@0.3.374` (stable, npm tag `latest`)

The new stable version. It replaces `0.3.370` (wallet release `617a6308`). It is
the candidate 0.3.373 below with these changes:

- **Add money without its setup files.** When the files that make a deposit private
  are missing, adding money stops at once, before any step starts. It says to run
  setup again, which installs them and keeps your wallet, then to add money again.
- **The same in an agent app.** When a set-up wallet does not have those files, the
  wallet's money tools in an agent app say that nothing was moved, and that setup
  downloads the files again and keeps your money.
- **Installers of this version**, for programs that check an installer by its SHA-256:
  - `https://shinjukustaition.com/wallet/af2b4602/install-0.3.374.sh`
    `f80392d088da1d7a9abbc63a41f43f28a5cebaad4c5ece4c24c47958346d3a26`
  - `https://shinjukustaition.com/wallet/af2b4602/install-0.3.374.ps1`
    `2967aca1a70dbedefc7fe71cb4e50e5989c7314c998be5b56763256f8ba0a4e5`

Set it up with one line: see Get started in the README. To update an older
version, see Update in the README. The candidate entries 0.3.373, 0.3.372 and
0.3.371 below list each other change since 0.3.370.

## 2026-12-21: wallet release `b60bfbc9`, npm `shinjuku@0.3.373` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version `0.3.370`. To try the candidate, install its
exact version. 0.3.373 is the candidate `0.3.372` with these changes:

- **Setup says less.** When the wallet program check does not finish during setup,
  setup no longer prints "The wallet program check did not finish here ...". The check
  runs at the first balance read or payment, as before.
- **Installers of this version**, for programs that check an installer by its SHA-256:
  - `https://shinjukustaition.com/wallet/b60bfbc9/install-0.3.373.sh`
    `6015e99561b55df89e1813f65dd2bb35ada26578ff5ffacbdae3f366d53b0126`
  - `https://shinjukustaition.com/wallet/b60bfbc9/install-0.3.373.ps1`
    `691aefc3f147b573df79ee2dfb3ee922d4ba526c91c1f43fa2e09f8f7a8a1a33`

## 2026-12-21: wallet release `d7d4c433`, npm `shinjuku@0.3.372` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version `0.3.370`. To try the candidate, install its
exact version. 0.3.372 is the candidate `0.3.371` with these changes:

- **Sending all of a balance made of received payments.** The known limit of 0.3.371
  is gone: when the last of the sends stops, the result no longer says "The other
  sends are done."
- **Installers of this version**, for programs that check an installer by its SHA-256:
  - `https://shinjukustaition.com/wallet/d7d4c433/install-0.3.372.sh`
    `2764f9e296391f8aab873f67a16257885789107371ca30c1df412b958c5bb8f7`
  - `https://shinjukustaition.com/wallet/d7d4c433/install-0.3.372.ps1`
    `caccd767c92094789e13005f1b2cf0217ca9528e58ff74d2672428c565612aec`

## 2026-12-21: wallet release `edeff844`, npm `shinjuku@0.3.371` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version `0.3.370`. To try the candidate, install its
exact version. 0.3.371 is the stable version `0.3.370` with these changes:

- **The Windows lines.** No line that the wallet shows names a `.cmd` file. Where you
  have no `shinjuku` command yet, the line installs it first. A line inside a sentence
  is the Windows PowerShell line, with how Command Prompt takes it.
- **Sending money out in a terminal.** A send shows one plain line when the network
  is slow, then the result. It shows no request id and no retry lines.
- **Sending all of a balance made of received payments.** Each payment you received
  stays a part of its own. When one send cannot take all of them, the wallet sends
  them one after another in a terminal, and says how many sends it makes.
  Known limit: when the last of these sends stops, the result also says "The other
  sends are done.", a line that does not help there.
- **Reading the balance.** A payment record in the pool that is not well formed no longer
  stops a balance read.
- **Installers of this version**, for programs that check an installer by its SHA-256:
  - `https://shinjukustaition.com/wallet/edeff844/install-0.3.371.sh`
    `c077fa9844040f6bb4e735018195833927bc3766095e7eb31cdc74c52716dedd`
  - `https://shinjukustaition.com/wallet/edeff844/install-0.3.371.ps1`
    `040753007cf7758c7b3db1946ec62468bc4606f226c579891a200ae179426bfc`

## 2026-12-18: wallet release `617a6308`, npm `shinjuku@0.3.370` (stable, npm tag `latest`)

The new stable version. It replaces `0.3.368` (wallet release `bc510a57`). It is
the same wallet file as the 0.3.370 candidate entry below, with the same SHA-256.
Set it up with one line: see Get started in the README. To update an older
version, see Update in the README. The candidate entry below lists each change
since 0.3.368. 0.3.369 was not published.

## 2026-12-18: wallet release `617a6308`, npm `shinjuku@0.3.370` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version `0.3.368`. To try the candidate, install its
exact version. 0.3.369 was not published. 0.3.370 is the stable version
`0.3.368` with these changes:

- **Tor on a network that blocks it.** The wallet keeps what it learned about the Tor
  bridges between tries, so a later start through a bridge does not wait for a bridge
  that serves nothing. A bridge that holds Tor at the start is left out, and the start
  goes on without it. Each bridge step gets two minutes.
- **When no way into Tor works.** The words say so and name the two ways that are
  left: a volunteer's computer (Snowflake), which a command typed in a terminal asks
  you about, or Tor off. They no longer say to ask again. The command they name works
  as your wallet was installed, with the install line first when you have no
  `shinjuku` command.
- **Combining received payments.** A wallet with one account combines its own received
  payments and pays in the same step.
- **Private AI questions.** Before an AI question that needs several paid steps, the
  wallet checks that your balance pays each step, and says how much to add when it
  does not.
- **Request ids.** The wallet makes the id of each payment request itself. An id that an
  earlier payment used is answered as that earlier payment, in plain words.
- **Remove Shinjuku on Windows.** `shinjuku uninstall` finds the programs that use
  Shinjuku also when Windows refuses the first way to list them. When it cannot
  tell, it says to close the apps that use Shinjuku and run it again in a window on
  the desktop.
- **The Windows install lines.** Where the wallet shows how to install or update
  Shinjuku on Windows, it shows the two lines of the website, each with the window
  it runs in: Windows PowerShell or Command Prompt.
- **Installers of this version**, for programs that check an installer by its SHA-256:
  - `https://shinjukustaition.com/wallet/617a6308/install-0.3.370.sh`
    `5dd5aae36fdc0c5caaa0d222d2bf5953a351e718e9f84454cf2d9cd92e402d96`
  - `https://shinjukustaition.com/wallet/617a6308/install-0.3.370.ps1`
    `d227670cc3df65af6d7288e7fde7802c4f339d845c4254aa87f9b5e4f7063a41`

## 2026-12-18: wallet release `bc510a57`, npm `shinjuku@0.3.368` (stable, npm tag `latest`)

The new stable version. It replaces `0.3.366` (wallet release `3e996fbe`). It is
the same wallet file as the 0.3.368 candidate entry below, with the same SHA-256.
Set it up with one line: see Get started in the README. To update an older
version, see Update in the README. The candidate entries below,
0.3.368 and 0.3.367, list each change since 0.3.366.

## 2026-12-18: wallet release `bc510a57`, npm `shinjuku@0.3.368` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version `0.3.366`. To try the candidate, install its
exact version. It is the candidate `0.3.367` with these changes:

- **Tor on a network that blocks it.** The wallet gives Tor only the bridges that
  answer, and a bridge start that loads the list of Tor relays gets more time before
  it starts again. When Tor did not start, the home screen says that Tor can work now.
- **True waiting words for Tor.** A start through a bridge or Snowflake says from its
  first line that it can take a few minutes. A Tor step that does not move for 30
  seconds says that the wallet still connects and the most it waits. Setup counts the
  seconds of one step without starting again.
- **When the history servers do not answer.** The wallet asks once more by itself, then
  says in plain words what happened and what to do.
- **When many people pay at the same moment.** The first answer says that your payment
  waits its turn.
- **A price above what Shinjuku can pay privately now.** A price above the largest private
  payment Shinjuku can make now is refused before anything is paid, with that amount named.
- **Combining small received payments.** When an agent app has the wallet combine
  received payments into one before a payment, that step now finishes.
- **Installers of this version**, for programs that check an installer by its SHA-256:
  - `https://shinjukustaition.com/wallet/bc510a57/install-0.3.368.sh`
    `8c2f753f10c8d93c994ee95e34ddf188517da5dd95bd4453b6b3cc63ded120ee`
  - `https://shinjukustaition.com/wallet/bc510a57/install-0.3.368.ps1`
    `4becc1d6b60383ee138430cb0b5442ed71750845caf6f84ac23efc9db0c54c69`

## 2026-12-17: wallet release `b930fd8b`, npm `shinjuku@0.3.367` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version `0.3.366`. To try the candidate, install its
exact version. It is the stable version `0.3.366` with these changes:

- **Less memory.** A wallet that waits in an agent app holds about 40 % less memory on
  Windows and about 28 % less on Linux.
- **Tor starts again by itself.** When the wallet's Tor ends while an agent app is open,
  the wallet starts it again at once.
- **When many people pay at the same moment.** The wallet says that your payment is not
  confirmed yet and asks you to ask again in a minute. It then checks the same payment and
  never pays twice.
- **Setup on a difficult network.** The question about the public setup files stays open
  for 12 hours. When Tor cannot be downloaded, setup names the likely cause.
- **Signed programs on Windows.** The messages no longer say that the proof programs are
  not signed, because they are.
- **Installers of this version**, for programs that check an installer by its SHA-256:
  - `https://shinjukustaition.com/wallet/b930fd8b/install-0.3.367.sh`
    `ea5b4aa0e48dfa72c5740c395603dbc27aac68e60e32be69b6317f18fe80fdf3`
  - `https://shinjukustaition.com/wallet/b930fd8b/install-0.3.367.ps1`
    `10d7c8f90fb0f29f66598e4f1db6855e8ee9fe3b833154dd3f6c639efc9dae4b`

## 2026-12-16: wallet release `3e996fbe`, npm `shinjuku@0.3.366` (stable, npm tag `latest`)

The new stable version. It replaces `0.3.362` (wallet release `b498351e`). It is
the same wallet file as the 0.3.366 candidate entry below, with the same SHA-256.
Set it up with one line: see Get started in the README. To update an older
version, see Update in the README. The candidate entries below,
0.3.366, 0.3.364 and 0.3.363, list each change since 0.3.362.

## 2026-12-16: wallet release `3e996fbe`, npm `shinjuku@0.3.366` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version `0.3.362`. To try the candidate, install its
exact version. It is the candidate `0.3.364` with these changes:

- **Tor on a network that blocks it.** When Tor cannot connect, the wallet now tries a
  Tor bridge by itself. If that fails too, setup asks whether to go through a volunteer's
  computer (Snowflake), because more parties then see your IP address. A bridge is slower.
  Windows and Linux only.
- **Setup files on such a network.** Setup asks whether its public files may come straight
  from our site, because they can take an hour or more over a bridge. Our server sees your
  IP address for that download, and nothing about your wallet.
- **A payment that was cut off.** When the connection ends in the middle of a payment on a
  slow line, the wallet says that the result is not known yet, checks the same payment
  again and never pays it twice. Money that was held for it comes free by itself.
- **USDC only.** The wallet pays every seller and every AI answer in USDC. The code that
  paid in another coin, which was never on offer, is gone.
- **Help when the install line was cut.** If you type only the first part of the install
  line, your window prints the installer and installs nothing. Its last lines now say so
  and give you the whole line to copy.
- **Clearer words for Hermes.** Setup says that an answer in Hermes usually costs more
  than one in the wallet's chat. A balance that is too low names the page where you add
  money. After a new key, you paste nothing when your plugin makes its own.
- The version `0.3.365` is not on npm; this one replaces it.
- **Installers of this version**, for programs that check an installer by its SHA-256:
  - `https://shinjukustaition.com/wallet/3e996fbe/install-0.3.366.sh`
    `198ef8049b35be7beaf745a42717251ec1046fbcc1edccef64779c3f7f03837a`
  - `https://shinjukustaition.com/wallet/3e996fbe/install-0.3.366.ps1`
    `91b8a402195be6ee64640525d8dfc3b246f1dc0045c2d0a61cbf2bfba74fe3c3`

## 2026-12-16: wallet release `5e681fe4`, npm `shinjuku@0.3.364` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version `0.3.362`. To try the candidate, install its
exact version. It is the candidate `0.3.363` with these changes:

- **Hermes without a key to copy.** With a Hermes plugin that makes its own key, setup
  and the private AI screens no longer ask you to copy one. With the plugin in Hermes's
  catalog today, the steps stay as they were.
- **Clearer words.** Setup no longer says that a new Hermes uses another AI model, and
  it says what it adds to an app: the wallet's tools (balance, pay, send).
- **Commands you can copy.** On the private AI screens, each command stands on a line of
  its own.
- **Installers of this version**, for programs that check an installer by its SHA-256:
  - `https://shinjukustaition.com/wallet/5e681fe4/install-0.3.364.sh`
    `ebd0b49fff89ead9ad6d5cd83358d09876d4d8d9425e72861abaeece7c9c580e`
  - `https://shinjukustaition.com/wallet/5e681fe4/install-0.3.364.ps1`
    `134924098d930f2dbfc4749a2e38d197d8221b6a4fe68c150f3225b4bc6fa7d4`

## 2026-12-16: wallet release `1e708ac8`, npm `shinjuku@0.3.363` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version `0.3.362`. To try the candidate, install its
exact version. It is `0.3.362` with these changes:

- **One installer per version.** Each wallet version from this one on has its own
  installer for Linux and macOS, and for Windows, that never changes and installs only that
  version. Install Shinjuku yourself with the line in the README; these files are
  for programs that check an installer by its SHA-256:
  - `https://shinjukustaition.com/wallet/1e708ac8/install-0.3.363.sh`
    `14b14db4cf4be69f4a12e75d24da0c11b4bf9336b858d335ff931103c3888813`
  - `https://shinjukustaition.com/wallet/1e708ac8/install-0.3.363.ps1`
    `245d86c3778d9915a5a0cd53ee638cfc0c92754b911aaafe647cc3832d01c19b`
- **Setup and Hermes.** When Hermes still has the settings of another wallet, setup
  says so and gives the steps. An app entry of Shinjuku whose program is gone is
  named as that, and Enter repairs it. Setup no longer asks you to add money when
  the wallet has some.
- **Private AI for an app on your computer.** A new command, `shinjuku infer allow`,
  lets an app use your private AI with a key of its own after your yes, so you copy
  no key. No app uses it yet.

## 2026-12-16: wallet release `b498351e`, npm `shinjuku@0.3.362` (stable, npm tag `latest`)

The new stable version. It replaces `0.3.360` (wallet release `f94e4f7c`). It is
the same wallet file as the 0.3.362 candidate entry below, with the same SHA-256.
Set it up with one line: see Get started in the README. To update an older
version, see Update in the README. The two candidate entries below, 0.3.362 and 0.3.361,
list each change since 0.3.360.

**Windows.** The wallet and the installers start Windows's own programs only from
the Windows folder, never from the folder where you type the command. Versions up
to 0.3.361 could start a program with the same name that lay in that folder, so
please update.

## 2026-12-16: wallet release `b498351e`, npm `shinjuku@0.3.362` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version `0.3.360`. To try the candidate, install its
exact version. It is `0.3.361` with these changes:

- **Windows.** The wallet and the installers start Windows's own programs only
  from the Windows folder, never from the folder where you type the command.
- **Private AI in Hermes: one payment for each message.** When you stop an answer
  and type `/retry`, you get the answer that you paid for, with no new payment.
  When Hermes repeats the same request by itself, you do not pay again. It can
  still be paid again when Hermes starts again in between or changes the request.
- **Private AI in Hermes: clear steps.** Setup, the question about adding money
  and the private AI address page say what to do next and how much to add.
- **Install steps.** Where an agent app tells you how to install the wallet, it
  gives the one-line install, which needs no Node.js.

## 2026-12-16: wallet release `1bc0af36`, npm `shinjuku@0.3.361` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version `0.3.360`. To try the candidate, install its
exact version. It is `0.3.360` with these changes:

- **Hermes setup.** Setup for private AI in Hermes asks no question about
  paying in a token, names no token price and writes no coin setting. A new
  profile pays in USDC. A setting that you saved before stays.
- **Pay-me links.** When a Shinjuku wallet pays your link, the get-paid screen
  shows "Paid" in seconds. Before, it could take about a minute.
- **While a payment runs.** A payment that started less than two minutes ago
  says "started a moment ago" and is no longer called unfinished. The wallet
  says that what it does not spend comes back.
- **Private AI.** Each screen says that your AI credit pays first when it can,
  else your private balance. The wallet tells you when your saved model has a
  new version, and when it could not save your choice of a model.
- **Balance.** Each balance of 0 that you ask for names the step that adds
  money. Esc at the private AI address page goes back to the home screen at once.
- **Files.** The published wallet file holds no source comments, so it is about
  0.8 MB smaller.

## 2026-12-16: wallet release `f94e4f7c`, npm `shinjuku@0.3.360` (stable, npm tag `latest`)

The new stable version. It replaces `0.3.357` (wallet release `7a2ec16e`). It is
the same wallet file as the 0.3.360 candidate entry below, with the same SHA-256.
Set it up with one line: see Get started in the README. To update an older
version, see Update in the README. The candidate entries below for 0.3.360,
0.3.359 and 0.3.358 list each change since 0.3.357.

## 2026-12-15: wallet release `f94e4f7c`, npm `shinjuku@0.3.360` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version `0.3.357`. To try the candidate, install its
exact version. It is `0.3.359` with these changes:

- Tor starts again after a long time without use. Before, when the wallet's
  Tor had run for 24 hours in all with no use, its next start stayed at 0%
  and the wallet said that Tor could not start.
- When your balance is too low for a private AI question, the message names
  the model and its price.
- When a model leaves the AI service's list while a paid question waits for
  its answer, the wallet says that the model can come back and that the same
  request then pays nothing twice.

## 2026-12-15: wallet release `eb3d9ffc`, npm `shinjuku@0.3.359` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version `0.3.357`. To try the candidate, install its
exact version. It is `0.3.358` with these changes:

- When the AI service gives a model a new version name, the wallet keeps
  your saved model, its number and its plain name. The first question after
  the change pays nothing: the wallet says the new price, and the next
  question is asked as usual.
- A question that names a model is answered by that model only. A model that
  left the list is refused before any payment.
- The private AI address for your other apps does not change the model by
  itself. When the saved model has a new version, it refuses before any
  payment and names the step that picks the new version.
- After an update, the wallet no longer says that it moved an AI app that is
  not on this computer.
- Setup also moves your AI apps back to its own version when they name a
  newer one.

## 2026-12-14: wallet release `40601bc8`, npm `shinjuku@0.3.358` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version `0.3.357`. To try the candidate, install its
exact version. It is `0.3.357` with these changes:

- When a check fails before a payment, the wallet says that this try paid
  nothing. When your balance is 0, the message names the price of the
  question you asked.
- Setup shows your AI apps in a short status list. It shows only the apps
  that are on this computer, and it asks yes or no questions.
- Esc and Ctrl+C stop setup while it shows its summary, before the next
  question. A key that you typed before a question appeared does not answer
  it. When you leave setup at a question, it names the line to type to go
  on.
- Setup's sentence on what 1 USDC pays for names the AI model beside each
  number.
- When two `shinjuku` commands of two versions are on this computer, setup
  names both, the terminal that runs each one, and the line to type.
- On Windows, an install line that PowerShell cut at the `&` sign stops
  before the wallet starts, and shows the line to type.
- One "Starting Tor" line for one command. A Tor that the wallet started
  and lost track of is stopped safely, and the wallet waits until its own
  Tor is ready.
- A command that was stopped by force keeps the wallet busy in fewer cases.
  On Linux, an ended process that nobody cleaned up no longer blocks the
  wallet or its Tor, and no longer blocks the stop of the private AI
  address.
- When one server does not give setup the start of your private history,
  setup asks a second one.

## 2026-12-14: wallet release `7a2ec16e`, npm `shinjuku@0.3.357` (stable, npm tag `latest`)

The new stable version. It replaces `0.3.335` (wallet release `c9fef54e`). It is
the same wallet file as the 0.3.357 candidate entry below, with the same SHA-256.
Set it up with one line: see Get started in the README. To update an older
version, see Update in the README. The candidate entries below, from the 0.3.357
entry down to the 0.3.336 entry, list each change since 0.3.335.

## 2026-12-13: wallet release `7a2ec16e`, npm `shinjuku@0.3.357` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version. To try the candidate, install its exact
version. It is `0.3.356` with these changes:

- After an update, setup moves your AI apps to the new version by itself,
  and so does the home screen when you open it. One line says it for each
  app. Before, setup said that the app had this wallet already, and the app
  stayed on the old version.
- The private AI address answers until its limit is really spent. After an
  update it could refuse every question after its first paid one, when you
  had set a limit for any 24 hours. Your 24-hour limit now stays a 24-hour
  limit, and the line after the update names the limits, for example: "Its
  limits: 1 USDC in any 24 hours. It has no limit of its own until it stops."
- `shinjuku infer start --max-session` works beside a limit for any 24 hours
  that is higher. When the two limits you type do not fit together, it says
  which one to change.
- The update notice of a wallet from the one-line install names the step
  that works: run the install line again, then restart the app. If setup
  asks you to close the app first, close it.
- The typed commands in Hermes, for example `/shinjuku-balance` and
  `/shinjuku-ask`, answer again on the current Hermes. Before, they said
  "Not run: Hermes did not get your OK for this step" and showed no
  question.
- When you decline a price check in Hermes, the wallet does not pay that
  service, also when its address is written another way. Allow the price
  check of that service to pay it.
- The AI model list shows a price that covers a real short question of
  about 100 characters. Before, each model cost a little more than its
  price in the list. A much longer question still costs more.
- Shinjuku says that a long AI chat can cost several times more after a
  break of a few hours.
- When a question finishes its own earlier payment into your AI credit
  (beta), the wallet names the added money.
- The messages about Node.js say in plain words which version you need.

## 2026-12-12: wallet release `70296358`, npm `shinjuku@0.3.356` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version. To try the candidate, install its exact
version. It is `0.3.355` with these changes:

- An AI question that comes right after a payment into your AI credit (beta)
  can now add to the credit again. Before, the wallet could pay the full
  price of that answer in place of the credit price.
- An AI question that needs many small parts of your AI credit now uses the
  largest parts first. Before, with more than 64 small parts, it could be
  paid at the full price beside credit that covers it.
- When an AI question finishes an earlier payment into your AI credit, the
  wallet now says so in each case, also when that question is then refused.
- A payment that the wallet confirmed later from the blockchain now shows
  the time when it began, not the time of that check.
- When the private AI address started again in the middle of an answer, a
  refusal now says "at least" before the number of steps already paid.

## 2026-12-12: wallet release `1052d381`, npm `shinjuku@0.3.355` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version. To try the candidate, install its exact
version. It is `0.3.354` with these changes:

- A payment into your AI credit (beta) that was cut, for example when the
  program closed, is now finished at your next AI question. Before, it could
  stay open with no end. Until it is finished, your payments list shows it
  as "coming", not as done.
- Each private AI question now gives the model the facts about who serves
  it, who can read it and who pays. A model asked about this answers from
  those facts, not from a guess.
- When your balance is low, the wallet can move what is left of it into your
  AI credit, so an answer with several tool steps is not refused too early.
- When an AI question needs more money, the wallet names the real cause, the
  tool steps already paid, and an amount that lets you send the question
  again.
- The approval check of Hermes Agent now works with the models that can
  answer without thinking first. Before, the wallet refused that small
  question.
- A stop of the private AI address no longer waits for a step that your chat
  app left. While a payment is finishing, the stop screen says so.
- The home screen names Hermes Agent when it uses your private AI, and the
  limits question says that "none" means no limit.

## 2026-12-11: wallet release `d73fcd4e`, npm `shinjuku@0.3.354` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version. To try the candidate, install its exact
version. It is `0.3.353` with these changes:

- The refund screen of your AI credit says whole sentences. When the same
  screen reads your private balance from the chain, it no longer says
  "after the wallet's next balance read".
- The private AI address answers your second and later questions to the
  same model sooner: the wallet uses the amount it set aside for your last
  answered question as the estimate for the next one.

## 2026-12-11: wallet release `6bdcfacd`, npm `shinjuku@0.3.353` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version. To try the candidate, install its exact
version. It is `0.3.352` with these changes:

- When the wallet has no backup yet and money is already in it, the home
  screen says that the wallet holds money and asks you to save a backup
  now (it no longer says "before you add money").
- The limits screen says that its total counts money moved into your AI
  credit, and how much of it is still in the credit.
- AI credit rows in your payments show six decimals and line up with the
  other rows.
- When you stop the private AI address, a Hermes question with tool steps
  that is under way can finish.
- When the private AI address starts, it adds nothing to your AI credit if
  the credit covers your last question twice.
- Setup's question about your AI apps is shorter, and it tells adding the
  wallet to Hermes apart from private AI in Hermes, with one way to get it.
- Adding money from the home screen shows six lines before the QR code.
- The private AI address screen of the home screen is shorter: the three
  lines for your AI app, what the address paid and moved into your AI
  credit, and one key line to go back, stop it or make a new key.
- The end of setup is short: what is set up, one line for each choice, and
  one next step.

## 2026-12-10: wallet release `b5cd282f`, npm `shinjuku@0.3.352` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version. To try the candidate, install its exact
version. It is `0.3.351` with these changes:

- Stopping your private AI address now waits for an answer that is under
  way, so that answer is not cut off. The stop says at once that an
  answer is under way.
- The first private AI answer after a start no longer waits for money to
  move into your AI credit: the address adds it at the start.
- When your private balance is too small for the next AI credit amount,
  the answer says why, the full price it paid, and the amount to add so
  that later answers use the AI credit.
- A model name that is not one of Shinjuku's private models is refused,
  and nothing is paid. Before, the saved model answered it. A model that
  one request names now answers that request only and does not change
  the model you saved.
- Shorter words when a question with tools costs more than you hold: one
  line for each way on.
- The limits screen says that money counts when it moves into your AI
  credit.
- Setup says "if it asks for your key" for the Hermes private AI step.
- The home screen says where AI credit money goes back to: your private
  balance.

## 2026-12-10: wallet release `acba5698`, npm `shinjuku@0.3.351` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version. To try the candidate, install its exact
version. It is `0.3.350` with these changes:

- A question from Hermes to the Ergo or Ling 3.2 model is answered. Before,
  the private AI address refused it, because Hermes asks for a reasoning
  setting that those models do not offer. The address now leaves that
  setting out.
- Money that arrives by a pay-me link says that it can pay after one
  add-funds step.
- On Linux, `source ~/.bashrc` in the window where you installed now finds
  the `shinjuku` command, also in an ssh login or a tmux window. Before,
  only a new terminal found it.

## 2026-12-10: wallet release `1fb23192`, npm `shinjuku@0.3.350` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version. To try the candidate, install its exact
version. It is `0.3.349` with these changes:

- Your limit for any 24 hours counts at once in a chat and in the private
  AI address for your other apps: a limit you set or raise while they run
  counts at the next question, with no restart.
- A private AI address started under a limit for any 24 hours answers
  every question that fits the limit. Before, it refused each question
  after its first paid one.
- When the limits file cannot be read, the wallet keeps the lower limit it
  knew and says why.
- A question paid from your AI credit starts sooner: the wallet reads its
  file fewer times first.
- The backup check when the wallet starts is faster.
- The wallet keeps a smaller record of each finished AI credit question.

## 2026-12-10: wallet release `752625b6`, npm `shinjuku@0.3.349` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version. To try the candidate, install its exact
version. It is `0.3.348` with these changes:

- A private AI question paid from your AI credit, with Tor on: when no
  answer comes after 15 seconds, the wallet asks Shinjuku's server about
  that question over another Tor circuit. It sends the same question
  again, with the same request id, only when the server says that it
  never got it.
- With Tor on, the wallet prepares the Tor connection for a credit
  question while it reads the price, so the question waits less.
- After setup, the lines about Tor's start (the wait note, a failure,
  and the way on without Tor) break at spaces to fit the terminal.

## 2026-12-08: wallet release `d948127a`, npm `shinjuku@0.3.348` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version. To try the candidate, install its exact
version. It is `0.3.347` with these changes:

- Setup with Tor on a computer where a firewall or an antivirus stops
  Tor's connections: setup no longer ends with an error. It asks you to
  try Tor again or to set up without Tor, and it says what stops Tor.
  Without Tor, Shinjuku's server sees your IP address (it keeps no log
  of it). While Tor waits, a note says what happens, and setup asks
  sooner when Tor itself reports the cause.
- When Tor cannot reach the Tor network after setup, a command in the
  terminal now says how to go on without Tor for now: turn Tor off
  with [o] on the shinjuku home screen.
- When the wallet starts, it marks payments of an earlier run as final
  before your first payment needs them. This helps when another request
  comes first. A payment that is the first request of a new start still
  waits for that step as before.

## 2026-12-07: wallet release `1b6b1910`, npm `shinjuku@0.3.347` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version. To try the candidate, install its exact
version. It is `0.3.346` with these changes:

- AI credit (beta) with a second copy of your wallet (for example a
  restore on another computer): when the other copy already used part
  of the credit, the wallet now checks your credit and tries it once
  more. Before, it paid that question at its full price from your
  private balance. While that check is not finished, the wallet shows
  your AI credit as "not checked yet", and your next question or
  balance read finishes the check. A copy that is far behind the other
  copy can still pay one question from your private balance.
- After a private AI question, the line names where the money came
  from right after "paid privately": your AI credit or your private
  balance. An answer that cost nothing from your AI credit says that
  nothing was charged.
- A top-up of your AI credit (beta) is now at least 0.25 USDC, and the
  wallet makes one only when your private balance is 0.50 USDC or more.
  It stays at most half of your private balance and inside your
  spending limits. Before, a top-up could be as small as 0.02 USDC.
- When Shinjuku's limit of unpaid AI requests a minute is reached, the
  wallet tells you how long to wait and asks again by itself. Ctrl+C
  during that wait stops the question, and nothing is paid.
- A restore of a wallet with AI credit (beta) reads the credit back
  faster. When its time runs out first, it says that your next balance
  read goes on from the part it saved. A restore asked to run without
  Tor is refused, and the message says what works.
- When Shinjuku's payment history is a few moments behind the network,
  the wallet's wait for it now ends as soon as it has caught up.

## 2026-12-07: wallet release `39ec580f`, npm `shinjuku@0.3.346` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version. To try the candidate, install its exact
version. It is `0.3.345` with these changes:

- Spending limits: when you raise or remove your total limit or your
  24-hour limit, the limit for one payment that it lowered comes back
  to the value you set. `shinjuku limits` now tells you when your agent
  app has its own lower limit for one payment, and how to remove it.
- When adding money to your AI credit (beta) would go past your limit
  for all payments, the wallet skips the top-up. It pays that question
  once from your private balance, and the message names your limit.
  Before, the message said only that the top-up "could not be made just
  now".
- Running setup again keeps the settings that setup does not ask about,
  and it keeps the spending limits that you chose.
- A private AI question that your limit for one payment stopped now
  tries your AI credit (beta) first after you raise the limit. Before,
  it was paid directly at its full price.
- When the same AI question is tried again while its first try is
  already set to be paid from your AI credit, the wallet stops the
  second try and says so in plain words: ask a new question.
- A restore of a wallet with much AI credit (beta) history now waits
  for Shinjuku's limit of reads a minute and tells you, and reads the
  whole credit back. If the time runs out first, it says so and keeps
  the part it read. Shinjuku now allows six times more of these reads
  a minute (120, it was 20), so only a very long history waits.
- Your balance now shows AI credit (beta) that came back from a stopped
  question, with no need to ask a new question.
- When the AI provider refuses a question for a moment, Shinjuku now
  asks one more time, so you can get your answer some seconds later.

## 2026-12-06: wallet release `70f1d4dd`, npm `shinjuku@0.3.345` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version. To try the candidate, install its exact
version. It is `0.3.344` with these changes:

- On Windows, the wallet's proof programs carry the code signature of
  Shinjuku Staition LLC, with a timestamp. The file's Digital Signatures
  tab names Shinjuku Staition LLC.
- `npm install -g shinjuku` now works on Linux and Windows when the
  computer's Node.js is too old for the wallet: at the first `shinjuku`
  command, Shinjuku installs itself with its own checked copy of Node.js,
  the same way as its one-line installer. Your own Node.js is not
  changed. The packages accept any Node.js from version 8 on, so npm no
  longer picks an older Shinjuku. On Windows, type `shinjuku` in Command
  Prompt: a default Windows PowerShell blocks the commands that npm
  installs.
- When a paid question to the private AI address for your apps got no
  answer, the wallet now decides from the chain, after a short wait,
  whether it was paid. The same question asked again after that wait is
  a new question, and the address no longer stays blocked until a
  restart.
- When the server pauses an AI credit (beta) top-up for a moment, the
  wallet tries the top-up again after the time the server names (30
  seconds), not after 5 minutes, and the message says so. The largest AI
  credit top-up is now 20 USDC (it was 5 USDC).
- Clearer messages in the private AI chat when a model is away, when the
  payment service cannot pay the network fee, and after an answer was
  lost: each says that nothing was paid and what to do next.
- After an update moves your private AI address to the new version,
  Shinjuku offers to start it when you open it.
- The price screen no longer prints payment history lines under a
  seller's refusal.

## 2026-12-06: wallet release `4d192d3f`, npm `shinjuku@0.3.344` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version. To try the candidate, install its exact
version. It is `0.3.343` with these changes:

- Setup's questions say what each answer does. The Tor question says that
  with yes the wallet first gets Tor once, straight from the Tor Project,
  which sees this computer's IP address. The question about your AI apps
  names, before you press Enter, each change that adding makes in each app
  and how to undo it (`shinjuku help setup`).
- The private AI address for your apps shows its answer length (an app
  that sets none gets 4,096 tokens; a longer answer can cost more) and its
  version. After an update, Shinjuku moves a running private AI address to
  the new version the next time you finish setup or open Shinjuku, with
  the same address and key.
- A refusal that the private AI address sends into an app's chat comes in
  whole lines, so a narrow chat window no longer breaks it inside words.
- Once Tor runs, the wallet refuses every direct connection to the
  internet that does not go through Tor, also one made with Node.js's own
  web modules. The wallet's restart of Tor after an onion stops answering
  now waits for the old Tor to end.
- A seller service that does not use Tor is named so on the home screen's
  privacy row and in the Tor screen (press o).

## 2026-12-05: wallet release `3e136599`, npm `shinjuku@0.3.343` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version. To try the candidate, install its exact
version. It is `0.3.342` with these changes:

- With Tor on, `shinjuku infer models`, `shinjuku remove-from` and
  `shinjuku uninstall` made one read of the blockchain without Tor, before
  Tor started. The read went to Shinjuku's own server and held no wallet
  address and no key. They no longer make that read without Tor.
- Setup's question about adding Shinjuku to your AI apps now says what
  adding does: that app's AI gets the wallet's tools (your balance and
  payments), and adding pays nothing. For Hermes, it says whether private
  AI in Hermes is already on through Hermes's own Shinjuku plugin. The end
  of setup and the screen for adding apps (press c) give the same facts,
  with separate steps for Hermes in a terminal and the Hermes desktop app.
- When an app sends the same message again and its paid answer is more
  than 10 minutes old, the private AI address answers it as a new question
  with one new payment, also after the address restarted. Before, an app
  could get a refusal for that message after a restart. The words for an
  answer that was not kept now name the 10 minutes.
- The private AI address screen names the wallet only when this computer
  has more than one wallet folder. With Tor on, when another Shinjuku
  address already uses the address's place, the wallet names it as
  Shinjuku.

## 2026-12-05: wallet release `5975cb5c`, npm `shinjuku@0.3.342` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version. To try the candidate, install its exact
version. It is `0.3.341` with these changes:

- The private AI address for your apps answers two more cases as a plain
  chat answer. A message that was already paid once says that nothing
  more was paid. An answer that was lost when the address restarted says
  so: type the question again as a new message, and it is paid once.
- When Shinjuku has just upgraded its payment program and your wallet
  cannot check the new version yet, the private AI address says so in
  plain words and asks you to send the message again in a minute. It
  never pays one message twice.
- When another program, or another Shinjuku private AI address, already
  uses the place your address needs, the wallet says which one and what
  to do. Nothing is paid. A start that fails shows its reason in plain
  words.
- Payment times name their time zone.
- When a seller cannot receive the payment, the wallet asks Shinjuku once,
  not twice, so "Nothing was paid" comes sooner.
- In an agent app, the wallet's background check of the payment pool keeps
  one steady clock from the start. A payment no longer moves that clock.

## 2026-12-05: wallet release `a9a0321c`, npm `shinjuku@0.3.341` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version. To try the candidate, install its exact
version. It is `0.3.340` with these changes:

- The private AI address for your apps keeps the last model list it read.
  When a new read of the list fails, an app gets the kept list after 3
  seconds (for up to 24 hours), and the wallet tries the read again after
  5 seconds.
- In an app's chat, a refusal comes as a plain chat answer: Tor not ready,
  a busy AI provider, or your 24-hour spending limit. That answer is not
  paid.
- On Linux, the private AI address can start by itself each time you log
  in. The wallet asks once, after the address starts (Enter = yes).
  `shinjuku infer login` shows the setting; `shinjuku infer login on` and
  `shinjuku infer login off` change it.
- Turning Tor on or off on the home screen ([o]) restarts a running private
  AI address with the new setting, on the same port.
- When Shinjuku's server does not answer the wallet's read of its payment
  settings, or answers that it is busy, the wallet tries once more.

## 2026-12-05: wallet release `db354c52`, npm `shinjuku@0.3.340` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version. To try the candidate, install its exact
version. It is `0.3.339` with these changes:

- Setup says what USDC is where it first names it: a digital dollar,
  1 USDC is worth about 1 US dollar. The setup box in an agent app says
  the same.
- The private AI chat says each question's own price before it pays.
  A refusal names the limit it met and how to change it. Token prices
  are in plain words, and `/cost` and `/help cost` are shorter.
- The limits screen names Shinjuku's fee for a paid link from the
  fees it last read.
- A seller that cannot receive USDC is named in plain words: the fault
  is on the seller's side, and nothing was paid.
- Esc, or Enter with no link, at a home screen job's first question
  goes straight back to the home screen.
- The home screen's notice about an old Node.js version takes two rows,
  so a 120 x 30 window keeps your last payments. When rows are cut for
  room, the panel says how many more there are.
- Long questions break between words and fit the window.

## 2026-12-05: wallet release `26ace9bc`, npm `shinjuku@0.3.339` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version. To try the candidate, install its exact
version. It is `0.3.338` with these changes:

- When you pay a link and no answer comes back, the command says that
  the payment was sent and is still open. It names the price, how much
  of your balance it holds until it closes, and when it closes. You
  need to do nothing: the money that was not paid comes back by itself.
- A new payment that meets an earlier payment that is still open says
  when that payment closes, in plain words.
- Keys you type while the home screen reads your balance are kept for
  the next question.
- The private AI chat says what a price pays for: a short question, an
  answer of up to about 1,500 words, and a shorter answer costs the
  same.
- When an AI provider is busy, the wallet tries once more. If it is
  still busy, it says so with the model's name, and nothing is paid.
- After you make the USDC on your own address private, the balance
  read counts in place and shows your new private balance.
- The limits screen says that new limits count for every payment, in
  the terminal too.
- A paid link on the home screen that you answer with no ends with
  "nothing was paid".
- No empty screen shows before the home screen opens.
- A stop you choose yourself (a no, Esc or Ctrl+C) shows no error mark.

## 2026-12-04: wallet release `2c040042`, npm `shinjuku@0.3.338` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version. To try the candidate, install its exact
version. It is `0.3.337` with these changes:

- While a payment or a send runs in the terminal, one line shows its
  step and the seconds so far, and goes away when the result shows.
- When you type `shinjuku`, the opening goes straight to the home
  screen, with no empty terminal in between.
- When a paid service answers too late to take your payment, the
  answer says so and says that your money comes back by itself.
- A paid service's own words reach your AI only when they help to fix
  a refused request.
- The private AI chat tries the list of AI models once more over new
  Tor connections before it stops. If it stops, it says only: try
  again with `shinjuku chat`.
- A spending limit typed in an AI app's own Shinjuku settings can make
  that app's limit lower, never higher.
- Turning Tor on or off names each AI app that uses this wallet, and
  how to restart it.
- Plainer words on the limits screen, in setup and in AI app messages.
- The lines that a command prints after its screen closes keep the
  Shinjuku look.

## 2026-12-04: wallet release `9a915ef9`, npm `shinjuku@0.3.337` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version. To try the candidate, install its exact
version. It is `0.3.336` with these changes:

- When a paid service does not take a value in the address, the answer
  names the wrong value and the one the service takes, in quotes.
- A paid service can no longer put a sentence in front of your AI as an
  "example": an example is shown only when it is one short word or value.
- After the one-line install, the terminal says the line that starts
  Shinjuku in that same window.
- When adding funds waits for another wallet step, it says so in plain
  words and tries again by itself.

## 2026-12-04: wallet release `c9fef54e`, npm `shinjuku@0.3.335` (stable, npm tag `latest`)

The new stable version. It replaces `0.3.324` (wallet release `678b3514`). It is
the same wallet file as the 0.3.335 candidate entry below, with the same SHA-256.
Set it up with one line: see Get started in the README. The candidate
entries below, from the 0.3.335 entry down to the 0.3.325 entry, list each
change since 0.3.324.

## 2026-12-04: wallet release `2ad7e71d`, npm `shinjuku@0.3.336` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version. To try the candidate, install its exact
version. It is `0.3.335` with these changes:

- The wallet moves to Tor 16.0.3. It downloads and checks the new Tor
  before it stops the old one. If the new Tor does not install, the
  wallet keeps the old one and says so.
- The balance lines say why a part of the money cannot be spent yet,
  and what happens next.
- When you stop a send while it waits for another wallet command, the
  wallet says that this run sent nothing.

## 2026-12-03: wallet release `c9fef54e`, npm `shinjuku@0.3.335` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.324. To try the candidate, install its
exact version. It is `0.3.334` with these changes:

- Esc and Ctrl+C end more of setup's waits, with a clear line about what
  stopped and how to go on. On Windows, those waits no longer ask
  "Terminate batch job (Y/N)?".
- A key that you press before a question no longer answers it.
- The wallet's lock repairs itself after a step was ended by force.
- The wallet names each private AI model by its plain name.

## 2026-12-03: wallet release `a62c6154`, npm `shinjuku@0.3.334` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.324. To try the candidate, install its
exact version. It is `0.3.333` with these changes:

- On Windows, Ctrl+C in a wait no longer makes the window ask "Terminate batch
  job (Y/N)?".
- A server that runs in your window stops with the q key. Ctrl+C works too.
- Setup's questions say what Enter and Esc do, and a step that you skip tells
  you which key turns it on later.
- The private AI address lists 4,096 tokens as the answer length. When an app
  asks for a longer answer, the answer says what that can cost.

## 2026-12-03: wallet release `f5f772ac`, npm `shinjuku@0.3.333` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.324. To try the candidate, install its
exact version. It is `0.3.332` with these changes:

- A second setup asks about Tor again, and each question says what Enter does.
- The AI chat says before the first question that each message costs money.
- A paid answer in JSON is shown with line breaks, so it is easier to read.
- Setup's last lines name the AI apps on the computer that can still be added,
  and an app that you skip is no error.
- On Windows, a window that does not know the `shinjuku` command says so after
  setup.

## 2026-12-03: wallet release `5e5df248`, npm `shinjuku@0.3.332` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.324. To try the candidate, install its
exact version. It is `0.3.331` with these changes:

- A payment that was prepared and never sent gives its money back by itself
  when its price ends. Your balance says how much is set aside, and until when.
- The AI chat keeps the last checked price for 24 hours and shows when it was
  checked.
- Failure texts use plain words.
- On Windows, the window title says what runs during install and setup.

## 2026-12-03: wallet release `42542314`, npm `shinjuku@0.3.331` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.324. To try the candidate, install its
exact version. It is `0.3.330` with these changes:

- The home screen has a larger layout in a large window (from 171 columns
  and 40 rows).
- The page of the private AI address can make a new key. The old key stops
  working.
- A skipped money question in setup says that no money was added, and shows
  the balance when there is one.

## 2026-12-03: wallet release `b4125391`, npm `shinjuku@0.3.330` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.324. To try the candidate, install its
exact version. It is `0.3.329` with these changes:

- The help page fits the window, and it marks as beta only the links of a
  Shinjuku wallet.
- The home screen says when a setup file is missing or has a wrong size, and
  shows the key that finishes setup.
- The last screen of setup names the reason when an agent app was not added.
- The add-money screen of setup shows the whole QR code with the address.
- The questions before a send say that Enter means no.
- A refused AI question in an agent chat names steps you can do there, with
  no terminal command.

## 2026-12-02: wallet release `0e324d89`, npm `shinjuku@0.3.329` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.324. To try the candidate, install its
exact version. It is `0.3.328` with these changes:

- The home screen shows its keys in four groups in a window of 120 columns or
  more. A small window keeps the balance.
- Esc goes back at the AI model list, in a chat with no question, and at the
  question that turns Tor off. Nothing changes.
- The logo stays whole while setup waits for Tor, and setup ends with one line
  for each agent app.
- Help pages mark the beta features.

## 2026-12-02: wallet release `3f824062`, npm `shinjuku@0.3.328` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.324. To try the candidate, install its
exact version. It is `0.3.327` with these changes:

- The home screen shows all its sections in a window narrower than 120
  columns.
- A setup that was stopped says what it kept and how to go on. A slow server
  answer stays on the moving status line.
- Setup stops before any download when the folder holds a wallet that it
  cannot open.
- Spending limits: pressing Enter keeps the limits you did not change.
- `shinjuku payments` lists your past payments.
- Shorter help, setup and AI chat text. In the AI chat, each answer's line
  says what paid for it.

## 2026-12-02: wallet release `b4aff4e4`, npm `shinjuku@0.3.327` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.324. To try the candidate, install its
exact version. It is `0.3.326` with these changes:

- The first setup in a terminal shows shorter screens: one line and one
  moving status line while you wait. `--verbose` shows every line.
- When the Tor download is cut, setup tries it again, up to 3 times. If it
  still fails, the message says what went wrong.
- Setup checks its signed file list again when it could not read it.
- The home screen, help and AI chat fit an 80-column window, with shorter
  words.
- In the AI chat, Esc at an empty line shows the prompt once.

## 2026-12-02: wallet release `bb5cc654`, npm `shinjuku@0.3.326` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.324. To try the candidate, install its
exact version. It is `0.3.325` with these changes:

- Before setup asks about money, it says about how many short private AI
  questions 1 USDC pays for now. Setup ends with one question: with money
  ready, it offers your first private AI question; with no money yet, it
  says how to add money and offers to open Shinjuku.
- Adding money says to pick the network named Solana at an exchange, and
  says when the money is ready to spend.
- In the AI chat opened from the home screen, Esc at an empty line goes
  back to the home screen.

## 2026-12-02: wallet release `4495f3b0`, npm `shinjuku@0.3.325` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.324. To try the candidate, install its
exact version. It is `0.3.324` with these changes:

- Your balance (`shinjuku balance` and the home screen) reads the chain
  again when its last read is a minute old, so USDC that reached your
  private balance shows, and a line says by how much it went up.
- On Windows, the wallet's own Tor keeps running when an AI app restarts
  the wallet, so the next request does not wait for a new Tor.

## 2026-12-02: wallet release `678b3514`, npm `shinjuku@0.3.324` (stable, npm tag `latest`)

The new stable version. It replaces `0.3.322` (wallet release `ab8896af`). It is
the same wallet file as the 0.3.324 candidate below, with the same SHA-256.
Set it up with `npx -y shinjuku setup` (Windows: `npm.cmd install -g shinjuku`,
then `shinjuku.cmd setup`). The candidate entries below, from the 0.3.324
entry down to the entry after 0.3.322, list each change since 0.3.322.

## 2026-12-02: wallet release `678b3514`, npm `shinjuku@0.3.324` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.322. To try the candidate, install its
exact version. It is `0.3.323` with these changes:

- Setup's backup step offers a folder window only on a computer that can
  open one. Elsewhere it asks you to pick a place from a list or to type a
  folder, and it says a window opens only when one does.
- The AI model list names each model's zero-data-retention state as Lyber
  states it, with one discount line for the whole list.

## 2026-12-01: wallet release `3d933751`, npm `shinjuku@0.3.323` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.322. To try the candidate, install its
exact version. It is `0.3.322` with this change:

- A private balance below one cent cannot go out by itself, also as a
  typed amount: every way to send refuses it and sends nothing, as a send
  of all does. Before, a typed amount of it could go out. It stays in your
  private balance and pays AI answers and seller payments.

## 2026-12-01: wallet release `ab8896af`, npm `shinjuku@0.3.322` (stable, npm tag `latest`)

The new stable version. It replaces `0.3.281` (wallet release `8d5479bf`). It is
the same wallet file as the 0.3.322 candidate below, with the same SHA-256.
Set it up with `npx -y shinjuku setup` (Windows: `npm.cmd install -g shinjuku`,
then `shinjuku.cmd setup`). The candidate entries below, from the 0.3.322
entry down to the entry after 0.3.281, list each change since 0.3.281.

## 2026-12-01: wallet release `ab8896af`, npm `shinjuku@0.3.322` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.321` with these changes:

- A first setup in a terminal asks fewer questions. It asks no spending
  limit and no own address, and it installs the `shinjuku` command with
  no question.
- With Tor on, setup downloads the wallet package over Tor in parts on
  six Tor routes, checks it, and gives it to npm, in place of one download
  on one route. When that fails, npm downloads it as before.
- On Windows, setup gives npm each path whole, also a path with `&`, `(`,
  `)` or `!` in it.
- The backup step opens your computer's own folder window, and the backup
  goes to exactly the folder you pick. Esc at that question goes back. The
  key `B` on the home screen opens the same window.
- An AI answer names a service fee only when there is one, and the AI
  discount words name the rates.

## 2026-12-01: wallet release `57e27ea4`, npm `shinjuku@0.3.321` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.320` with these changes:

- Setup asks fewer and plainer questions. Each question says what Enter
  does. The list of agent apps puts the two most used apps first and ticks
  only those (`a` ticks all, `n` unticks all). The backup step asks one
  question, and there is one question about adding money.
- At the end, setup names the apps you picked in plain words and reads
  back each app entry it wrote. An app that was only partly added says
  "partly added" and what to do in that app.
- The terminal chat keeps its command line in sight in narrow windows (a
  shorter line, down to `/help · /exit`). Pressing 1 or 2 picks the chat
  mode at once, with no Enter.
- When you send all of your balance, the part below one cent stays in your
  private balance. The words now say what it is still good for: it pays AI
  answers and seller payments, together with any money you add later.
- When your agent app blocks a wallet tool, or you reject its approval
  question, your AI tells you that you said no. It never suggests looser
  approval settings or another way around the question.

## 2026-12-01: wallet release `b3ed03d6`, npm `shinjuku@0.3.320` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.319` with these changes:

- A pay-me link takes one payment, like an invoice. When your wallet
  already paid a link, paying it again in the terminal or through your AI
  says, for example, "This link was already paid (0.01 USDC, 16:34 UTC,
  transaction ...). Nothing was paid again. To pay this person again, ask
  them for a new link." Nothing is paid twice. When you ask your AI
  whether a link was paid, it asks the wallet about that exact link
  (and asks you first if paying it would send money), not the list of
  past payments.
- In the terminal's "pay a link" job, text that is not a link says so in
  plain words, with an example of a link. Restore checks that the
  recovery file opens before it changes anything. A number that is not
  in a menu is asked again.
- When a seller takes a network this wallet cannot pay on, the wallet
  names that network.

## 2026-12-01: wallet release `5ace8767`, npm `shinjuku@0.3.319` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.317` with these changes:

- When you pay a link that asks for no payment, the terminal says, for
  example, "This page (example.com) asks for no payment. Nothing was
  paid." and shows a short text preview of the page, not its code. An
  error page says so first.
- When the private AI needs a moment, your AI says to ask again in a
  minute.
- Setup says that the wallet's panel in your AI app is closed the first
  time the app starts, and where to open it.
- Your receipts show where each send went, so your AI no longer takes an
  older send for the payment you just asked for. Cancelling a send names
  its address.

## 2026-12-01: wallet release `86c83e23`, npm `shinjuku@0.3.317` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.316` with these changes:

- When a send or a payment question was left open by an app that closed,
  or before the computer restarted, your new yes now goes through.
- When a send or a payment ends without your answer, your AI tells you
  nothing was sent and asks you to say "try again", so you see a fresh
  question.

## 2026-12-01: wallet release `94bd515c`, npm `shinjuku@0.3.316` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.315` with these changes:

- Setting up the private AI keeps one copy of its plugin in your AI app.
  Before, an app that already had the plugin could list it twice.
- When the private AI stops before a costly question, it names the model
  the way the AI app's own model list shows it.
- Setup says where the wallet's tab is in your AI app: beside its Files
  tab in the right sidebar.

## 2026-12-01: wallet release `8faff317`, npm `shinjuku@0.3.315` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.314` with these changes:

- In the private AI chat, `/exit` (or `/quit`, `/q`) typed at the first
  question ends the chat with one line. Before, it also said a chat mode
  was picked.
- When an AI app shows a send, it says "nothing was sent" only when the
  wallet said so. When the wallet's words leave it open, the app says it
  cannot tell yet, and it shows the wallet's own wait lines first.
- Your balance shows right away after several AI answers in a row.
- The wallet no longer pauses for seconds after a payment while it checks
  its history.
- When the private AI suggests another model to pick, it names that model
  the way the AI app's own model list shows it.
- When you type your whole balance in an AI app's send, the wallet sends
  all of it in whole cents and says how much stays below one cent.
- The `send` command's JSON answer names your private balance after the
  send, and on a send of all the part below one cent that stays.
- Setting up the private AI in a fresh AI app install works on the first
  try again.

## 2026-12-01: wallet release `f8d6b93f`, npm `shinjuku@0.3.314` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.313` with these changes:

- The private AI answers faster after its first question. When the wallet
  did not know its balance yet, each answer was paid on its own (25 to 33
  seconds for an AI app's answer with Tor); now the wallet reads the
  balance once, and later answers took about 8 to 9 seconds in our test.
- The private AI chat's first line says "Tor on" when Tor works. Before,
  it could say "Tor not working" over a line that only said Tor was slow.
- When an AI app is still getting part of your balance ready in the
  background, a send or a payment waits for it (one line, at most two
  minutes) and then goes on, instead of stopping with "busy".
- When your balance is too small for a price, or not read yet, the AI app
  says so and does not ask you to approve that payment.
- A pay link with no private address is refused with one plain sentence,
  and nothing is sent. The AI app does not send to the address in the link
  unless you ask for that after you hear it.
- Over Tor, a seller that no Tor route reaches ends in about 20 seconds
  (before: about 45), and nothing is paid.
- When most Tor routes to a site are silent, the words say it "may block
  most Tor routes", and the wallet offers another seller or a try on new
  routes.
- Reading a URL that was free at its price check pays nothing. If the URL
  asks a price by then, the wallet says so and pays nothing.
- An AI question during a short restart of Shinjuku's server waits a few
  seconds and goes through, instead of failing.
- After an update, setup tells you to restart the AI app, and a private AI
  address of an older version is replaced by the new one.
- Setup no longer says the program for AI apps "is not ready" when it is
  saved and ready.
## 2026-11-30: wallet release `323d6714`, npm `shinjuku@0.3.313` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.312` with these changes:

- "Pay a link" on the home screen works with a seller that asks for a
  filled-in form: the wallet asks the seller's questions one at a time in
  plain words, shows the price, and pays only after you answer y.
- Over Tor, the wallet stops trying a seller after four Tor routes when
  none of them answered, and says that nothing was paid.
- The home screen lists every AI app that has this wallet, also an app
  whose entry starts the saved wallet program directly, and names an app
  it cannot read instead of leaving it out.
- A send of your whole balance goes out in whole cents also when you type
  the exact amount, as `all` does. The question says why, and that the
  part below one cent pays your next payment.
- A pay-me link below 0.01 USDC gets one plain sentence: the smallest
  amount, and what to ask for instead.
- An AI app checks the price before it pays, and a payment cap you set
  stays your cap in every answer.
- An AI app finds, prices and pays a paid service only when you ask for
  it. When a seller cannot be paid, it offers you another seller instead
  of paying one by itself.
- A Windows folder path in a `--json` line keeps the line valid JSON.
- A wallet with a new Tor reaches Shinjuku's server more reliably: it tries
  all of the server's Tor addresses at once and keeps the first that answers.
- When Shinjuku's server does not answer the wallet's settings read, the
  wallet says that it got no answer, and never that the settings are not
  valid.
## 2026-11-30: wallet release `aefd3cbb`, npm `shinjuku@0.3.312` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.311` with these changes:

- A payment over Tor to a seller that did not answer tries again on a new
  Tor route while the payment has time. Nothing is paid on a route that
  got no answer.
- A new Tor route for one payment no longer cuts the open requests of
  other payments.
- A payment to a link that the seller did not answer says so in plain
  words: that nothing was paid, how many tries the wallet made, and the
  one step to take next.
- While the wallet tries a new Tor route, a line says so, also in AI
  apps.
- `add-funds`, `pay-me` and `shield` take the amount alone, for example
  `shinjuku add-funds 0.05`, as `unshield` does.
- A send with a balance of 0 USDC says it never started and names the
  step to add money.
- The list of AI apps in setup says which apps have this wallet already,
  and which have an entry of another wallet folder.
- An install error from npm is read from npm's own line, so a time-out
  on the network gets another try.

## 2026-11-29: wallet release `a91f05b5`, npm `shinjuku@0.3.311` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.300` with these changes:

- The end of setup names the AI apps that can start the wallet, also
  when the wallet program could not be saved on this computer, and the
  one step that fixes it for the other apps.
- When the download of the wallet program over Tor fails, setup does not
  download it again for each AI app.
- The download over Tor tries a new route when a route cannot reach npm,
  gives each try more time, and stops within a few minutes.
- While the wallet waits for a deposit, a line under the wait counts down to
  the next check and says when a check runs.
- The QR code for a deposit follows the window when it gets smaller or
  larger; a window too short for the code shows the address.
- The chat draws its recent lines again after the window changes size.
- Setup asks before it changes an AI app entry that another wallet
  folder wrote, and keeps that entry when it cannot ask.
- A payment your private balance cannot pay names what it needs (the
  seller's price plus Shinjuku's fee), what you can spend now, and the
  least amount to add.
- A send of the whole balance that sends less than its question named
  says so, with both amounts.
- The line that says a server asked the wallet to slow down shows again
  while that wait goes on.
- A balance read that could not reach the chain shows the older number
  with one line that says so, and no error lines above it.
- A warning about deposit addresses that were not checked names its
  reason in plain words.
- A first balance read of a long private history shows its progress
  from the start.
- Setup that adds an AI app which is not on this computer yet writes the
  app's entry and says that the app is not on this computer.
- A history read or a balance read whose connection timed out tries
  again by time.
- More answers for agent apps name no clock time.
- A private AI question names the price Shinjuku quoted for a short
  question to that model, with its time, before it pays.
- A wallet with no payment limit never shows that as a price limit in
  any message.
- An AI app on this computer starts the wallet after setup, also after
  you run setup a second time.
- Setup says an AI app has the wallet only after that app started this
  exact wallet version, and it names any app it could not add.
- A private AI question that meets a busy AI service waits and asks
  again; it no longer ends with no answer and no words.
- A private AI question asked by an app gets its refusal as one line the
  app can read.
- A payment that waits to try again, or to read a refused payment again,
  stays open until it has its answer; before, that wait could end it
  with no words.
- A send or a payment that got no answer from the network goes on by
  itself while its time allows, and it never sends twice.
- Every retry goes by time, not by a fixed count: setup's downloads, the
  Tor download, the install of the shinjuku command, Tor restarts, add
  funds and balance reads.
- A balance from an old read is read again from the chain first. When
  that read fails, the wallet says the number is from an older read.
- A send of the whole balance reads it from the chain before it asks.
- A refusal for a too-low balance gives the number read from the chain
  just now.
- A send that failed before it signed anything no longer asks about an
  earlier send on the next run.
- Long waits show a line while they wait.
- Add funds draws its screen again without an old line after the window
  size changes.
- Add funds reads the history of private deposits again by itself when
  it does not answer (nothing was sent).
- A chain read whose connection fails is sent once more, as a read that
  timed out already was.
- A second send of the same amount to the same address, made while
  another window of the wallet sends it, sends nothing new.
- A Tor start that stalls early gets a restart.
- The wallet starts with about 80 MB less memory.
- Add funds names in plain words what did not answer when it tries
  again.
- A command that stops because a server did not answer says so in
  plain words, with the one step to take.
- Answers for agent apps no longer tell the agent to wait a number of
  seconds or minutes, or to ask again on a timer.

## 2026-11-28: wallet release `f4212d55`, npm `shinjuku@0.3.300` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.299` with these changes:

- Setup reaches its backup question sooner: its checks that an AI app can
  start the wallet end at once and start no work in the background.
- Add funds says what it does while it reads the wallet's deposit records
  and while it makes or checks the one-time address.
- Setup's check of the wallet program says so when it did not finish.
- The home screen's Tor question says to press Enter after the answer.

## 2026-11-28: wallet release `db5c8a74`, npm `shinjuku@0.3.299` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.298` with these changes:

- The private AI chat in the terminal shows its command line again after
  the window is maximized, restored or made smaller.
- Add funds shows the QR code again when a window that was too short for
  it is made taller.
- A balance refresh takes in USDC that arrived at an open add-funds
  address, and the add-funds address answer names the next steps.

## 2026-11-28: wallet release `e791c984`, npm `shinjuku@0.3.298` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.297` with these changes:

- A send typed in a terminal while another wallet command runs waits
  for that command, and never runs beside it.
- A terminal send of the same amount to the same address as a send in
  the last 10 minutes asks first.
- A send that was busy says "Nothing was sent" only when nothing went
  out; a send that went out in part says so.
- A wallet lock whose program stopped before a computer restart is free
  at the next start.
- Add funds no longer says "No deposit yet" beside a deposit that came
  in, and the help for sending all your money is clearer.

## 2026-11-28: wallet release `a881fa61`, npm `shinjuku@0.3.297` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.296` with these changes:

- The private AI chat keeps the Shinjuku line at the bottom of the
  window while its answers scroll, also after the window changes size.
- Two sends of the same amount to the same address, started at the
  same time, send once: the second one asks first.

## 2026-11-28: wallet release `b64705ea`, npm `shinjuku@0.3.296` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.295` with these changes:

- A send out of the wallet that cannot reach the network before it
  starts now says so in plain words: none of its money moved, and the
  same command can run again once the connection is back.
- A paid link in a terminal shows its paid line once, after the
  answer, with the seller's name.
- Clearer words in the private AI chat and in the balance lines.

## 2026-11-28: wallet release `d8205844`, npm `shinjuku@0.3.295` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.294` with these changes:

- A private AI question that comes while Shinjuku's AI address is busy
  now waits its turn for a short time instead of a refusal, and the
  wallet asks again by itself with the same request.
- Before a payment, the question shows the seller's price and
  Shinjuku's fee.
- A long paid answer shows its first 12 lines on the screen; the whole
  answer is in the saved file.
- Setup and the home screen use plain words: the steps after a link
  payment name the keys to press, and setup shows each file path on
  its own line.

## 2026-11-27: wallet release `408a7067`, npm `shinjuku@0.3.294` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.293` with one fix for the local AI address that
agent apps use: when your balance can pay for only one step of a question
that uses a tool, the question now stops before its first step, so
nothing is paid for an answer that could not finish, and the answer says
what to add. Asking the same question again goes on.

## 2026-11-27: wallet release `cb01aec6`, npm `shinjuku@0.3.293` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.292` with these fixes: a paid answer that is
longer than the terminal window shows its start, saves the whole answer
in your Downloads folder, and then says again what you paid; and a send
made right after another send no longer stops.

## 2026-11-27: wallet release `81158740`, npm `shinjuku@0.3.292` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.291` with internal changes only: the features
that this page lists work as in `0.3.291`.

## 2026-11-27: wallet release `ab25dddd`, npm `shinjuku@0.3.291` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.290` with these fixes: the balance names the
add-funds address that is still waiting for your deposit, and the add
money screen lists each part that is still on its way.

## 2026-11-27: wallet release `cc9a761a`, npm `shinjuku@0.3.290` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.289` with these fixes: over Tor, a request
that still waits for a slow connection goes to a faster route before it
sends anything, so the first payment waits less; an agent app on a Tor
wallet stays behind Tor; the receipt of
added funds names your deposit first, then the step that made it
private; AI answers name the model plainly and give the answer limit in
words.

## 2026-11-27: wallet release `2485b0b9`, npm `shinjuku@0.3.289` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.288` with these fixes: `shinjuku pay` asks with
GET unless you give it a body file; the add-funds QR code shows only when
the whole code fits the window; plainer words for the balance, payments,
sends, prices and the deposit wait; a stopped send is found again from
the wallet's own records.

## 2026-11-27: wallet release `94cb1313`, npm `shinjuku@0.3.288` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.287` with these fixes: the add-funds QR code
fits the window, or the wallet tells you to make the window taller;
after a payment or a send, the next step no longer asks for a backup
that you already saved; clearer words about how AI answers are paid;
an explorer link beside each transaction id.

## 2026-11-27: wallet release `229d3ba6`, npm `shinjuku@0.3.287` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.286` with fixes to how the wallet pays for AI
answers and to the words it shows for those payments.

## 2026-11-27: wallet release `018a63c2`, npm `shinjuku@0.3.286` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.285` with internal changes only: the features
that this page lists work as in `0.3.285`.

## 2026-11-27: wallet release `5084aaeb`, npm `shinjuku@0.3.285` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.284` with internal changes only: the features
that this page lists work as in `0.3.284`.

## 2026-11-26: wallet release `5b88e293`, npm `shinjuku@0.3.284` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
stays on the stable version 0.3.281. To try the candidate, install its
exact version. It is `0.3.283` with these changes.

### Changed

- When you send your whole balance, your agent now tells you in one line
  that the send goes out in whole cents, and how much stays in your private
  balance for the next payment. Before, the wallet asked the agent to say
  nothing about this step.
- When a large payment or send first gets your balance ready, your agent
  can now tell you what that step is when you ask: the wallet combines its
  private balance so one payment can spend it; nothing leaves the balance
  and there is no fee.

## 2026-11-26: wallet release `7e92f703`, npm `shinjuku@0.3.283` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
does not move. To try the candidate, install its exact version. It is
`0.3.282` with these changes.

### Fixed

- When setup stops before it is done (for example when Tor does not start),
  the line it gives to run setup again starts with the `shinjuku` command
  when that command is this version. Before, it gave the longer `npx` line.
- When Tor stops making progress at 50% or more while it starts, the wallet
  now starts it again up to two times (before, once), inside the same
  five-minute limit.

## 2026-11-26: wallet release `0aff7421`, npm `shinjuku@0.3.282` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`, and the tag `latest`
does not move. To try the candidate, install its exact version. It is
`0.3.281` with these changes.

### Changed

- The privacy words now say exactly what the chain shows: no transaction
  names your wallet as the payer.
- When your private balance cannot pay an AI question, the answer names
  the price, your balance, and the models or shorter answers that fit.
- When an AI answer fails while Tor builds a new route to Shinjuku, the
  answer says so.

## 2026-11-26: wallet release `8d5479bf`, npm `shinjuku@0.3.281` (stable, npm tag `latest`)

The new stable version. It replaces `0.3.270` (wallet release `c1161b8c`). It is
the same wallet file as the 0.3.281 candidate below, with the same SHA-256.
Set it up with `npx -y shinjuku setup` (Windows: `npm.cmd install -g shinjuku`,
then `shinjuku.cmd setup`). The candidate entries below, from the 0.3.281
entry down to the entry after 0.3.270, list each change since 0.3.270.

## 2026-11-26: wallet release `8d5479bf`, npm `shinjuku@0.3.281` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.270` (wallet release `c1161b8c`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It is `0.3.280` with
these changes.

### Fixed

- After a payment into the AI credit, the question gets its own time to be
  paid from that credit. When the question is paid on its own instead, the
  answer names both payments.
- A payment into the AI credit is never more than the largest single
  payment your balance can make.
- When the AI credit is paid back and the payback does not reach us, the
  wallet sends it again by itself, and the balance never counts that USDC
  twice.

### Known issue

- If an older and a newer wallet send a private AI question with the same
  request id at the same moment, that one paid answer can be lost. You are
  never charged twice.

## 2026-11-26: wallet release `976640e2`, npm `shinjuku@0.3.280` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.270` (wallet release `c1161b8c`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It is `0.3.279` with
these changes.

### Fixed

- Right after AI credit is paid back into your private balance, the balance
  answer counts the paid-back amount, or says that it is still on its way.
- When a payment into the AI credit stops before anything is sent, the
  wallet drops it and pays the question by itself, and the balance answer
  says that the next AI question tries to finish or cancel such a payment.

### Known issue

- If an older and a newer wallet send a private AI question with the same
  request id at the same moment, that one paid answer can be lost. You are
  never charged twice.

## 2026-11-26: wallet release `098781a4`, npm `shinjuku@0.3.279` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.270` (wallet release `c1161b8c`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It is `0.3.278` with
these changes.

### Fixed

- When a private AI answer also moves USDC from your private balance into
  the AI credit, the answer now says so first, with the amount, and the
  balance answer names the credit beside your private balance. Credit that
  is paid back shows by name in your history and receipts.

### Known issue

- If an older and a newer wallet send a private AI question with the same
  request id at the same moment, that one paid answer can be lost. You are
  never charged twice.

## 2026-11-26: wallet release `34c90c6e`, npm `shinjuku@0.3.278` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.270` (wallet release `c1161b8c`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It is `0.3.277` with
these changes.

### Fixed

- When setup adds the wallet to Hermes, the Hermes app's connector list no
  longer shows "Needs authentication" for Shinjuku while the wallet starts.

### Known issue

- If an older and a newer wallet send a private AI question with the same
  request id at the same moment, that one paid answer can be lost. You are
  never charged twice.

## 2026-11-26: wallet release `1c5f6806`, npm `shinjuku@0.3.277` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.270` (wallet release `c1161b8c`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It is `0.3.276` with
these changes.

### Fixed

- When setup adds the wallet to Hermes, it says that an open Hermes loads the
  wallet by itself within a minute. If the wallet does not show, it says how
  to reload it: in the Hermes app, press Ctrl+K and choose "Restart gateway";
  in a Hermes terminal chat, type /reload-mcp.
- The wallet no longer gives a new request the request id of an earlier AI
  question, also when you asked that question in the terminal.

### Known issue

- If an older and a newer wallet send a private AI question with the same
  request id at the same moment, that one paid answer can be lost. You are
  never charged twice.

## 2026-11-25: wallet release `e60d4b59`, npm `shinjuku@0.3.276` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.270` (wallet release `c1161b8c`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It is `0.3.275` with
these changes.

### Fixed

- An AI model asked for with words of its name, such as "Kimi Private", is
  found. A name that fits no model is answered quickly, at no cost, with the
  models you can choose. A refusal over your payment limit names the model,
  and an answer's example of a switch names another model.
- The search for paid services answers in about 8,000 characters, so an agent
  app shows all of it. When results are left out, it says "Showing N of M".
- When setup only adds the wallet to one more agent app, it says what it
  changes.
- The setup-files download ends with one final progress line.

### Known issue

- If an older and a newer wallet send a private AI question with the same
  request id at the same moment, that one paid answer can be lost. You are
  never charged twice.

## 2026-11-25: wallet release `4b450601`, npm `shinjuku@0.3.275` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.270` (wallet release `c1161b8c`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It is `0.3.274` with
these changes.

### Fixed

- Setup saves the wallet's start copy before it adds the wallet to your agent
  apps, so each app check starts the wallet with no download. When Claude Code
  is not on this computer, setup says so in one line.
- When saving the start copy was cut off in the middle, setup installs it again
  before it checks an app, so the app starts the wallet.
- Setup lines no longer contradict each other.

### Known issue

- If an older and a newer wallet send a private AI question with the same
  request id at the same moment, that one paid answer can be lost. You are
  never charged twice.

## 2026-11-25: wallet release `f1f34fc3`, npm `shinjuku@0.3.274` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.270` (wallet release `c1161b8c`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It is `0.3.273` with
these changes.

### Fixed

- When an agent app sends an AI question again that was already answered
  from the AI credit, the answer says that nothing new was paid.
- After setup saves the start copy, the check of each agent app starts the
  wallet from that copy first, with no download, and setup no longer says it
  downloads the wallet again.
- When the check of an agent app finds no Node.js, setup no longer shows a
  download line.
- The last setup line for Hermes says that Hermes loads the wallet by itself.

### Known issue

- If an older and a newer wallet send a private AI question with the same
  request id at the same moment, that one paid answer can be lost. You are
  never charged twice.

## 2026-11-25: wallet release `e1e76821`, npm `shinjuku@0.3.273` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.270` (wallet release `c1161b8c`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It is `0.3.272` with
these changes.

### Changed

- Private AI answers are paid from a private AI credit: the wallet tops the
  credit up with one private payment when it runs short, and each answer then
  costs only what it used. This works with Tor on and with Tor off. The home
  screen and your receipts name such a payment "AI credit top-up".
- The terminal `shinjuku infer` pays from the same AI credit.
- `shinjuku infer serve` runs behind Tor by itself when Tor is on.
- The local AI address skips a request whose app has already left, before
  anything is asked or paid.
- The home screen shows each private AI payment in full beside its amount,
  with the model by its name.
- A search for paid services says how many results it shows.
- The wallet starts its background reads after your first payment answers.
- One privacy text everywhere for private AI: nothing is written to disk, and
  an answer is kept in memory for about 10 minutes so a resend gets it again.

### Fixed

- A seller with no USDC account is marked in every copy of its listing.
- A run that ends during a history read no longer prints a false refusal.

### Known issue

- If an older and a newer wallet send a private AI question with the same
  request id at the same moment, that one paid answer can be lost. You are
  never charged twice.

## 2026-11-25: wallet release `abf4c0b7`, npm `shinjuku@0.3.272` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.270` (wallet release `c1161b8c`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It is `0.3.270` with
these changes.

### Changed

- Setup adds Shinjuku to your AI apps from a checklist: Up and Down move,
  Space ticks or unticks an app, Enter adds the ticked apps, Esc adds none.
- At its end, setup says for each app whether it was added.
- Tor's start shows each step and ends on 100%. Setup asks for the optional
  spending limits again.
- `shinjuku add-funds` in a terminal shows one framed screen with the one-time
  address and its QR code.
- While a deposit waits, the balance answer says when the wallet checks again.
- Each payment in your receipts names its transaction.
- Private AI: pick a model by its plain name or by its number.
- `npm install -g shinjuku` works on Node.js 22.21 or later and on 24.0 or
  later.

### Fixed

- Windows: when `shinjuku` is not recognized after the install, the README
  says what to do.

## 2026-11-24: wallet release `c1161b8c`, npm `shinjuku@0.3.270` (stable, npm tag `latest`)

The new stable version. It replaces `0.3.269` (wallet release `5ad25174`). It is
the same wallet file as the 0.3.270 candidate below, with the same SHA-256.
Set it up with `npx -y shinjuku setup` (Windows: `npm.cmd install -g shinjuku`,
then `shinjuku.cmd setup`). The 0.3.270 entry below lists each change since
0.3.269.

## 2026-11-24: wallet release `c1161b8c`, npm `shinjuku@0.3.270` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.269` (wallet release `5ad25174`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It is `0.3.269` with
these changes.

### Fixed

- A wallet that holds only payments it received can send all of it out again.
  Before, "send all" from such a wallet could stop with "could not send from
  what it holds now".
- A one-time request (for example a balance read from an agent app that starts
  the wallet for each request) finishes its balance refresh before it ends, so
  the next answer is current.
- On Linux and macOS, in the window where setup ran, every command the wallet
  prints is the full path of the `shinjuku` command until a new terminal knows
  the plain name.
- A payment or send question that closes with no answer now says so: nothing
  was sent or paid, and you can ask again.

### Changed

- The local private AI address has no limit of its own. Only the spending
  limits that you set apply to it (setup and the private AI address screen say
  when none is set).
- An AI answer limit (`max_tokens`) goes to the AI model as you asked. A model
  that thinks before it answers refuses a limit that is too small before
  anything is paid, and the answer names the smallest limit that works.
- On a fresh Tor start, the private AI waits up to 30 seconds for the list of
  private AI models, and says so in plain words when it cannot read it.

## 2026-11-24: wallet release `5ad25174`, npm `shinjuku@0.3.269` (stable, npm tag `latest`)

The new stable version. It replaces `0.3.266` (wallet release `ef26aca4`). It is
the same wallet file as the 0.3.269 candidate below, with the same SHA-256.
Set it up with `npx -y shinjuku setup` (Windows: `npm.cmd install -g shinjuku`,
then `shinjuku.cmd setup`). The entries for 0.3.267, 0.3.268 and 0.3.269 below
list each change since 0.3.266.

## 2026-11-24: wallet release `5ad25174`, npm `shinjuku@0.3.269` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.266` (wallet release `ef26aca4`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It is `0.3.268` with
these changes.

### Fixed

- When Shinjuku completes a payment after your wallet stopped waiting for it,
  the wallet now reads the payment from the blockchain and records it as paid,
  and the next payment goes ahead. This was the known fault of `0.3.268`.
- Asking again with the same request after an answer was lost reads the
  blockchain first, so the same payment is never sent twice.
- Your payments list now shows the true state of a payment that Shinjuku
  could not finish.

### Changed

- The balance answer comes in about 3 seconds.
- The terminal chat and home screen redraw cleanly after a long input line,
  a Tor status line or a window resize.
- The private AI reads the current list of AI models when you ask.
- A "no" to a send is final in every app that uses the same wallet, and the
  24-hour send count is shared between them.
- The Hermes plugin starts the wallet you installed, so it follows your
  updates.

## 2026-11-24: wallet release `e1c009a7`, npm `shinjuku@0.3.268` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.266` (wallet release `ef26aca4`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It is `0.3.267` with
one fix.

### Fixed

- A payment that a seller's payment service turns away before anything is
  paid no longer keeps its money held and the wallet waiting. Once the
  blockchain shows that the payment never went out, the money is spendable
  again and the next payment goes ahead, by itself.

### Known

- Rarely, Shinjuku can finish a payment after your wallet stopped waiting for
  it. That wallet then holds new payments. The next version fixes this.

## 2026-11-23: wallet release `1fe9065b`, npm `shinjuku@0.3.267` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.266` (wallet release `ef26aca4`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- Setup is shorter to read: it names one size for the setup files, gives one
  backup step, and says once when it saved the wallet's start copy.
- The private AI address answers a resent request (the same request body sent
  again within 10 minutes with no `Idempotency-Key` header) with the same
  answer, and pays nothing new. An app that wants a new answer to the same
  question sends a new `Idempotency-Key` header.

### Fixed

- USDC that reaches an add-money address after it closed goes into your
  private balance by itself.
- A late deposit that cannot move yet is set aside, so it never holds up a new
  deposit.
- Before a send back to the wallet you added money from, the wallet asks you
  each time, also when its check is slow.
- If you stop at a send question, the answer says what is known about an
  earlier send of the same request.
- A backup the wallet cannot read shows as "not checked", not as "no backup".
- Ctrl+C at setup's backup question stops setup.
- A price check never offers to pay when your balance is below the total.

## 2026-11-23: wallet release `ef26aca4`, npm `shinjuku@0.3.266` (stable, npm tag `latest`)

The new stable version. It replaces `0.3.218` (wallet release `947a6309`). It is
the same wallet file as the 0.3.266 candidate below, with the same SHA-256.
Install it with `npm install -g shinjuku` (Windows: `npm.cmd install -g shinjuku`),
then `shinjuku setup` (Windows: `shinjuku.cmd setup`). The entries from 0.3.219
to 0.3.266 below list each change since 0.3.218.

## 2026-11-22: wallet release `ef26aca4`, npm `shinjuku@0.3.266` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- Setup on a new computer is faster. Each release checks the proof files in
  full once, so setup no longer spends more than a minute on that check. A set
  of proof files that you trust by hand still gets the full check at setup.
- With Tor on, your agent app starts the copy of the wallet that setup saved
  in the wallet's own folder, and npm sends nothing, not even its own check
  for a newer npm. Cleaning npm's cache no longer stops the wallet.
- The balance and payment history answers say first that reading them moves
  no money.

### Fixed

- A send whose network dropped goes on by itself and never sends more than you
  asked. A send that gets no answer says "not confirmed", not "failed", and
  names the one next step.
- When your agent app starts two copies of the wallet, a payment or a send
  waits a few seconds for the other copy instead of stopping at once.
- A payment that a seller turned down no longer holds up your other payments.
- No wallet call waits on one slow Tor read: each answer comes inside the
  agent app's time limit.
- You can leave every question in the terminal with Esc or q. You can ask for
  a new add-money address while an older one is still open, and an unfunded
  address no longer holds up a funded one.
- After a balance that finishes an open send, the balance shows once.
- No approval box shows an internal id.
- A saved wallet file can no longer be left half-written.

## 2026-11-20: wallet release `01fc3dba`, npm `shinjuku@0.3.265` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- Features that are new and still being tested say "Beta" in the agent app, in
  `help` and on the home screen.

## 2026-11-20: wallet release `ff45170b`, npm `shinjuku@0.3.264` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- In Hermes, paying a pay-me link shows the wallet's own card with the amount
  and the recipient in words.
- After "send all", the answer says plainly that a rest below one cent stays.
- The first payment after a long idle time is faster: the wallet can pay from
  the notes it already knows, and reads new notes faster.
- Setup's waiting line uses plain words.

## 2026-11-20: wallet release `31a97eaf`, npm `shinjuku@0.3.263` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- The question before a payment or a send gives two clear choices, with
  nothing chosen for you.
- The receipts card shows "No payments yet." only when there are none.
- When a site's security check blocks the private route, the answer says so
  plainly, and that nothing was paid.
- Private AI prices shown by the wallet follow the real token count.

## 2026-11-20: wallet release `0080fe83`, npm `shinjuku@0.3.262` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- The balance after a payment or after adding funds shows the number again.
- A query value in the URL that the seller does not take is refused before any
  payment, and the answer names the values the seller takes.

## 2026-11-20: wallet release `39d6b422`, npm `shinjuku@0.3.261` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- After a payment, when the balance is not counted yet, the answer says so and
  shows no number.

## 2026-11-20: wallet release `781a00e3`, npm `shinjuku@0.3.260` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- In Hermes, answering the wallet's question before a send finishes the send in
  the same step, with no second approval; the question has two clear choices.
- After a payment, the answer comes as soon as the seller's data is in.
- A request body value that the seller does not accept is refused before any
  payment, and the answer names the values the seller accepts.
- Balance answers say plainly when a part of the balance is not read yet.
- The pay-me link status shows a payment as soon as it lands.

## 2026-11-20: wallet release `f1f7b800`, npm `shinjuku@0.3.259` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- In Hermes, the wallet's question before a send stays on screen until the
  user answers it.
- A payment cap that an agent app sets counts the seller's price plus the
  Shinjuku fee.

## 2026-11-20: wallet release `61e6f19a`, npm `shinjuku@0.3.258` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- A finished payment answer says it is final, so an agent app does not call
  again to check it and ask the user a second time.
- The balance answer mentions USDC on the wallet's own address only when there
  is some to check.

## 2026-11-20: wallet release `e9ba9acf`, npm `shinjuku@0.3.257` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- After a payment, the answer comes as soon as the seller's data is in; it no
  longer waits for checks of earlier payments.
- Agent app cards: long text wraps, and a paid answer shows the balance.
- The funding question in an agent app names Shinjuku Shield.

## 2026-11-20: wallet release `1cc2d8ae`, npm `shinjuku@0.3.256` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- Paying a pay-me link from an agent app asks once: the payment tool pays the
  link itself, never twice, and never above the spending limit.
- A copy of a wallet restored from a backup pays again when another copy spent
  the same money first.
- The terminal keeps the Shinjuku line during a balance read, opens the agent
  app list at once, and "last payments" lists sends, orders, paid pay-me links
  and added funds.
- The smallest home screen says the balance is private.
- Linux: in the setup window, the full command and its help give lines that
  work in that window, with no install line.

## 2026-11-20: wallet release `82657f55`, npm `shinjuku@0.3.255` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- The terminal keeps the Shinjuku line at the bottom of the window during every
  job and during setup, so a pay-me link stays in the scroll history above its
  QR code, also in a small window.
- Linux setup: when this window does not know the `shinjuku` command yet, the
  last lines give the full command that works here.
- The balance card shows when it was updated, and a paid answer shows the
  balance after the payment.
- The agent app list lines up, and a skipped app says nothing was changed.
- A wallet that stays open keeps up with new payments in the background, so
  its next payment is fast.

## 2026-11-20: wallet release `a1a6fcee`, npm `shinjuku@0.3.254` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Added

- Private AI: two tools ask the private DeepSeek and Kimi models by name, so
  an agent app that hides general tools still finds them.

### Fixed

- Linux setup names the Tor it starts and prints the `shinjuku` command after
  the install.
- The terminal home screen: its questions, its job lines and its text in a
  small window use the Shinjuku terminal design.

## 2026-11-19: wallet release `0593a173`, npm `shinjuku@0.3.253` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- Private AI with Tor off: the wallet asks about Tor once, also when the agent
  app asks again, and a "no" gets a plain answer that nothing was paid.

## 2026-11-19: wallet release `458a3a7a`, npm `shinjuku@0.3.252` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- Setup tries the wallet download again on a new Tor route when one route
  fails, and says plainly when the wallet is not ready for an agent app yet.
- Asking an agent app to pay a pay-me link with the pay tool now says how to
  pay it, and a payment status check no longer asks for approval.
- Payment lists name the AI model ("DeepSeek Private"), and the balance card
  lists a paid answer before its seller payment is confirmed.

## 2026-11-19: wallet release `3d051c04`, npm `shinjuku@0.3.251` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- Hermes on Windows starts the wallet again (it showed "Access is denied").
- The `shinjuku` command works in Windows PowerShell.
- "Ask Kimi Private" or "Ask DeepSeek Private" in an agent app now reaches
  the private AI models, also in apps that look for a tool by the model name.
- The vendor payment portal: clearer words and links on its home screen.

## 2026-11-19: wallet release `4fa25c69`, npm `shinjuku@0.3.250` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- A private send shows in your payments as "a private send to a Shinjuku
  wallet".
- On Linux and macOS, when npm cannot write its global folder, setup installs
  the `shinjuku` command in your own folder and tells you to open a new
  terminal.

## 2026-11-19: wallet release `9786bd45`, npm `shinjuku@0.3.249` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- Paying a pay-me link always asks "Pay ... privately to this pay-me link?"
  first, also from the home screen key `p`.
- "Was my link paid" reads the chain first, so a private payment shows at once.
- After a send, the agent app shows the balance after the send.
- The balance card names the AI model of each AI answer.

## 2026-11-19: wallet release `4bd16a47`, npm `shinjuku@0.3.248` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Added

- Sell with a product link: press `g` on the home screen and choose the product
  link. Each customer who opens the link gets an own one-time payment address
  and pays from any Solana wallet; the wallet shows the paid orders and makes
  each payment private. Your computer can be off while customers pay.

### Changed

- The pay page tells a Shinjuku payer to press `p` and paste the link.
- After someone pays your pay-me link privately, the balance says so at once.

## 2026-11-19: wallet release `9407457d`, npm `shinjuku@0.3.247` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Added

- Pay-me links: ask for a set amount, share the link, and the money arrives in
  your private balance. Anyone can pay from a normal wallet; another Shinjuku
  wallet pays it privately. In the terminal, press `g` on the home screen.
  The wallet tells you when a link was paid.

### Changed

- The wallet trusts only Node.js's own certificate list: a computer setting that
  adds certificates or turns the check off is ignored.
- Node.js older than 22.23.4, 24.22.1 or 26.12.1 gets a plain notice to update.
- The wallet's own Tor moves to the Tor Expert Bundle 16.0.1 (Tor 0.4.9.16).
- After you answer a send question, the answer no longer says it is waiting.
- The approval card for an AI answer shows the most it can cost, and receipts
  name the AI model.
- New versions publish as `shinjuku-shield` and `shinjuku`; the old name
  `shinjuku-shielded` gets no new versions.

## 2026-11-19: wallet release `e6713b6a`, npm `shinjuku@0.3.246` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- The questions the wallet suggests name Shinjuku ("what is my Shinjuku
  balance"), so an agent app with another wallet connected asks the right one.
- When a computer has no Node.js for the shinjuku command, setup and the
  terminal say so and link the Node.js download.
- The setup and send questions show their text once, in words that fit both a
  tick box and Yes/No buttons.

## 2026-11-19: wallet release `094e863b`, npm `shinjuku@0.3.245` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- In agent apps that give you more time to answer, setup and send questions
  stay open while you answer, and setup asks "Use Tor?" only once.
- A command the wallet tells you to type is one that works on your computer;
  when Node.js is missing for a terminal command, the wallet says so.
- After a seller error, the answer says how long you can ask again, then tells
  you to wait for the money to come back; when it comes back, the wallet says so.
- A moved wallet folder finds its own setup files again.

## 2026-11-19: wallet release `a623fa88`, npm `shinjuku@0.3.244` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- A wallet folder that was moved to a new place finds and uses its own files.
- Seller setup explains each step more clearly and offers to make a wallet
  when there is none.
- When an AI model cannot give an answer this long right now, the wallet says
  so and tells you to ask for a shorter answer or pick another model. Nothing
  is paid.

## 2026-11-18: wallet release `fa78a728`, npm `shinjuku@0.3.243` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- A payment that did not finish is now freed by the normal balance check, the
  home screen and the agent app by themselves, once the chain shows it was
  never paid. No extra option is needed.

## 2026-11-18: wallet release `e75bcabc`, npm `shinjuku@0.3.242` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- Payments to sellers behind HTTP/2 front ends now work on Node 26, with and
  without Tor.
- A payment that did not finish is freed by itself once the chain shows it was
  never paid. Until then the balance says how much is held and when it frees.
- Send all sends whole cents. The part below one cent stays in your private
  balance and pays your next payment.
- Clearer home screen and balance texts.

## 2026-11-17: wallet release `c2684fe1`, npm `shinjuku@0.3.241` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- The home screen always offers m to make the USDC on your wallet's own
  address private, and says plainly when nothing waits there.
- Press i on the home screen to start or stop a private AI address for your
  other apps, with no AI app needed.
- Clearer words in setup and on the home screen.

## 2026-11-17: wallet release `c3499a14`, npm `shinjuku@0.3.240` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- USDC sent straight to your wallet's own address can now be made private
  in the terminal too: open Shinjuku and press m. Shinjuku pays the network
  fee.
- When your AI checks on a send, it names only the request, never the
  address again.

## 2026-11-17: wallet release `dd60a30f`, npm `shinjuku@0.3.239` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- The install carries Tor itself, each file checked, so setup with Tor
  makes no direct connection to download it.
- Ask your AI for private AI with Tor off: the wallet asks once whether to
  turn Tor on, then you reopen the app. No command to type.
- To give another app your private AI, open Shinjuku and press i: it shows
  the address and key, labelled with your wallet.
- A clearer choice when you send money back to the wallet that added it.
- A faster first payment in some cases.

## 2026-11-17: wallet release `a3799770`, npm `shinjuku@0.3.238` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- Your balance shows USDC that waits on your wallet's own address more
  reliably; when it cannot read it in time, it says so and asks you to ask
  again.
- The price card shows no Pay button in an app where the wallet cannot ask
  you first; ask in the chat there.
- In the terminal chat, pasted text never answers a choice or sends a paid
  question, and text from an AI cannot control your terminal.
- The add-funds QR code fits a normal terminal window.
- The backup box works with Enter in the Codex command-line app.
- The cards use the Shinjuku colours.

## 2026-11-17: wallet release `11630ede`, npm `shinjuku@0.3.237` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- The private AI pays the price the AI provider quotes; your own spending
  limits stay the only limit. Each model shows its quoted price and when it
  was quoted.
- After you pay with the price card, the card shows what the seller
  returned, and your AI can read it again without paying.
- Clearer words when money you added becomes private.

## 2026-11-17: wallet release `4cb5e7f6`, npm `shinjuku@0.3.236` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- The first balance check over Tor no longer says a check failed: it waits
  for the read of the wallet's own address.
- The price card's Pay button shows only in apps that let a card pay. When
  the app stops a click, the card says what the app said and points you to
  the chat.
- Asking for a backup names the backup your wallet already has, and checks
  it. A second copy no longer asks for a new code before you add money.

## 2026-11-17: wallet release `fb00d7e7`, npm `shinjuku@0.3.235` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- In Hermes, one thing you ask for needs one approval: checking whether the
  private AI address runs, or whether an add-funds address is closed, no
  longer asks again.
- Money that arrives late at an add-funds address you closed shows up when
  you ask for your balance.
- Plainer words on the wallet card and when a send starts.

## 2026-11-17: wallet release `a58340f4`, npm `shinjuku@0.3.234` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- In the Claude app, the add-funds and wallet cards show a real address or
  balance, or say plainly why not. They never show an empty or old address.
- The Pay button on a price card works in every app.
- Each wallet action starts with one plain sentence on the app's approval
  card. Checking on money you made private needs no second approval.
- Setup asks you to quit Claude Desktop or the ChatGPT app before it adds the
  wallet, so the app cannot overwrite the change.
- The list of AI models shows only the models the AI service takes right now.
- The private AI address keeps its key out of the chat. Asking for its state
  no longer starts it.
- In the terminal chat, pasted text never sends a paid question, never runs a
  command and never confirms a send. Only your own Enter does.
- A payment shows as done sooner after it lands on the chain.

## 2026-11-17: wallet release `f57e91f4`, npm `shinjuku@0.3.233` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- When Windows does not let one of the wallet's proof programs start (for
  example Smart App Control), the wallet says so and what you can do, instead
  of "ask again".
- When a seller gives no answer over Tor, the wallet says the seller likely
  blocks Tor and offers to find another seller. It never says this after a
  payment.
- With Tor on, a search for paid services lists sellers that our server could
  not reach over Tor after the others, with a note.
- On a Mac, setup needs macOS 13 or later. On an older Mac it stops at once,
  before it downloads anything, and says why.

## 2026-11-16: wallet release `2f7cb807`, npm `shinjuku@0.3.232` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- A price check or a first paid request that could not reach the seller is
  sent again only when the wallet knows the first one was not sent, on a new
  Tor path. When the wallet cannot tell, it does not send it twice.
- After a send starts, ask for your payments to see its result: that read
  finishes a send that is under way and never starts a new one.
- A price card with no price shows no Pay button.
- The balance and add-funds answers say exactly what each one does: an
  add-funds answer only gives an address, and nothing moves until you send
  USDC there.
- After you send your whole balance, the balance shows 0.

## 2026-11-13: wallet release `85d42668`, npm `shinjuku@0.3.231` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- With Tor on, the first contact to Shinjuku's server is faster and fails less
  often: when one Tor directory does not answer within 10 seconds, the wallet
  lets Tor ask the next one.
- In the Claude app (Code), setup adds the wallet by itself, with no other
  program to install. It asks you to quit the Claude app first.
- A send to this wallet's own address now says so, and offers your main wallet.

## 2026-11-13: wallet release `2fc5d766`, npm `shinjuku@0.3.230` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- On Windows, every line the wallet tells you to type names `npm.cmd`,
  `npx.cmd` or `shinjuku.cmd` (for example `shinjuku.cmd setup`). These lines
  run in Command Prompt and in PowerShell. The lines that setup writes into
  your AI app stay as they are.
- Setup saves the exact copy that your AI app starts, so the first start does
  not wait for a download. When you chose Tor, this download goes over Tor.

## 2026-11-13: wallet release `d1859cda`, npm `shinjuku@0.3.229` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- The install and setup lines you type name no version:
  `npm install -g shinjuku`, then `shinjuku setup` (or `npx -y shinjuku setup`
  once). They install the current stable version. The lines that setup writes
  into your AI app keep the exact version.

## 2026-11-12: wallet release `d05836aa`, npm `shinjuku@0.3.228` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- A payment refused for a 0 balance while an earlier add-funds address blocks
  your deposit now names the money that waits and offers to close that
  address. It no longer asks you to send money to the earlier address.
- While the wallet itself makes your deposit private, the balance says so.
  It no longer says it could not read the address.
- A deposit that has arrived and is still being counted no longer reads as
  "add money first".
- A refunded payment in your receipts shows its refund transaction once the
  wallet has read it.

## 2026-11-12: wallet release `da51910f`, npm `shinjuku@0.3.227` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- Money added to a new add-funds address no longer waits forever behind an
  earlier add-funds address that never got money. The wallet now says what
  holds the deposit, and on your request it checks that the earlier address
  got nothing and closes it. Then the new deposit goes on.
- A balance answer asks you to send money only to an add-funds address it
  could read. When a read fails, it says so and asks you to check again.

## 2026-11-12: wallet release `70964256`, npm `shinjuku@0.3.226` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- After its last answer in an AI app, the wallet waits at most about 17 s
  for a background read before it stops. Before, it could wait 45 s.

## 2026-11-12: wallet release `2b4f7b51`, npm `shinjuku@0.3.225` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- Commands that only read files on your computer (`backup-verify`,
  `funds-status`, `limits`, `seller-identity`, `unshield-cancel`, and the
  `--dry-run` of `move` and `prepare`) never go online now, also with Tor
  on. If one of them tries to, the wallet stops it and says so.
- When a seller does not answer through one Tor exit, the wallet tries the
  next one sooner.

## 2026-11-12: wallet release `1d84992b`, npm `shinjuku@0.3.224` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- The wallet stops at once after its last answer. Before, it could keep a
  slow Tor connection open and wait before it closed.

## 2026-11-12: wallet release `91d53b34`, npm `shinjuku@0.3.223` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- The wallet keeps more timing notes on your own computer about its Tor
  connections to Shinjuku, so we can make the first payment faster. Nothing
  else changes.

## 2026-11-12: wallet release `a2402ed7`, npm `shinjuku@0.3.222` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- If you set up your own Tor for the wallet, the wallet no longer starts its
  own Tor in its place or changes your setting. It keeps track of its own Tor
  by itself.

## 2026-11-12: wallet release `52c86335`, npm `shinjuku@0.3.221` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- Setting up inside an AI app with Tor on now works on a computer that does
  not run Tor yet: the wallet gets and starts its own Tor first. If that
  fails, it says what went wrong and lets you try again or set up without Tor.
- Right after a payment, the answer says the wallet has not seen the payment
  to the seller yet, instead of saying the chain does not show it.

## 2026-11-12: wallet release `a910db1e`, npm `shinjuku@0.3.220` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- Right after a payment, the balance no longer says that no payment can use
  it. It says how much one payment can use once the last payment settles,
  and it still shows USDC on your own address.
- Adding money answers within about 20 seconds, also when the network is
  slow.
- Over Tor, the wallet tries more Shinjuku addresses sooner when the first
  ones are slow.

## 2026-11-12: wallet release `54382051`, npm `shinjuku@0.3.219` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.218` (wallet release `947a6309`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- The first payment after a Shinjuku update gives its first answer sooner,
  and that answer says not to pay again.
- When Shinjuku does not take money you add for a reason this wallet does not
  know, the wallet stops after three tries and tells you to update it. Your
  USDC stays safe at the add-money address.
- Money you add that is done shows as done, also when the check is slow. A
  new amount sent to the same address is not shown as done before it is
  private, and an address with nothing on it yet says the wallet is checking.
- When a seller refuses after a payment and asks you to wait, the wallet says
  how long to wait and not to pay again yet.
- When the wallet cannot read the blockchain for a while, the balance says
  when it was last read.
- A request that uses another method than the one the seller asks for is
  refused before any payment.

## 2026-11-11: wallet release `947a6309`, npm `shinjuku@0.3.218` (stable, npm tag `latest`)

The new stable version. It replaces `0.3.217` (wallet release `80851766`).
Install it with `npm install -g shinjuku@0.3.218`, then `shinjuku setup`.

### Changed

- A price check now asks you first in apps that ask before a tool runs, and it
  never reaches an address on your own computer or local network unless you
  allow local sellers in the wallet's config.
- An update message names the exact new version. In the Hermes plugin it tells
  you to update the plugin.

### Fixed

- In an app that cannot show a question with fields (Hermes), the wallet asks
  in plain words where to save your backup, instead of asking again and again.
- The payment link is shown as plain text, so apps that block payment links
  still show it in full.

## 2026-11-11: wallet release `80851766`, npm `shinjuku@0.3.217` (stable, npm tag `latest`)

The new stable version. It replaces `0.3.210` (wallet release `2b7c138c`).
Install it with `npm install -g shinjuku@0.3.217`, then `shinjuku setup`.

### Fixed

- When Shinjuku's history service is behind, the balance and the first
  payment after a deposit wait for it at once instead of after a slow first
  read.

## 2026-11-11: wallet release `11be1dd0`, npm `shinjuku@0.3.216` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.210` (wallet release `2b7c138c`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- An add-money address shown again says you can also give it to whoever
  pays you, and names the amounts it takes.

## 2026-11-11: wallet release `167ac278`, npm `shinjuku@0.3.215` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.210` (wallet release `2b7c138c`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- A deposit below the least amount says why and names that amount, in your
  AI app and in the terminal. Nothing moves.
- A "yes" in a payment or send box that comes faster than a person can read
  it moves no money.
- Setup downloads its files on Tor connections of their own, so balance
  reads and payments during setup do not wait behind the download.
- The wallet starts its own Tor again when Windows gave the old Tor's process
  number to another program.
- A balance asked while your own send runs answers at once and names the
  send; news of added money is said once.

## 2026-11-11: wallet release `0356e4bf`, npm `shinjuku@0.3.214` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.210` (wallet release `2b7c138c`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- A balance asked while your own send runs answers at once. It names the
  send and your last known balance, instead of a number the send changes.
- A send of your whole balance no longer tells you to add funds.
- Money that came in shows as private balance, not as a payment to a link.
- A deposit no longer opens extra Tor connections while it waits for the
  network to confirm it.

## 2026-11-11: wallet release `451d8fb8`, npm `shinjuku@0.3.213` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.210` (wallet release `2b7c138c`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- The first payment after a payment program update no longer re-reads the
  program's whole history; it checks only the new update.
- Your balance answers at once when the wallet starts, instead of waiting
  for a background check over Tor.
- A payment no longer waits while the wallet merges received money in the
  background.
- If Shinjuku's onion address is slow, the wallet asks Shinjuku's other
  onion addresses for read-only data. It never sends a payment twice.
- A refund that has arrived is no longer shown as "on its way".
- Setup's Tor start no longer gives up after 2 minutes while Tor is still
  loading; it waits while Tor makes progress, up to 5 minutes.
- A private AI request with too small an answer limit for its model is
  refused before anything is paid.

## 2026-11-11: wallet release `2dd06d0d`, npm `shinjuku@0.3.212` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.210` (wallet release `2b7c138c`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- After a payment program update, the wallet takes the new setup files from
  the signed release list by itself, so it needs no new wallet version first.
  It checks each new set first and never uses a set that fails the check.

## 2026-11-11: wallet release `16c37be1`, npm `shinjuku@0.3.211` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.210` (wallet release `2b7c138c`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- Every deposit uses the newer private deposit proof. If the service cannot
  take a deposit for a moment, the wallet says to ask again later; your
  money stays where it is.

### Fixed

- While a send of yours is still going, the balance says that the send holds
  that money, instead of showing an empty balance.
- A spending limit change changes only the limit you named.
- The text before a send to your own wallet is clearer.
- An SVG image answer comes back as an image, not as a file of unknown type.
- The wallet does not start a second shield while one is still going.

## 2026-11-11: npm `shinjuku@0.3.210` is the stable version (npm tag `latest`)

The stable version is now 0.3.210. It is the same wallet file as 0.3.209
(wallet release `2b7c138c`). Its changes are listed in the 0.3.209 and
0.3.208 entries below. If you use 0.3.131, update with
`npx shinjuku@0.3.210 setup`. Your balance is safe.

## 2026-11-11: wallet release `2b7c138c`, npm `shinjuku@0.3.209` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- The wallet works on Node 26, the Node version the Hermes app runs it on.
  Before, it stopped every request there (nothing left without Tor).
- Cancel answers at once while a payment is being made, and says plainly
  that the payment cannot be stopped.
- The receipts list your own deposit once, not also as a payment you
  received.
- `shinjuku funds-status` in a terminal lists the deposits your agent app
  made.
- A search for paid services with no search words asks for a few words.

## 2026-11-11: wallet release `bf8c2b52`, npm `shinjuku@0.3.208` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- The wallet works with the payment program update of 2026-11-11 and its new
  setup files, and it picks them up by itself.

## 2026-11-10: wallet release `cb3d8f7d`, npm `shinjuku@0.3.207` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- When your balance is in several parts, a payment no longer waits until all
  of them are merged: it pays as soon as enough of the balance is ready.

## 2026-11-09: wallet release `f733f68a`, npm `shinjuku@0.3.206` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- A refund that came back is now told in the same answer whose balance counts
  it, and never before the balance shows the money.

## 2026-11-09: wallet release `a7462936`, npm `shinjuku@0.3.205` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- When a refund lands before your next request, that next answer now tells
  you about it, instead of one answer later.

## 2026-11-09: wallet release `3a493f91`, npm `shinjuku@0.3.204` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- A refund message now says which earlier payment it is for: the seller
  and the time you paid. It no longer hides a refund that is still on its way.

## 2026-11-09: wallet release `b5d26888`, npm `shinjuku@0.3.203` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- When a seller refuses after you paid, your refund no longer waits
  several extra minutes on a slow chain reader.

## 2026-11-09: wallet release `70b69f2a`, npm `shinjuku@0.3.202` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- On a slow first Tor start, adding money no longer fails with "did not
  finish": the wallet checks again by itself and says plainly when to ask.
- After a refund lands, the next answer is more likely to say so at once.
- Your receipts now say when a private payment's id is not read yet.

## 2026-11-09: wallet release `571f1b88`, npm `shinjuku@0.3.201` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- No more 5 USDC limit on your private balance. One deposit can still be at
  most 100 USDC; a larger amount goes in as more deposits.
- When you add money, the wallet's answers now say plainly what happens next.
- After a refund lands, the wallet says so as soon as Shinjuku confirms it,
  and it gives no time when it does not know the time.

## 2026-11-09: wallet release `373e47b0`, npm `shinjuku@0.3.200` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- If the connection to a seller stalls after you paid and the payment
  expired on the way, the wallet now asks Shinjuku once for a fresh one and
  sends it on a new connection, while the wallet stays open. It is still one
  payment. If that does not work, the money comes back by itself.
- When a separate history source refuses a read, the wallet names that
  refusal and no longer tells you to add your own chain reader.
- Shinjuku's server now waits a limited time for the chain, so a slow chain
  answers "try again with the same payment" instead of hanging.

## 2026-11-09: wallet release `00e93f65`, npm `shinjuku@0.3.199` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- When a seller keeps failing after you paid, the wallet now says the money
  comes back by itself unless the seller takes it, usually within 5 minutes.
- When Tor closes a new connection at once, the wallet's next try now waits
  for Tor first, so the retry works.
- When your own chain reader refuses a request (for example, it accepts only
  listed IP addresses), the wallet says so, and does not tell you to try again.

## 2026-11-09: wallet release `30be98b7`, npm `shinjuku@0.3.198` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- When a seller offers a payment id, the wallet sends a new one with each
  payment. If the wallet stops after it pays, asking again sends the same
  id, so that seller can give the answer again. Most sellers do not offer it yet.
- A history read on your own chain reader that stops now keeps what it read,
  so the next run goes on from there.
- "--history-rpc own" now needs your own chain reader and says so at once.
- A test version no longer asks you to install itself as the shinjuku command.

## 2026-11-08: wallet release `a7aadb54`, npm `shinjuku@0.3.197` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- When Shinjuku cannot check a price right now, the wallet stops at once,
  says nothing was paid, and says when to try again. Before, it waited about
  90 seconds and then gave an unclear answer.
- When you add money again, the wallet first finishes money an older version
  left unfinished, without asking an amount. Money an older version started
  to set aside but never sent stays in your private balance. The wallet never
  says "ready" while a step is still open.
- When Shinjuku is slow to catch up with the newest payments, a payment no
  longer waits for minutes: it answers sooner, and asking again finishes the
  same payment once.
- Seller answers use plain words without status numbers.

## 2026-11-08: wallet release `9f713df2`, npm `shinjuku@0.3.196` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- When money you add has arrived, the wallet finishes the last step by
  itself and never asks you to send it again. Your balance shows that money
  as on its way until it is ready to spend.
- When a seller's offer cannot be paid privately, the wallet says why.
- When you send the wrong coin to an add-money address, the wallet names
  common coins (USDT, PYUSD, USDG, EURC) by their exact token address.
- The npm page now uses plain words and the steps a new user needs.

## 2026-11-08: wallet release `2e69a649`, npm `shinjuku@0.3.195` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- After a payment, the wallet opens its second Tor connection for the
  history again, so a second payment in the same session can use it too.
- When you ask for your balance while a payment is still settling, the
  wallet checks first whether a refund has already arrived.
- Work toward macOS support (not tested on a Mac yet; Windows and Linux
  are the supported systems).

## 2026-11-08: wallet release `33c8013b`, npm `shinjuku@0.3.194` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- Over Tor, the last part of the history read uses a second connection that
  the wallet opens ahead of time, so a first payment can start sooner.
- A paid request with a JSON body and no content type now goes out as JSON.
- When the free chain reader is at its limit, the wallet says until when,
  and waits a short, fixed time at most.
- A deposit that already went through is never sent a second time.
- Taking a deposit back says where the USDC is.

## 2026-11-08: wallet release `8f28c026`, npm `shinjuku@0.3.193` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- When someone sends the wrong coin to an add-money address (SOL or a token
  that is not USDC), the wallet says so in plain words, says the coin stays
  at that address, and never gives that address out again.
- A payment link whose money was taken back, or that closed before any USDC
  arrived, now shows as finished everywhere, with no address or QR code.
- After a payment, the wallet saves it before it closes, so the next start
  is faster.
- Two wallet processes on one computer no longer overwrite newer saved
  history with older history.
- When an app stops the wallet, it closes cleanly and lets any payment in
  progress finish first.

## 2026-11-08: wallet release `bceca311`, npm `shinjuku@0.3.192` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- When a seller fails after Shinjuku paid it, the wallet says the payment went
  through only when it is final, and it never sends the same payment twice.
- When Windows blocks one of the wallet's programs, setup names only steps
  that exist.
- A new wallet process starts faster: it reuses the pool history it saved.
- A deposit that waits for the server says what it waits for and goes on by
  itself.
- Seller setup says when it starts Tor.

## 2026-11-07: wallet release `9491b5e0`, npm `shinjuku@0.3.191` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- On Windows, the seller commands start the wallet's own Tor when it is not
  running, and no longer ask you to run a Tor command. Not yet run in a full
  seller setup on this version.
- A send that waits for another command on the same wallet says so.
- A refused sale tells the buyer why in the reply body, not only in a header.

## 2026-11-07: wallet release `af144e3c`, npm `shinjuku@0.3.190` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- A send checks the recipient's USDC account before it holds the wallet, waits
  for that check for at most 75 seconds, and says so when the network is slow.
  If the check gets no answer and nothing was signed, the send stops and says
  nothing was sent. **No real send has run on this version yet.**

## 2026-11-07: wallet release `6b2545a2`, npm `shinjuku@0.3.189` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- A second received payment that 0.3.188 refused to send now takes its own send
  from the terminal. We ran this once, in a terminal, with 0.01 USDC. The same send
  from an agent app has not run yet.
- A refused send says it cannot send this amount now, and that you can send a
  smaller amount or add funds.
- A refused send with nothing signed no longer asks you to rerun it with an id.

## 2026-11-07: wallet release `6816afb5`, npm `shinjuku@0.3.188` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- A wallet that got several received payments can send one out and then refuse
  the next. This version has a partial fix: a payment uses the money it can reach,
  and the balance says which part a payment cannot reach. **It does not fix the
  second send from the terminal: that send still fails on this version, and no
  money moves.** A later version fixes it.
- A seller's balance reads the chain. Before, it could say 0 after a paid sale.
- A price outside Shinjuku's range is named in USDC.

## 2026-11-07: wallet release `f02883e5`, npm `shinjuku@0.3.187` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Added

- The wallet can pay a seller that uses x402 version 1. This has not passed a
  run by a new user yet.

### Changed

- The wallet no longer adds funds through Privacy Cash. The wallet reads an older
  plan of that kind and does not run it.
- The background helper of the agent-app wallet now starts from a published
  package. Before, it never started.

### Fixed

- A failure line names its own reason. Before, many reasons printed one general
  code.
- `help mcp` says that shielding needs no SOL.

## 2026-11-07: the MCP Registry name (no new wallet release)

The MCP Registry entry takes the repository's name:
`io.github.ShinjukuStaition/shinjuku-shield` in place of
`io.github.ShinjukuStaition/shinjuku-mcp`. `server.json` and the npm
package's `mcpName` name it from now on. The registry lists the new name
with the next stable version; then the old entry is marked deprecated and
points to the new one. Until then the registry lists the old name, and
nothing changes for installed wallets.

## 2026-11-06: wallet release `80d2ed10`, npm `shinjuku@0.3.186` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- With Tor on, when the Tor connection to a seller stops after a payment, the
  wallet sends the same payment once more on a new Tor route. It is still one
  payment, and the wallet says so.

## 2026-11-06: wallet release `cab378d1`, npm `shinjuku@0.3.185` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- If you stop setup with Ctrl+C while Tor is still starting, that Tor stops
  too. A Tor that has finished starting keeps running for the next command.

## 2026-11-06: wallet release `fed76293`, npm `shinjuku@0.3.184` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- A seller that takes several minutes to answer a paid request (for example a
  video) no longer loses its answer: the wallet waits as long as the seller
  says it needs, up to 10 minutes.
- `shinjuku curl` refuses a JSON body that is not valid JSON before it pays,
  and says how to pass JSON from PowerShell.
- In the private AI chat, the "at most" price matches the real answer length.
- After Ctrl+C in a Windows terminal, the window works again.

## 2026-11-06: wallet release `d67bcc6c`, npm `shinjuku@0.3.183` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- With Tor on, 0.3.182 could not read the AI model list, close an unused
  add-money address, or add money. These work again.
- When an address cannot be checked, the wallet says what to do in plain
  words, with no error code.

### Changed

- When our free chain reader reaches its daily limit, the wallet stops using
  it for that run and says so, instead of retrying. It never sends a payment
  twice, and your own chain reader is never stopped by this rule.

## 2026-11-06: wallet release `a38a1b54`, npm `shinjuku@0.3.182` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- No waiting for privacy: the wallet joins a new deposit into your balance,
  refills and moves to a new pool as soon as it needs to, with no random
  wait. A payment never waits for a random start.
- Our server gets only the parts of a seller's price that it needs to pay; the
  seller's description, address and other details stay on your computer.
- `backup-export` also saves the files that open the wallet (only in a folder
  only you can read), but you confirm the backup yourself before you add money.
- When Tor is slow to reach our server, the terminal says one plain line.

### Removed

- The `--proxy` option: a proxy that is not Tor sees your internet address.
  Payments go through Tor, or straight out if you chose no Tor at setup.

### Fixed

- A seller that wants its own text written on the public chain with the
  payment is not paid; nothing is paid, and the wallet says why.

## 2026-11-06: wallet release `56086b8f`, npm `shinjuku@0.3.181` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Added

- Setup adds the wallet to four more apps for you: `--add-to opencode`
  (OpenCode), `--add-to copilot` (the GitHub Copilot CLI), `--add-to
  openclaw` (OpenClaw) and `--add-to goose` (Goose). It keeps your other
  settings and the options you set on an older wallet entry.

### Changed

- Your private AI questions, and their price check, always go through Tor.
- The DeepSeek model's price limit follows the AI provider's new prices.

### Removed

- The token tool (`wallet_transfer_token`, `wallet_transfer_token_status`
  and the `transfer-token` command). A transfer that an older version left
  open still finishes or stops safely by itself.

### Fixed

- A refused or unanswered paid AI question, or a refused paid link, gives one
  true step in plain words, and a refused resend is not sent again.
- On the home screen, add-money addresses made elsewhere are shown apart from
  this terminal's own, with their age, and an empty one can be closed.
- In Claude Code, a payment waits for your "Allow it once?" answer; in other
  apps the question closes at the call's time limit, and a late yes pays
  nothing.

## 2026-11-06: wallet release `4c74d099`, npm `shinjuku@0.3.180` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- A paid file (an image or a document) is saved in your Downloads folder,
  under Shinjuku, not among the wallet's own files. In a terminal, a paid
  answer's pictures are saved there too, in place of long text on screen.
- If you stop setup with Ctrl+C, it says so and shows the line to run again.
  It no longer says that Tor failed.
- A second setup of the same wallet says at once that it waits for the first.
- If the wallet's settings file is damaged, the wallet says so in plain
  words. Your agent app or the home screen can repair it, and the wallet
  itself is not changed.
- A paid answer says that the payment is complete as soon as the seller
  answered.
- The list of payments says that it holds the payments of every app and chat
  that uses this wallet.
- A command now ends by itself, which avoids a rare Windows crash at exit.
- On the home screen, a key pressed at the end of a job opens that key's job
  at once.

### Added

- README: "Use your private AI from your own code", with curl, TypeScript,
  Python and LangChain.

## 2026-11-06: wallet release `839c305e`, npm `shinjuku@0.3.179` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- A send that stopped halfway (the app or the computer closed at the wrong
  moment) now finishes by itself the next time the wallet starts, and the
  wallet tells you how it ended.
- Two apps that ask the wallet to pay the same thing at the same time no
  longer pay it twice: one pays, the other says so and pays nothing.
- The list of AI models is read over Tor on a connection of its own, and is
  tried once more when the first read fails.
- If an add-money step was refused partway, the wallet now returns the money
  that step set aside to your private balance by itself.
- A chat whose spending limit is too low for one AI answer no longer opens:
  it says so and names the one step to take.
- A job of the home screen no longer ends with a command to type.

## 2026-11-06: wallet release `ab594bac`, npm `shinjuku@0.3.178` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- The list of agent apps in setup now fits a narrow terminal window: each
  app's name and note wrap under their own column.
- When setup adds the wallet to Claude Code, it now says so in plain words,
  in place of Claude Code's own technical line.

## 2026-11-06: wallet release `8d9526ec`, npm `shinjuku@0.3.177` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- Setup's text now breaks lines only between words in every window width,
  also around folder paths, web addresses and commands. Commands you may copy
  are never split by the wallet.

## 2026-11-06: wallet release `eb821202`, npm `shinjuku@0.3.176` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- When you try to stop a send that is already going out, the agent now tells
  you its transaction as soon as the wallet has it, instead of offering to look
  it up.
- Setup's text now breaks lines between words in a narrow terminal window.
  Commands you may copy stay on one line.

## 2026-11-05: wallet release `dd3bab15`, npm `shinjuku@0.3.175` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- When you stop a send in your agent app (for example with Esc), some apps tell
  the agent that you "rejected" it, even when the wallet already had it. The
  agent now checks with the wallet before it tells you whether money moved.
- After you stop a send, asking for the same send again starts a new send that
  asks you again (a send to your own saved address goes at once, as before).
- Two agent apps that ask the wallet for the same send at the same moment now
  get one send between them, never two.
- The start line that setup prints for other agent apps now uses the wallet's
  own folder for npm's settings, the same as the entries setup writes.

## 2026-11-05: wallet release `1018a534`, npm `shinjuku@0.3.174` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- An agent app can start the wallet from your project folder. If that folder
  has its own npm settings (for example a rule against new versions or another
  registry), the wallet could fail to start. Setup now writes the app entry so
  npm uses the wallet's own folder for its settings. Run setup with
  `--add-to <app>` again to update an entry an older version wrote.
- When the wallet downloads over Tor, an npm setting that skips the proxy for
  npm's own site can no longer send that download around Tor.

## 2026-11-05: wallet release `190dcbc3`, npm `shinjuku@0.3.173` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Added

- `shinjuku setup --add-to hermes` adds the wallet to Hermes Agent. If the
  Hermes settings file holds something setup does not fully understand, setup
  leaves the file as it is and says why.
- `shinjuku setup --verbose` also shows npm's own output when setup installs
  or updates the `shinjuku` command.
- The wallet keeps a short record of each stopped send in its own folder
  (the time, the step and the result; no amounts, addresses or keys).

### Fixed

- `shinjuku setup --add-to <app>` on a wallet that is already set up also
  updates an older `shinjuku` command to this version. When you chose Tor,
  that update goes only over Tor, and every line the wallet gives you to try
  again goes over Tor too.

## 2026-11-05: wallet release `020857fb`, npm `shinjuku@0.3.172` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- When you stop a send while it runs (for example with Esc in your agent app),
  the wallet stops it if it was not signed yet, and that stop is final. If the
  send already went out, the wallet says so in its next answers until you check
  your receipts. It never says nothing was sent before it knows.
- `shinjuku setup --add-to <app>` on a wallet that is already set up adds
  the app quickly and asks nothing else.

## 2026-11-05: wallet release `b033b5f8`, npm `shinjuku@0.3.171` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- The three paid-service tools now have plain names: `pay_for_service`,
  `check_price` and `find_paid_services`. The old names still work.
- The "allow once" question stays open until you answer it, and its answer
  covers the whole request.
- When you ask to stop a send, the wallet says what the send is doing now: it
  waits for your yes, it is on its way, it was sent, or it ended. It never says
  nothing was sent before it checked.
- `shinjuku setup --add-to grok` adds the wallet to Grok Build. It keeps your
  own settings and another wallet's entry.

## 2026-11-05: wallet release `1011ea8e`, npm `shinjuku@0.3.170` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- Setup checks that your agent app can start the new version before it
  changes any app settings, so an app does not start an older copy.
- Claude Desktop: setup writes its settings where the current app keeps them.
- A seller that answers "accepted, still working" after your payment landed
  now counts as paid. The wallet does not tell your agent to pay again.
- Your agent can list the AI models you can pay for privately. Reading the
  list costs nothing.

## 2026-11-05: wallet release `9ade26e6`, npm `shinjuku@0.3.169` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- Before your first deposit, the wallet now asks for a backup on every way to
  add money (the terminal, the agent app, and adding money from another
  wallet). If you moved the recovery file off this computer, it asks whether
  you keep a copy. Your agent cannot answer that for you.
- `shinjuku setup --add-to <app>` on a wallet that is already set up adds the
  app only and asks no other question.
- Claude Desktop: setup now says to choose Exit from its icon by the clock.
- On a computer the wallet does not support yet, setup says so first, before
  any question.

## 2026-11-05: wallet release `7320b9c0`, npm `shinjuku@0.3.168` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- `shinjuku setup --add-to claude-code` now finds Claude Code when its folder
  is not on your PATH (for example Claude Code's own Windows installer in a
  second account). The line setup prints for you to type now works as typed
  in PowerShell, cmd and Git Bash.

## 2026-11-05: wallet release `6801635b`, npm `shinjuku@0.3.167` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- Claude Desktop from the Microsoft Store: `shinjuku setup --add-to
  claude-desktop` now adds the wallet to the settings file that this app
  reads. If the computer has more than one such file, setup adds nothing and
  shows the entry to add by hand.
- Setup now says how to restart and check each app: Claude Desktop (quit it
  from its icon by the clock, then + > Connectors) and the ChatGPT desktop
  app (its Codex side, then `/mcp`). A second setup run says it again.

## 2026-11-05: wallet release `162d3a00`, npm `shinjuku@0.3.166` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- When a site refuses a payment, your agent now shows the site's full reason
  (up to 1,200 characters) instead of a cut one, so you can see what the site
  says to fix.

## 2026-11-04: wallet release `a896aa3c`, npm `shinjuku@0.3.165` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- When a site refuses a payment after it was sent, your agent now tells you
  plainly: the site sent no data, and the money comes back by itself.
- Some sites name their link a little differently in their payment request
  (without part of the query). The wallet now pays them. It still never pays
  for a different site or path.

## 2026-11-04: wallet release `c7dd8df8`, npm `shinjuku@0.3.164` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- On Windows, setup adds the `shinjuku` command to your PATH, so you can type
  `shinjuku` in any new window. It changes only your own account's setting.
  On macOS and Linux, setup shows the one line to add to your shell profile.
- Starting the wallet uses the copy npm already has, so a start does not ask
  the npm registry again.

### Fixed

- Opening the same paid link again finishes that payment and never pays twice.
- The `curl` example you see names no technical request id or flag.

## 2026-11-04: wallet release `7a038d95`, npm `shinjuku@0.3.163` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- Every step you run in a terminal now shows the Shinjuku design, from the
  first line of setup to the end: Tor, the downloads, your backup, adding
  money, balance, help and errors.
- When setup ends, it asks "Open Shinjuku now?" and opens the home screen.

### Fixed

- Adding money in the terminal: press Enter to stop; nothing is sent.
- Adding the wallet to an app no longer asks for your own address again.
- `curl` and `pay` keep the seller's answer exact, so you can save it to a
  file; the design goes to the screen only.

## 2026-11-04: wallet release `424f0dda`, npm `shinjuku@0.3.162` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- When you pay and the seller's service then fails, the answer now says so
  plainly: the seller got the money, no refund comes from Shinjuku, do not
  pay again, and the transaction to give the seller's support.
## 2026-11-04: wallet release `9bbc535c`, npm `shinjuku@0.3.161` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Added

- Setup can add the wallet to six more AI apps by itself: VS Code (GitHub
  Copilot), Devin Desktop (Windsurf), Cline, Continue, Gemini CLI and
  Antigravity CLI (`--add-to vscode`, `devin`, `cline`, `continue`,
  `gemini`, `antigravity`). You do not edit a settings file by hand.

### Fixed

- If an app saves its settings while setup adds the wallet, setup keeps what
  the app saved.
- A settings file that is a link stays a link; setup changes the file it
  points to.
- An app name setup does not know stops setup at once, with a clear message.
- On Windows, when the wallet cannot start Tor itself, the command it shows
  starts Tor in the background. You do not keep a window open.

## 2026-11-04: wallet release `eb6f9ba6`, npm `shinjuku@0.3.160` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- The backup can go to a folder you name that does not exist yet: the wallet
  makes it, on this computer or a USB drive.
- In an agent app, the agent now tells you your backup code. You need it to
  add money.
- A backup never goes to a folder that a cloud service copies (OneDrive,
  Dropbox, Google Drive, iCloud): the wallet does not offer such a folder and
  refuses it if you name it, because your recovery file would be uploaded.
- A backup never follows a link to another place, and a backup that fails
  leaves nothing behind.

## 2026-11-04: wallet release `cefda627`, npm `shinjuku@0.3.159` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- A wallet set up with an older version now starts in an agent app after the
  update. It answers at once, gets this computer's own setup files in the
  background (through Tor when Tor is on), and then works as usual. No setup
  run is needed.
- In an agent app that cannot show the backup box, the backup now saves to
  the folder you name, on the first try.
- A backup never goes to a network folder or a network drive: the people who
  run that share could read it, and the computer reaches it outside Tor. Use
  a USB drive or a folder on this computer.

## 2026-11-03: wallet release `7e2a4392`, npm `shinjuku@0.3.158` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Added

- The wallet runs Tor for you. When you choose Tor, the wallet downloads Tor
  once (checked by its hash) and runs it in the background. No window stays
  open, and it works again after a restart.
- Windows needs no WSL. Setup runs the proof programs natively on Windows x64
  (and on Linux on arm64), with no administrator and no restart. Setup starts
  each program once before it makes a key, and says plainly when Windows or
  an antivirus blocks one.
- The `shinjuku` screen is where you do everything in a terminal: a private
  AI chat, add funds, send money out, pay a link, Tor on or off, save a
  backup, spending limits, connect an agent app. Each job runs inside the
  screen and comes back to it.
- A backup step before the first deposit: save the recovery file and the
  passphrase file to a USB drive or a folder, checked by hash, in one step.
  Agent apps ask for it too.
- The private AI chat shows its commands under the prompt (/model, /mode,
  /cost, /new, /help, /exit), lets you change the AI in the middle of a
  chat, and shows each model's price before you pay.

### Fixed

- On Windows, `npx -y shinjuku@0.3.158 setup` works in Command Prompt and
  `npx.cmd -y shinjuku@0.3.158 setup` in PowerShell, also on a second
  Windows account.
- With Tor on, the wallet never reaches npm outside Tor, also when an agent
  app starts it.
- A paste of several lines is one message in the chat (Ctrl+V and
  right-click in a Command Prompt window included). A pasted "y" never
  confirms a question.
- A payment that was prepared and never sent closes by itself; you never
  run a cancel step.
- Setup's download keeps what it already checked when it stops, works on a
  slow connection, checks the free disk space first, and two setups at once
  wait for each other.
- An agent app's entry starts the wallet the way that app does, and setup
  checks the start before it says the app is ready.

## 2026-11-03: wallet release `46b6176b`, npm `shinjuku@0.3.157` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- Private AI chat and `shinjuku infer` count every answer that was paid or may
  be paid, also when the AI provider fails after the payment, so a spending
  limit always holds. The chat says "nothing was paid" only when the wallet can
  prove it.
- A paid answer that did not come back is never dropped without a word:
  `/mode`, `/new`, Ctrl+C and the end of the chat tell you, and `/retry`
  finishes it without paying twice.
- A paid empty answer is reported as a failure, not as a success.
- Type `shinjuku infer` alone in a terminal and it asks for your question.
- The chat and `shinjuku infer` no longer print the AI provider's own error
  words, because they can repeat your question. Private AI receipts keep no
  provider header values on disk.

## 2026-11-03: wallet release `003fb669`, npm `shinjuku@0.3.156` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- With Tor on, the wallet's timing record shows each Tor connection it opens
  for a paid service: when it was asked for, when Tor answered, and whether it
  had to try again. This helps us find slow payments. No other change.

## 2026-11-03: wallet release `65d2837c`, npm `shinjuku@0.3.155` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- Private AI chat in a terminal breaks long lines at a space, inside the
  window, and keeps the indentation of the answer. Before, a line could break
  in the middle of a word.
- A payment made just after another person's payment waits less: the wallet
  reads only the newest part of the payment history again, not all of it, and
  our server gets the newest part sooner.

## 2026-11-03: wallet release `706b774a`, npm `shinjuku@0.3.154` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Changed

- With Tor on, the wallet sends the start of the secure connection to a paid
  service together with its Tor connection request, not after the Tor answer.
  This saves one round trip through Tor on each new connection.

## 2026-11-03: wallet release `d446c36d`, npm `shinjuku@0.3.153` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

### Fixed

- A payment you stop and then ask for again now goes through at sellers that
  refused the second try before. Before, such a seller refused it and you got
  your money back with no answer.
- The wallet's internal labels use the public Shinjuku name.

## 2026-11-02: wallet release `8ab2085b`, npm `shinjuku@0.3.152` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

The candidates 0.3.132 to 0.3.151 are withdrawn. npm marks them deprecated and
the website no longer serves their wallet files. Use 0.3.131 or this version.

### Added

- Private AI chat shows the Shinjuku look when it starts, asks whether you want
  one question at a time or a conversation, and lists only the models the AI
  service serves now.
- Pick the AI company first, then one of its most used models, or type to
  search all of its models. `/model` changes the model and `/provider`
  changes the company during the chat.

### Fixed

- The terminal names the AI price before it pays.
- Plainer terminal words for getting a deposit back and for a send that gets
  your balance ready first.

## 2026-11-01: wallet release `ca3639ce`, npm `shinjuku@0.3.151` (withdrawn)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the changes of
0.3.150 and these fixes:

### Fixed

- Private AI chat and the local AI server get your balance ready by themselves,
  then pay once. While it gets ready, the local AI server tells each app to try
  again shortly, at once.
- The private AI price words are true: the "at most" price covers a normal
  question, and the model list includes the AI service's own fee.
## 2026-11-01: wallet release `35457f8a`, npm `shinjuku@0.3.150` (withdrawn)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the changes of
0.3.149 and this fix:

### Fixed

- Private AI chat and `shinjuku infer` can use claude-opus-5 again. The price
  the wallet shows now includes the AI service's own fee, so the shown maximum is
  true and the answer is paid.
## 2026-11-01: wallet release `fe9d8f3d`, npm `shinjuku@0.3.149` (withdrawn)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the changes of
0.3.148 and this fix:

### Fixed

- In the terminal, `shinjuku curl` and a send of a fixed amount get a split
  balance ready by themselves, then pay once. You no longer run an extra
  command first.
- `shinjuku balance` says how much you can spend and how much fits in one
  payment now.
## 2026-11-01: wallet release `c6990ffc`, npm `shinjuku@0.3.148` (withdrawn)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the changes of
0.3.147 and this fix:

### Fixed

- When the wallet reuses proof files already on your computer, it keeps to the
  same size limits as a download.
## 2026-11-01: wallet release `a23e64e5`, npm `shinjuku@0.3.147` (withdrawn)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the changes of
0.3.146 and this fix:

### Fixed

- After an update of Shinjuku's on-chain program, the wallet reuses the proof
  files it already has and downloads only the few that changed (about 10 KB,
  not 191 MB), each checked by its hash.
## 2026-11-01: wallet release `1911a3de`, npm `shinjuku@0.3.146` (withdrawn)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the changes of
0.3.145 and this fix:

### Fixed

- After an update of Shinjuku's on-chain program, a wallet that is already
  running keeps working: payments, joins and unshields use the new files with no
  restart. A wallet used only in the terminal no longer waits minutes; it reads
  the new release list at once.
## 2026-11-01: wallet release `a104f1f4`, npm `shinjuku@0.3.145` (withdrawn)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the changes of
0.3.144 and this fix:

### Fixed

- When your balance is split into many small parts, a payment first joins them.
  The joins now run back to back with no fixed pause, and the payment goes out
  in the same request. Before, your agent had to ask again.
## 2026-11-01: wallet release `325c7ac7`, npm `shinjuku@0.3.144` (withdrawn)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the changes of
0.3.143 and this fix:

### Fixed

- The payment step at the start of a new 5-minute period no longer waits for
  Shinjuku's new on-chain marker either (0.3.143 fixed only the price quote).
## 2026-11-01: wallet release `d1d7233b`, npm `shinjuku@0.3.143` (withdrawn)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the changes of
0.3.142 and this fix:

### Fixed

- A payment that starts in the first seconds of a new 5-minute period no longer
  waits about 1 to 1.5 seconds for Shinjuku's new on-chain marker. It uses the
  newest marker that is still valid.
## 2026-11-01: wallet release `88aadc66`, npm `shinjuku@0.3.142` (withdrawn)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the changes of
0.3.141 and this fix:

### Fixed

- The line after a payment or an unshield is shorter for a wallet made by
  setup: it names `shinjuku balance` and the backup help, with no note about
  options.
## 2026-11-01: wallet release `ace1fa7c`, npm `shinjuku@0.3.141` (withdrawn)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the changes of
0.3.140 and these fixes:

### Fixed

- After setup, `shinjuku pay` uses the saved address of the private message
  service; you no longer type it.
- The line after a payment or an unshield now names `shinjuku balance`.
## 2026-11-01: wallet release `41c076e0`, npm `shinjuku@0.3.140` (withdrawn)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the changes of
0.3.139 and these fixes:

### Fixed

- After an update of Shinjuku's on-chain program, the wallet keeps working
  with no restart, in the terminal and in your AI app. Setup also reads the
  newest signed release list every time.
- The help of a command with no options no longer shows an empty "Flags:"
  heading.
## 2026-11-01: wallet release `51521402`, npm `shinjuku@0.3.139` (withdrawn)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the changes of
0.3.138 and this addition:

### Added

- For sellers: `shinjuku seller setup`, `shinjuku seller start` and
  `shinjuku seller status`. Setup asks for your price, your API address and
  whether to use Tor (on by default). Buyers then pay you privately, and the
  money goes into your private balance. Take it out with `shinjuku unshield`.
## 2026-11-01: wallet release `5bfd2104`, npm `shinjuku@0.3.138` (withdrawn)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the changes of
0.3.137 and these fixes:

### Fixed

- When a service takes your payment and then fails, the wallet now says so:
  paid, the service failed, no refund. If you ask again for the same thing,
  the wallet does not pay a second time. Before, it asked you to send again.
- `setup` on a wallet made for an older Shinjuku pool now moves it to the
  pool Shinjuku runs now. Before, setup stopped with an error.

### For sellers

- The seller service now calls your service only after it stores the payment
  receipt. A repeat of the same request gets the same answer, and a failure of
  your service gives the buyer a clear error.
## 2026-10-31: wallet release `65cad659`, npm `shinjuku@0.3.137` (withdrawn)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the changes of
0.3.136 and this fix:

### Fixed

- When a payment is waiting on its seller, the balance now says so: how much,
  and what happens next (ask again to finish it, or it comes back to your
  private balance by itself). Before, that money was simply not shown.

## 2026-10-31: wallet release `24c033c4`, npm `shinjuku@0.3.136` (withdrawn)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the changes of
0.3.135 and this fix:

### Fixed

- When a seller fails and Shinjuku sends your payment back, `shinjuku balance`
  in the terminal now shows the refund once it arrives. Before, only an agent
  app saw it at once; the terminal could show the money as missing for minutes.

## 2026-10-31: wallet release `45b6c2ae`, npm `shinjuku@0.3.135` (withdrawn)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the changes of
0.3.134 and these fixes:

### Fixed

- In an agent app, a payment to a new service that came soon after another
  payment could wait about 1.5 s more while the wallet read its history. The
  wallet now reads it before the payment needs it.
- `shinjuku infer status --verbose` now says that Codex pays once for each
  model call, so a turn with tool calls pays several times.

## 2026-10-31: wallet release `4a323f15`, npm `shinjuku@0.3.134` (withdrawn)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the changes of
0.3.133 and these:

### Added

- `shinjuku setup --add-to codex` adds the wallet to Codex (the Codex app and
  Codex CLI read the same settings file).
- The private AI address on your computer (`shinjuku infer start`) now works
  with Codex: it takes the newer OpenAI request format and tool calls, so a
  whole Codex session can run on it with each answer paid privately.
  `shinjuku infer status --verbose` prints the Codex settings.

### Fixed

- A private chat question that failed before anything was paid now says
  "Nothing was paid" and asks you to try again.

## 2026-10-31: wallet release `60d67f9e`, npm `shinjuku@0.3.133` (withdrawn)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the changes of
0.3.132 and these fixes:

### Fixed

- A new wallet in the folder `.shinjuku-shield` now works in every command:
  adding money at the end of setup, `shinjuku add-funds`, `shinjuku balance`
  and `shinjuku limits` (0.3.132 could not find the wallet there).
- If a private AI question was paid but the app stopped before its answer
  came, the wallet now tells you once, in every app. If the payment did not
  go through, you get the money back.
- The help no longer uses the word "pocket".
- A Tor message no longer runs into the line before it.

## 2026-10-31: wallet release `44c08777`, npm `shinjuku@0.3.132` (withdrawn)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.131` (wallet release `3c8b302d`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.131 and these:

### Changed

- Private AI chat keeps no copy of your words on your computer, and no
  fingerprint of them either. If you paid for an answer that never reached
  you, the wallet tells you once, in every app.
- The search for paid services now reads the whole public list (up to
  150,000 services; it read only the first 50,000), so it finds more of them.
- A new wallet lives in the folder `.shinjuku-shield` in your home folder.
  A wallet you already have stays where it is; nothing moves.
- The help and the hints no longer show the wallet's internal money steps:
  the wallet does them for you.

### Fixed

- Each older one-time deposit address is checked over its own Tor path, so
  the checks cannot be tied together.
- The wallet no longer offers a deposit when adding money is turned off.
- Plainer words in the help, the hints and the setup messages.

## 2026-10-30: 0.3.131 is the stable version

npm `latest` is now 0.3.131 (wallet release `3c8b302d`) for
`shinjuku-shield`, `shinjuku-shielded` and `shinjuku`. It replaces 0.3.86.
Install with `npm install -g shinjuku@0.3.131`.

## 2026-10-30: wallet release `3c8b302d`, npm `shinjuku@0.3.131` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.130 and these:

### Fixed

- A send that stopped at any point, also after it was signed, now finishes
  with the same plain command (`shinjuku unshield all`, `shinjuku balance`,
  or a new send in your AI app), to the address you chose. It never sends
  twice. The receipts say it is a send this wallet started itself.
- Ask your AI app to "send my money back to my wallet": it now uses the
  address you gave at setup and does not ask for it again.
- Ask your AI app to sell or swap a token: it now finds the tool for it.
- A limit you set with `shinjuku limits` now applies at the next payment in
  an AI app that is already open, also a new 24-hour limit. No restart.
- Setup now says how to switch Claude Code to manual mode, so that every
  payment and send asks you first.
- Setup now installs the newest `shinjuku` command at once, also in the
  first minutes after a release.
## 2026-10-30: wallet release `8f281d4a`, npm `shinjuku@0.3.130` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.129 and these:

### Changed

- A new wallet's first payment is faster: setup now does the one check of
  the wallet program that the first payment did before (it took 6 to 10
  seconds), and that check reads in parallel.
- The wallet reads each part of the payment history once, and a payment
  waits for the history read that is already running instead of starting a
  second one.

### Fixed

- If a send stopped part way, the same plain command (`shinjuku unshield
  all`, or a new send in your AI app) now finishes it first, to the address
  you chose. It never sends twice. Before, the command said your balance was
  0 and asked you to add money.
- When Shinjuku is busy, a send waits and asks once more. If it still
  cannot go on, it says in one plain sentence that nothing was sent and that
  the same command goes on where it stopped.
- A payment limit written as a count of the smallest USDC units (10000 for
  0.01 USDC) is now refused also in a newly started AI app.
- Setup on a wallet that uses Tor now asks before it replaces another
  wallet's entry in Claude Code.
- The end of a send no longer tells you to run a prepare step.
- The home screen's payment list keeps the AI source in view, and a proxy
  that does not answer is named in plain words.
## 2026-10-30: wallet release `1de148b9`, npm `shinjuku@0.3.129` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.128 and these:

### Changed

- If an AI app gives a payment limit as a count of the smallest USDC units
  (for example 10000 for 0.01 USDC), the wallet now refuses it and asks for
  the limit in USDC. Before, it read 10000 as 10,000 USDC.
- A paid answer now names the seller's price and Shinjuku's fee apart, so
  your AI app does not call the fee a network fee.
- The wallet waits less before it spends money left over from a payment.
- A send to your own wallet can finish sooner: Shinjuku checks for the final
  confirmation more often in the first seconds.

### Fixed

- Setup in a second wallet folder now asks once before it replaces the first
  folder's wallet in Claude Code. If you say no, nothing changes. The first
  wallet and its files are never touched.
- "Send all my money back to my wallet" uses the address you saved at setup.
  Your AI app no longer asks you to paste it.
- When your AI app blocks a send, the wallet keeps the question for you and
  adds no way around it. Setup says what Claude Code's auto mode does.
- The home screen now reads your balance itself when it is not known yet, and
  its payment list names where an AI payment came from first.
- When recent payments are still settling, the balance says how much one
  payment can use now and when the rest is ready.
- Tor messages in the terminal are plain words. When Tor is off, an AI app
  is told that any wallet tool can start it again. The message for a Tor that
  is too old says how to stop the old one first, and on Linux the restart
  command works without systemd.
- A token transfer names the real amount of SOL it gets back when it closes
  the token holder.
- A refunded receipt names the private payment it came from.
- Time ranges start at the least time a step can take, and the waits before a
  payment say in plain words what the wallet waits for.
## 2026-10-30: wallet release `821b09a3`, npm `shinjuku@0.3.128` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.127 and these:

### Changed

- A token transfer no longer asks you for SOL: Shinjuku pays the network fee
  of the sale. Before Shinjuku signs, it checks the sale byte by byte, so its
  fee key can pay for nothing else. What this shows: Shinjuku now sees which
  token you sell and how much, and the chain shows Shinjuku's fee key beside
  your key at the sale, as it already does when you make that USDC private.
- A token transfer now sends your USDC in one transfer, not in parts at
  random times. The amount sent never equals the sale's exact amount.

### Fixed

- If your Tor program is older than 0.4.9.13, the wallet now stops before it
  sends anything and gives you the command to install a newer Tor. Older Tor
  versions have a known fault that can link two of your payments.
- A slow Tor connection no longer holds a payment for a minute: the wallet has
  a spare Tor address for its history reads, and a slow download is no longer
  cut and started again from zero.
- In Claude Code and other AI apps, a send or a payment that first gets your
  balance ready now answers within about 100 seconds. It says what has moved
  so far, and asking again goes on with the same send. The time it gives is an
  honest range.
- The wallet pays nothing to a seller's address that misses a value the seller
  says it needs, and it tells you which value to add.
- Receipts say where an AI payment came from (terminal chat, AI app, local AI
  address), and a refund shows as refunded as soon as it is confirmed. The
  home screen shows every refund the same way.
- When another app uses the wallet, the message names that app and says to
  try again in a minute.
- Setup's last lines give Claude Code the same one-line setup command as the
  other apps, so its checks that move no money ask no question.
- The balance no longer mentions other tokens when it could not read them in
  time.

## 2026-10-29: wallet release `487128ca`, npm `shinjuku@0.3.127` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.126 and these:

### Fixed

- Setup in your AI app now asks for your own wallet address (optional), as
  the terminal setup does, and says where to find it: in Phantom or
  Solflare, Receive shows it; at an exchange, use its USDC deposit address on
  Solana. A send back to yourself then needs no address. When no address is
  saved, a send says where to copy one.
- The new command `shinjuku own-address` shows your saved address and lets
  you replace or remove it, with a yes/no question first. A removal counts at
  once, also in an AI app that is already open.
- In Claude Code, the wallet's checks that move no money (balance, receipts
  and the like) no longer ask "Do you want to proceed?" once you add the wallet
  with `shinjuku setup --add-to claude-code` or the home screen key `c`.
  Payments and sends still ask first. The wallet keeps a backup of the
  settings file it changes, and you can undo this in Claude Code's
  /permissions.
- Claude Code's question before a wallet tool now shows the name
  "Shinjuku Shield".
- The add-funds wait says "next try in 20 s", not a machine time stamp.
- The balance gives one amount you can spend, and names no parts of it. A
  larger payment first gets the balance ready by itself.
- `shinjuku unshield` prints "Sent" as soon as the money leaves, about 3 to 5
  seconds sooner, and says "Transaction:", not "Exit transaction:". If you
  close the window right after "Sent", the next `shinjuku unshield` finishes
  the wallet's records first, and nothing is sent twice.
- A send or payment that needs the wallet to join its balance goes on as
  soon as the join is final, up to about 30 seconds sooner.
- The home screen shows "waiting for" an amount while an add-funds address
  from your AI app waits for its USDC. Before, it said "none".

## 2026-10-29: wallet release `ffeec7cc`, npm `shinjuku@0.3.126` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.125 and these:

### Fixed

- A refund after a seller fails no longer waits behind a long read of the
  payment history. Right after a payment, the chain can list it about a
  second after it shows it; the wallet now reads again twice, one second
  apart, with every check, before it reads the whole history. Before, a
  refund could take more than 8 minutes.
- A failed transaction now counts as failed only when the chain has made it
  final. A refund and a deposit no longer give up on a transaction that
  could still go through.
- When a seller refuses a paid request with only "payment required", the
  wallet now shows the seller's own, more exact reason when the seller sends
  one.
- When a seller answered with errors and you ask again too late for the
  payment to reach it, the wallet now says what the seller answered, for
  example "The seller answered an error (HTTP 503)." Before, it said that the
  seller did not answer in time. An answer that only accepted the request and
  sent no data is no longer called an error.
- With an add-funds address already open, every answer now says that the
  address takes at least 0.01 USDC, and that less than that waits at the
  address until more arrives, with nothing lost. Before, your AI app could
  tell you to send less.
- When what is left of a limit is no more than Shinjuku's 0.001 USDC fee, the
  wallet no longer tells you to look for a cheaper seller: no price fits
  there. It names the limit and how to change it.

### Changed

- Private AI answers now give one price everywhere: "about 0.00312 USDC, at
  most 0.011 USDC" for a short question with the default model. That is what
  such an answer paid in every test, plus the most one answer can cost. Other
  models and lengths show only the most. Before, the terminal chat, a chat
  with a low limit and your AI app named three different numbers.
- The home screen now lists an AI answer under "last payments" as
  "private AI: qwen3-8-flash" (the model's name), as your receipts do. Before, it showed the AI
  provider's web address.
- The home screen now says "waiting for 0.05 USDC" (your amount) while an
  add-funds address waits for its USDC. Before, it said adding funds "none".

## 2026-10-29: wallet release `48f5c8ab`, npm `shinjuku@0.3.125` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.124 and these:

### Fixed

- On the first screen of a new install, the key `r` now restores a
  wallet: it asks for your recovery file, makes the wallet again with a new
  passphrase, finishes setup, and reads your money back from the chain. A
  restore that stops goes on where it stopped; if you stop its setup with
  Ctrl-C, it says that the same command goes on from there. Before, `r`
  printed a long page of technical steps.
- On Windows, restore no longer refuses a recovery file that you
  copied to a new place, such as your Desktop or a USB drive. It asks "Make it
  readable by you alone now? [Y/n]" and locks the file as setup does.
- A restore that finds 0 USDC now gives the add-funds step next.
- With a private balance of 0 USDC, the home screen keys `u` (send
  money out) and `p` (pay a link), `shinjuku unshield`, `shinjuku curl` and
  `shinjuku infer` now read your balance once, say that it is 0 and what the
  link costs, and give the add-funds step. They ask no question and pay
  nothing. This also holds while an add-funds deposit is still waiting for
  its USDC. Before, they asked for an amount, an address or a "y" first.
- With Tor on, a payment keeps its connection to the seller for up to
  20 seconds while the wallet makes the payment proof. Some sellers refused a
  payment that came on a new connection; the money came back, but you got no
  data. A kept connection never moves to another Tor route.
- When a seller fails and you ask again later, the wallet no longer
  sends Shinjuku's transfer to the seller once it is too close to its end (a
  transfer on Solana lasts about 30 seconds after it is signed). It says so:
  if the seller did not take it, the money comes back to your private balance
  by itself, usually about 2 minutes after the payment (up to about 7). Do not
  pay again until then.
- Private AI answers now name three numbers apart: what an answer
  usually costs (about 0.003 USDC for a default answer), the most one answer
  can cost (0.011 USDC), and the smallest limit for one payment that an AI
  answer needs (0.01 USDC, a limit and not a price). Before, your AI app could
  take that limit for the price.
- Adding less than 0.01 USDC now says that you can add 0.01 to 5 USDC
  at one time. Before, it said only "Nothing was paid or moved." Other answers
  that said only that line now say why: a note that is too long, a token
  transfer that cannot run, a wallet file that cannot be read at that moment
  (ask again in a minute), and a wallet from an older version.
- The price check now gives the same answer as the payment. Above
  your limit for one payment, it says the price and that your AI app asks you
  to allow it once if you ask to buy it. Near your 24-hour limit, it names
  that limit and what is left of it. It also checks the limits saved in your
  wallet.
- When your AI app answers the "Allow it once?" question without
  showing it to you, the wallet now says so. Before, it said that a yes for
  another payment had replaced yours.
- Your receipts now say when a refund was sent, and whether it is
  final on chain yet. Before, they could say "on its way" for about a minute
  after the refund arrived.

### Changed

- `shinjuku limits` now says where a low limit for one payment stops
  AI answers: the AI in your terminal (`shinjuku chat` and `shinjuku infer`)
  needs a limit of at least 0.01 USDC, and your AI app can ask you to allow
  an answer above the limit, one answer at a time. After you decline an AI
  answer or a payment, your AI app gives the limit that stops these
  questions only if you ask for that.
- A wallet that holds only money it received no longer says that a
  payment can spend it. A payment, the price check and the list of AI models
  now say that this money can pay a seller only after you add funds once
  (0.01 USDC or more), and they ask nothing. You can still send it to a
  wallet address, one received payment at a time.
- The home screen also shows the USDC that is public on your
  wallet's own address: the amount from the last finished read by
  `shinjuku balance` or your AI app, how long ago that read was (for example
  "read 12 min ago"), and the next step. The home screen itself still reads
  nothing from the network, and shows no row before the first saved read.
  `shinjuku balance --refresh` now reads that USDC at the same time as your
  private balance, so over Tor it names that USDC more often, and its whole
  answer comes sooner.

## 2026-10-29: wallet release `885a1cb2`, npm `shinjuku@0.3.124` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.123 and these:

### Fixed

- Asking again for a paid request could pay twice. After you allowed a payment
  once and the seller failed, a second call of the same request now sends the
  same payment again or gives back its saved answer. It never pays more than
  the first payment. It never says "Nothing was paid" for a request that
  already has a payment, and it gives no new request id for it. This also
  holds after the wallet restarts and in the AI chat.
- A request that you closed now says "this request was closed earlier". It
  no longer loops on "Ask again".
- A request id that another unfinished request uses, with nothing sent yet,
  now says so: "Nothing was paid: another request has this id and X USDC set
  aside." It offers two steps: finish that request, or close it and send
  yours. Before, it said only "Ask again to pay for this one".
- A payment that is ready but was never sent now says so ("Nothing was sent: a
  payment of X USDC is prepared") and names the same request. You can send it,
  or cancel it first. This also holds for one that an older version of the
  wallet made ready.
- Cancel now gives your spending room back for a request that was never sent,
  and for a sent one that the wallet proved can never arrive.
- A payment that the wallet made ready but never sent now follows the
  limits you have now. Before, it was sent with no check. Above your limit
  for one payment, your AI app asks "Allow it once?" first: a yes sends
  that same payment, never a second one, and a no sends nothing.
  `shinjuku curl` asks "Pay X USDC for ...? [y/N]" first. Above a limit
  that you lowered with `shinjuku limits` after the payment was made ready,
  and in `shinjuku infer`, `shinjuku pay`, `shinjuku chat` and the local AI
  address, the wallet stops, sends nothing, and says how to raise the limit
  or close the payment. This also holds for such a payment that an older
  version of the wallet made ready.
- A payment that was made ready but whose price offer ran out before it
  was sent can never be sent. The wallet now says so at once, with no
  "Allow it once?" question, and tells you to close it before you try
  again: in your AI app, in the terminal, in the AI chat and at the local
  AI address (HTTP 402, not 500). Before, no answer said what happened.
- A payment that the wallet made ready but never sent now also stays
  inside your limit for all payments together. Above that limit, the
  wallet sends nothing and does not ask: raise the limit with
  `shinjuku limits`, or cancel the request.
- Cancel now closes every payment that is ready but was never sent.
  Before, it said there was nothing to close for some of them. Cancel
  gives your spending room back, and the wallet never sends that request
  after it.
- `shinjuku cancel` now takes the request id that you paid with, also for
  a payment that Shinjuku makes for you.
- `shinjuku cancel` for a payment that it cannot close printed only an
  error code. It now says why and what to do next: the payment is finished
  and paid, it never went through (pay again with a new request id if you
  still want it), it was paid to Shinjuku (run the command that started it
  again, with the same request id; it never pays twice), or this wallet has
  no payment with that id.
- A payment that Shinjuku makes for you, whose first step never went
  through, now ends with nothing paid. The wallet does not send it to the
  seller again, and it does not count against your limit for one seller
  site. Your balance no longer shows a refund for it. Asking for the same
  request again says that nothing was paid, and gives the earlier answer
  when there is one. Cancel now says the same: nothing was paid and nothing
  comes back. Before, it could say that the payment was finished and paid,
  or that a refund was coming.
- A payment that an earlier run of the wallet sent, and that this run
  finishes, now counts once: in your 24-hour limit, not again in the limit of
  this run.
- After a seller refused a payment, the wallet waited up to 8 seconds and then
  still said "not certain". It now answers within about 1 second. Your
  receipts and your balance show the result later.
- A balance that the wallet is checking again now says so: "Your last known
  balance is X USDC private; the wallet is checking it now. Ask again in about
  30 seconds." A refund that arrived no longer shows as "coming".
- Short answers in your AI app were cut in the middle of a sentence. The
  wallet now drops whole sentences, never part of one.
- A wallet with missing setup files said that a standard USDC payment could
  still work. That was false: every payment needs the setup files. It now says
  one sentence: run `shinjuku setup` in a terminal, then reconnect the wallet.
  Every message now calls these files "setup files".

### Changed: paying more than your limit ("Allow it once?")

- When a request asks to pay more than your limit for one payment, the wallet
  reads the price first. A price inside your limit pays with no question. A
  price above it asks you once, and the question shows the price and the fee
  apart. Your yes covers that total only. Before, the wallet asked before it
  knew the price.
- The wallet asks only when a yes can pay. When your 24-hour limit or another
  limit would still stop the payment, the answer names that limit and what
  works, with no question. When your saved balance is below the total, it
  says so, with no question.
- A yes now pays in a wallet whose limits you set with `shinjuku limits`.
  Before, the wallet's own check refused the payment after your yes. A yes
  never lifts your total limit for all payments.
- A yes is kept for the same web address only. Another page of the same site
  asks again. A new question for a request removes an earlier yes for it.
- When the time for a call runs out while the question is open, the wallet
  tells your AI app to close the question and pays nothing. When your AI app
  stops the call, the same happens. A new call opens a new question.
- In the AI chat, the question shows the most that an answer can cost plus
  the fee, and your yes covers that total. An answer that would cost more is
  refused with your real limit named. The 24-hour limit no longer stops an
  answer that it can pay. A refusal suggests a shorter answer or a cheaper
  model. The chat names the AI service, not "this seller".
- When the wallet offers a new request id, it now says to use it only if you
  still want that request.
- The limit for one seller site in 24 hours now counts the payments that
  Shinjuku makes for you by the seller's site, at the price plus the fee.
  Before, it counted them under Shinjuku's own site.

### Changed: AI answers (`shinjuku chat`, `shinjuku infer`, and the local AI address for your apps)

- A private AI chat can now pay an AI service that offers both a private
  payment and a standard USDC payment: Shinjuku pays it for you. Before, the
  chat refused that service. A service that offers only a private payment is
  refused, as before.
- A request that your app sends again with the same request key
  (`Idempotency-Key`) to a restarted local AI address now gets its first
  payment's answer and pays nothing more. Before, it got a limit refusal.
  `shinjuku infer --request-id` with a held id finishes or replays its own
  payment at a lower `--max-payment`.
- When Shinjuku cannot take a payment, the chat, `shinjuku infer` and the
  local AI address say what happened in plain words, with one step: another
  model, try again in about 5 seconds, or run setup and restart. The local AI
  address answers HTTP 402, or 503 when Shinjuku cannot take a payment now,
  not 500.
- A request id that is already in use is now explained by what that request
  did: a payment that left (with its amount), a payment that is prepared and
  not sent, an earlier try that is not finished (close it first), or a
  closed request. Each answer gives the step that works. The chat's last
  error line no longer ends in a code. For a payment that is ready but not
  sent yet, it says so, with `/retry` (it sends that same payment, never a
  second one) and the close step.
- `shinjuku infer` and the local AI address now measure a payment that is
  ready but was never sent at its own amount, not at the most that the
  answer could cost. When the `--max-payment` that you typed is below that
  amount or above your limits, the next step names `--max-payment` at that
  amount.

### Changed: words

- In `shinjuku curl`, the errors and the terminal hints, plain words replace
  the payment type names: "a private payment", "a standard USDC payment" and
  "hidden-amount payments". The `shinjuku curl` paid line now says "paid X
  USDC from your private balance in transaction S (the chain does not show
  who paid)", or "Shinjuku paid the seller for you".
- A seller that takes too long to charge now gets: "This seller takes too
  long to charge, so it cannot be paid. Not known yet whether your X USDC
  comes back. Nothing to do now." Before, it said the money "comes back if
  the charge failed", which you could not check.
- A token send whose saved record cannot be read now says that nothing moved
  in this call and that you can start a new send.
- `shinjuku balance --refresh` and `shinjuku recover` with `--rpc-file` now
  keep your RPC address in your file. Before, they passed it on as a typed
  address and printed a warning that told you to use `--rpc-file`, which
  you already did.
- `shinjuku pay` and `shinjuku unshield` with `--rpc-file` now send their
  chain reads to your own RPC. Before, some of these reads still went to
  Shinjuku's server. The public payment history that the wallet checks
  still comes from Shinjuku's history service unless you add
  `--history-rpc own`.
- `shinjuku unshield` with your RPC address in `UNDERMARKET_SOLANA_RPC_URL`
  no longer prints a warning about `--rpc` after the send.
- The 24-hour limit message now names `shinjuku limits`.
- When a payment is above your limit for one payment, or above what is left
  of your limit for all payments together, the answer in your AI app now
  names that limit and the amount, not an error code.
- `shinjuku curl`, `balance`, `pay`, `setup`, `infer`, `chat` and the other
  commands print their progress paragraphs only with `--verbose`. An answer
  that you save with `> file` no longer fills the terminal.

### Changed: the terminal home screen

- A new opening animation in the brand colors, with the shield mark. It ends
  on "SENDER HIDDEN" (nothing is paid at the opening). It takes about 3
  seconds.
- The home screen says SHINJUKU SHIELD and shows your data sooner. The shield
  mark now shows in a standard 120 x 30 terminal window, and every line fits
  from 80 columns.
- The home screen shows which AI apps use this wallet. With Tor off, it says
  that your internet address is not hidden. A wallet that opens only with its
  passphrase says that your AI app cannot open it.
- Plain labels: "[u] send money out", "only you hold your keys", "last
  payments".
- The key `c` ("connect an agent") now adds the wallet only to the AI app you
  pick. It then tells you to restart that app and ask "what is my balance".
  Before, it ran the full setup.

## 2026-10-28: wallet release `916f76a4`, npm `shinjuku@0.3.123` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.122 and these:

- `shinjuku curl` with a `--max-payment` above your own limit stops at once
  and says so. Before, it first asked the site for its price, which took
  about 6 seconds over Tor.
- A payment that stops at a limit says it in one plain sentence: the price,
  your limit, that nothing was paid, and what to do next (`shinjuku limits`
  shows your limits and asks for new ones). Before, it could print only an
  error code, or name an internal id.
- When a payment that Shinjuku makes for you is above your limit, "Allow it
  once?" and the answer after Decline name the seller's price and Shinjuku's
  fee apart, for example "the price 0.005 USDC plus Shinjuku's fee 0.001
  USDC".
- The private AI address for your other AI apps says "your private balance
  is 0 USDC" when the wallet just checked and found nothing, also right
  after you start it.

## 2026-10-28: wallet release `67cedf24`, npm `shinjuku@0.3.122` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.121 and these:

- Your agent app is told, in every answer, never to reach a paid site or look
  up its address on its own (no browser, no curl and no DNS lookup, also over
  HTTPS), also when you ask for no Tor: that would show your IP address to the
  site or to a DNS company. Before, an agent app asked to check a site without
  Tor looked up its address itself.
- With a private balance of 0, a payment or an AI question above your limit
  says that the balance is 0 and how to add money, also when the last check of
  your balance is more than a minute old: the wallet checks again first. Before,
  it could still ask "Allow it once?". A wallet with money makes no extra
  check, so payments are not slower.
- A balance answer names the check it just made, not an older one.
- "Allow it once?" for a payment that Shinjuku makes for you names the
  seller's price and Shinjuku's fee apart, for example "the price 0.005 USDC
  plus Shinjuku's fee 0.001 USDC".
- The private AI address for your other AI apps says "your private balance is
  0 USDC" when the wallet knows it is 0.
- `shinjuku infer` shows each amount once ("--max-payment 0.005 USDC").

## 2026-10-28: wallet release `b2d6f450`, npm `shinjuku@0.3.121` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.120 and these:

- When a paid site cannot be reached, the answer tells your agent app never
  to reach that site on its own (with its own tools that would show your IP
  address to the site), and not to try again at once. It says why when the
  wallet can tell, and what you can do. The agent app also gets this rule
  when it starts. Before, an agent app could offer to check the site without
  Tor.
- With a private balance of 0, a payment or an AI question above your limit
  says that the balance is 0 and how to add money. It no longer asks you
  "Allow it once?" first, a question whose yes could not pay.
- The private AI address for your other AI apps, and the agent app answers,
  no longer show internal codes of the wallet.
- When Tor on your computer keeps closing connections with no answer, the
  wallet stops after a few tries and says to check that Tor runs. Before, it
  tried again with no limit until the request's time ran out.
- `shinjuku infer` above `--max-payment`, `shinjuku limits` with less than
  the 0.001 USDC fee left, and `shinjuku chat` with a limit too small for one
  answer say so in plain words, and the chat says it when it starts.
- The lists of paid services that the wallet searches for you are kept for
  up to 24 hours. A new start downloads a list only when its copy is older than
  that, and a search answers at once from an older copy while a new one
  downloads. Before, each start more than 10 minutes after the last download
  fetched about 25 MB again, at the time of a first payment.

## 2026-10-28: wallet release `967a5d2f`, npm `shinjuku@0.3.120` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.119 and these:

- On Windows, `shinjuku setup` in a terminal no longer loses your first Enter
  at its second question. The opening animation does not read keys on
  Windows; Ctrl+C still ends it. On other systems any key still skips it.
- `shinjuku curl` checks your spending limits before it asks you to pay. When
  a limit has no room for the price, it says which limit and what to do, and
  asks nothing. Before, it asked, and refused only after you answered y.
- When you choose Decline at "Allow it once?" (or close the question), the
  answer says only that you did not allow the payment and that nothing was
  paid. Before, it also kept the limit's own refusal, and an agent app could
  report a second reason that was not true.
- `shinjuku infer` refuses a payment limit below the least an AI answer costs
  before it reads your balance, so the answer comes at once.
- When a payment would pass your limit for any 24 hours, the terminal shows
  the plain sentence only, with no internal code.
- When a payment needs more than is left of one of your limits, the step
  names that limit and the least it needs, not a higher maximum for the
  command (which the wallet would refuse again).
- `shinjuku limits` shows what is left now of your limits for any 24 hours
  and for all payments, and says when that is too little for an AI answer.
- The private AI address for your other AI apps answers an empty or low
  balance and a reached limit with the standard code these apps know
  (`insufficient_quota`), so they show the message and do not retry.

## 2026-10-28: wallet release `27af600c`, npm `shinjuku@0.3.119` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.118 and these:

- `shinjuku setup` in a terminal opens with the Shinjuku animation before its
  first question. Any key skips it. A setup with `--yes` does not play it.
- When your own spending limits are below what a payment needs, every answer
  gives one step: `shinjuku limits`. Before, some answers asked you to raise a
  limit for one command, and the wallet then refused that payment anyway. A
  limit for one command above your own spending limits is refused before
  anything starts.
- Your limit for any 24 hours now counts every payment of the wallet, also
  after you restart the private AI address or the terminal chat, and also for
  `shinjuku infer`, `shinjuku curl` and `shinjuku pay`. When the limit is
  reached, the answer says to wait or to run `shinjuku limits`.
- The terminal chat shows the room you have left in your 24-hour limit,
  counted over every payment of the wallet, and stops before a payment that
  would not fit. Before, it showed its own room only.
- `shinjuku balance` also shows USDC on the wallet's own public address that
  is not private yet, and how to make it private.
- `shinjuku infer` counts Shinjuku's 0.001 USDC fee in its first check, so a
  limit of 0.01 USDC per answer is refused before anything starts, with the
  limit that works (0.011 USDC).
- When the private AI address for your other AI apps cannot pay because of
  your spending limits or an empty balance, its answer says that nothing was
  paid and gives the command that works. Before, it could say that a payment
  may have gone out, or give a server error.
- While your agent app pays, the wallet pauses its download of the list of
  paid APIs, and continues it after the payment.
- The agent's texts use plain words. A balance check is always safe: it starts
  no payment.

## 2026-10-28: wallet release `ec36e97e`, npm `shinjuku@0.3.118` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.117 and these:

- The QR code of a deposit address shows in the chat: as a picture in an app
  that shows pictures, and as text in a terminal. The wallet no longer saves
  it as a file and gives you the file's path. `shinjuku add-funds` no longer
  prints an image path under its QR code.
- When the search for paid APIs could read only part of a long seller list,
  the answer says how much of that list it searched.
- When the private AI address for your other AI apps has a limit per answer
  below 0.011 USDC (the AI provider's standard 0.01 USDC payment plus the
  0.001 USDC Shinjuku fee), each answer about it says so and gives the exact
  command that raises the limit, for the place your limit came from.
- The agent does not tell you the names of the wallet's tools, fields or
  codes, unless an answer asks it to pass a code on. The wallet's texts name
  Shinjuku where they used a technical word for our payment service.

## 2026-10-28: wallet release `396cdf6f`, npm `shinjuku@0.3.117` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.116 and these:

- The search for paid APIs reads the public seller lists through Shinjuku's
  own copies of them. Before, with Tor on, two of the lists refused the
  search, so it skipped them. Now every list works with Tor, and no list
  host sees your search. Your search words still stay on your machine.
- When a list cannot be read, the answer says which list was not searched.
- When your limit for one AI answer is below 0.01 USDC, the AI chat says why
  no answer can start and the one step that works. The `limits` command
  says so when you set such a limit.
- The price check of a paid URL says when your private balance is too low to
  pay it, before you say yes.
- After you decline an "Allow it once?" question, the agent says that you
  declined it. It does not ask you whether a question showed.
- When you ask for the AI models with no question, the answer lists them
  with their notes and the price of a default answer. It says when your
  limit or your balance is too low for an answer.
- A balance of 0 says that nothing can be paid yet and how to add money.
- The wallet deletes its old copies of the seller lists (about 80 MB) once.

## 2026-10-28: wallet release `458187f8`, npm `shinjuku@0.3.116` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.115 and these:

- A private send leaves in one transfer. The wallet no longer splits a send
  into parts at random times. A send in parts that an older version started
  still finishes.
- In a terminal, a send of money you received goes straight to the address.
  Before, the terminal first paid the wallet itself, and the send took longer.
- Before the wallet says your private balance is 0, it reads the chain. In a
  terminal, `infer`, `curl` and `unshield` check the balance before the first
  question. At 0 they say how to add money. Before, you could answer every
  question and then learn that there was no money.
- A payment or an AI question with no money says that nothing was paid and
  how to add money. Before, the AI chat said that it may be paid already.
- The words that an answer gives you name no tool and no field. They say
  what to ask for in plain words, for example "ask me to add funds".
- A balance of payments you received says that you can send them to a
  wallet address, and the receipts list each received payment. Before, the
  balance said that no payment could use them yet.
- A balance that the wallet still reads shows your public USDC and how to
  make it private.
- A spending limit says where it was set. When no limit is set, setup and the
  balance say how to set one in a terminal.
- When the wallet is not set up, its status says so and offers setup.
- The AI chat shows one price in its banner.
- When a seller offers several ways to pay, the wallet picks Solana USDC.
- The wallet accepts a seller's payment terms that name the address you asked
  for with its query items in another order. Before, it refused them.
- The wallet reads the pool history in fewer requests, and two reads at the
  same time share them. The first payment stays fast when the pool history
  grows past 4,096 records. Each history request has a random number, so
  requests over Tor do not link by their numbers.

## 2026-10-27: wallet release `148b3f52`, npm `shinjuku@0.3.115` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.114 and these:

- When a payment is still open with the seller, the answer no longer shows
  you its request id. The agent keeps the id and uses it to ask for the
  result.
- When the agent app ends the wallet during a private send, the next start
  finishes the send without holding up your first payment. Before, that
  payment could wait about 8 seconds.
- A private send in parts no longer stops and starts again when a part
  finishes before the chain marks it final. The wallet waits a few seconds
  and tries again. Before, such a part took about 25 seconds longer.

## 2026-10-27: wallet release `dc0b6b99`, npm `shinjuku@0.3.114` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.113 and these:

- A refund notice names the payment it belongs to ("for the payment to
  example.com"), and the list of refunds on their way names the seller too.
  Before, two refunds side by side could read as one conflict.
- A refund notice stays until an answer shows it, also when the agent app
  starts the wallet again between answers. Answers to an AI question carry
  refund notices too. Before, some notices were lost.
- The agent keeps request ids to itself in every answer that carries one.
- A payment answers sooner after the seller answers: the wallet checks older
  refunds while the seller works. Before, that check could add up to 3
  seconds after the seller answered.
- A payment during a private send in parts waits for one step of a part, not
  the whole part. Before, a payment or an AI question could wait about 30
  seconds.

## 2026-10-27: wallet release `bfaedd12`, npm `shinjuku@0.3.113` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.112 and these:

- A payment can go while a private send in parts runs from the same money.
  Before, a send in parts from one account stopped every other payment until
  its last part went.
- After an agent app starts the wallet again, a send keeps the time it really
  left. Before, a new send to the same address could be taken for an earlier
  one, and the agent had to ask again.
- A long answer from a seller shows its first 20,000 characters, and the
  wallet saves the whole answer to a file that the answer names. Before, an
  agent app could refuse the answer as too long.
- The agent keeps request ids to itself, and the answers name a private send
  by its amount and the address it pays.
- The words about money that a private send keeps are now true: a send keeps
  nothing after its last part goes, and stopping the send frees it at once.
- When the Shinjuku account that pays the network fee of a payment is low,
  the answer says so and asks you to try again later. Before, it said to try
  again in a minute.

## 2026-10-27: wallet release `1406c0d4`, npm `shinjuku@0.3.112` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.111 and these:

- Answers no longer show you a request id. Before, the agent could tell you
  "The request ID is auto-..." about an id you never use. The agent still
  reads the id from the answer when it must pass it.
- The balance names an open private send by its amount and the address it
  pays.
- The request id of a payment and of an AI chat says to leave it out for a
  new payment or question. Before, an agent could make the same id for the
  same question in a new conversation, and the answer then spoke of a
  payment made earlier.

## 2026-10-27: wallet release `ca9504f8`, npm `shinjuku@0.3.111` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.110 and these:

- The request id of a deposit and a send says to leave it out for a new one.
  Before, an agent could make up an id that an earlier send used, read that
  old send, and ask you about a send you never made.
- A token transfer with the request id of an earlier transfer says that this
  call moved nothing, and names one new request id. Before, it said "Done."
- A payment or an AI chat with the request id of a payment from more than 10
  minutes before names one new request id.

## 2026-10-27: wallet release `f6ab1c40`, npm `shinjuku@0.3.110` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.109 and these:

- While a private send keeps money for its next payment and the change of
  your last payment is still on its way, the balance says when one payment
  can use that change, and how much. Before, it said that no payment could
  use the money yet, so agents told the user that new payments would fail.
- The balance gives that time and amount only when no private send can still
  take the change. Otherwise it says that no payment can use the money yet.
- A payment or an AI chat with a request id that an earlier payment used now
  says that nothing was paid, and names one new request id to use.

## 2026-10-27: wallet release `b09cef56`, npm `shinjuku@0.3.109` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.108 and these:

- A private send keeps the money that its next payments need. Other payments
  and sends can no longer split that money, so the last payment of a send no
  longer waits until you cancel it. A payment that only this money could pay
  says so, names the send, and names the call that stops it.
- When a payment of a private send fails a try, every answer says so: how
  many tries, why, and that the wallet tries again by itself. A cancel says
  how much came back to the private balance.
- When the wallet must first get the balance ready to pay, the first answer
  of the payment is no longer an error. It says that the wallet gets the
  balance ready, then pays.
- A shield or a send asked again with the request id of a finished one names
  one new request id to use.
- When a seller's payment offer names no fee payer, the answer also names the
  price that the offer asks.
- A refund answer asked again gives the same reason as the first answer: the
  seller's answer code, a seller that charged too late, or a request to fix.

## 2026-10-27: wallet release `3163c1c6`, npm `shinjuku@0.3.108` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.107 and these:

- Install the terminal command with `npm install -g shinjuku@0.3.108`, then
  type `shinjuku setup`. The npm page now shows these two lines first.
- The first payment after the agent app starts the wallet no longer waits
  about one second for the seller search: the wallet reads and writes its
  saved seller lists in small steps, and never while a payment runs.
- When a seller's payment offer cannot be paid (another network or token, or
  no fee payer), the answer says why, says that nothing was paid, and says to
  pay another seller.
- Each refund on its way names the request id of its payment, so an answer
  about one payment never shows another payment's refund as its own.
- A shield asked again with the request id of a finished shield says that
  this call moved nothing, and to use a new request id.
- While a private send still has payments to go, the balance answer names
  it: its request id, how much is sent and left, and when the next payment
  goes. The agent no longer asks you for the send's id.
- When the `node` command is older than Node.js 22, the first line says
  which Node it found, where, and to install Node.js 24.
- `shinjuku` with no command starts with `setup`. The terminal says "this
  wallet's own key" for the address the wallet receives on, so it is not
  mixed up with your own address from setup.

Open in this version (no money is lost): when other payments or sends run
while a private send waits between its payments, its last payment can wait
until you cancel it. The value stays private, and a cancel gives it back to
the balance. The fix comes in a later release.

## 2026-10-27: wallet release `28821f7e`, npm `shinjuku@0.3.107` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.106 and these:

- Install the terminal command with `npm install -g shinjuku@0.3.107`.
- Right after a payment, the balance says that one payment can use the rest
  after the last payment settles; it no longer says that no payment can use
  it, and the next payment waits for it by itself.
- When a seller refuses after payment, the answer shows the seller's own
  reason, and no error code asks the agent to try again while the text says
  that there is nothing to do.
- A seller that works more than about 30 s before it charges cannot be paid
  by any wallet: a Solana payment expires about 30 s after it is signed. The
  answer now says so, and says that the payment comes back once the payment
  service proves that its transfer expired.
- The wallet starts to read its own public USDC, its other tokens and its
  open add-funds addresses when the agent app starts it. A read that does not
  answer in time says so, and never looks like an empty balance or "no
  tokens". One balance request after a deposit lands starts that deposit.
- Agent apps show `shinjuku <command>` for each terminal step, and you stop
  the private AI address by asking the agent.
- In the chat, `/balance` reads the balance itself.

## 2026-10-26: wallet release `f8173150`, npm `shinjuku@0.3.106` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.105 and these:

- Install the terminal command with `npm install -g --no-audit --no-fund shinjuku@0.3.106`.
- Cancel: a payment that the payment service proves it never received is
  cancelled, nothing is paid, and the balance no longer counts it. A payment
  still on its way says that it is not finished and that the same request id
  is safe; it never promises a refund.
- A payment that no one payment can cover now asks the payment service for
  nothing, so nothing is held for it.
- The wallet gets the balance ready to send (it puts its notes together) with
  fewer stops: an attempt that sent nothing does not count, and the last
  check runs once instead of waiting inside the step.
- Texts give only times that the wallet or the payment service measures. A
  balance that no payment can use yet says so in one plain line.
- Over Tor, each money step other than a payment (add funds, a send, each
  part of a private send, getting the balance ready) runs on a Tor circuit of
  its own, so one circuit never links two of them. The local AI address keeps
  the payment service's onion ready, as the MCP server does.

## 2026-10-26: wallet release `2408266a`, npm `shinjuku@0.3.105` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.103 and these:

- Install the terminal command with `npm install -g --no-audit --no-fund shinjuku@0.3.105`.
- The balance answer names the wallet version that runs, and `shinjuku version`
  names the `shinjuku` command.
- A private send of one payment that must wait says how long it waits and that
  it is one payment. The texts for a send in parts say that the parts are
  random whole cents, and equal when the amount allows no other split.
- The receive address says which payers can pay it.
- No update notice to an older version than the one that runs.
- When a seller asks to be paid at another URL, or its URL moved, the answer
  names that URL. Nothing is paid.
- The deposit warning shows its amount in USDC.
- A first payment over Tor is faster: the first contact with the payment
  service brings its settings, the history checks start earlier, and the chain
  time stays fresh while a payment waits for the payment before it.

## 2026-10-24: wallet release `b5da74cb`, npm `shinjuku@0.3.103` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.102 and these:

- Install the terminal command with `npm install -g --no-audit --no-fund shinjuku@0.3.103`.
- `shinjuku curl` and a one-question `shinjuku infer` return to the prompt
  right after the answer.
- When a payment is over a spending limit that is set in the agent app's
  wallet entry, the answer names the entry that setup adds (`shinjuku`).
- The amount paid in the balance no longer counts a payment that came back
  to you as a refund.
- A receipt of a seller that sends no transfer signature says that it has
  no seller transaction to show.
- With `--verbose` in a terminal, the progress lines wait until you answer
  a question.

## 2026-10-24: wallet release `3a984162`, npm `shinjuku@0.3.102` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.101 and these:

- Install the terminal command with `npm install -g --no-audit --no-fund shinjuku@0.3.102`.
- `shinjuku chat`: when Shinjuku's payment service is busy or not ready,
  the chat says that nothing was paid and when to ask again (or `/retry`).
- `shinjuku add-funds`: Ctrl+C while it waits for your deposit prints one
  line: what it waited for, and the command to continue.
- `shinjuku curl` in a terminal shows only the price question, the answer
  and what it paid. Add `--verbose` to see the progress lines.
- `shinjuku unshield all` names the amount in its question, also right
  after payments. `shinjuku unshield --verbose all` works too.
- A no at a confirm question stops the command with one line, not an
  error.
- Ctrl+C at setup's money question says that setup is done. Setup run again
  shows the private AI lines and the lines to add the wallet to an agent
  app.

## 2026-10-24: wallet release `1c3d204e`, npm `shinjuku@0.3.101` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.100 and these:

- Install the terminal command with `npm install -g --no-audit --no-fund shinjuku@0.3.101`.
- An AI answer gets 4096 tokens by default (512 for `claude-opus-5`) in
  `shinjuku chat`, `shinjuku infer`, the private AI address and the
  `inference_chat` tool. At 2048 tokens a 300-word `qwen3-8-flash` answer
  stopped before its end: the model thinks before it answers, and those
  tokens are paid too. At 4096 tokens the same answer was complete and
  cost 0.00312 USDC in a live test. The price follows the token limit, not
  the length of the answer.
- `shinjuku chat`: after you add funds in another terminal, `/balance`
  starts from the newer balance, or says that money came in.
- `shinjuku add-funds`: the ready line and the stop line name no internal
  run name.
- Ctrl+C at a question in a terminal stops the command with one line: it
  says that nothing was sent or paid.
- `shinjuku unshield all` and `shinjuku unshield 0.5` take the word as the
  amount.

## 2026-10-24: wallet release `fe6cb068`, npm `shinjuku@0.3.100` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.99 and these:

- Install the terminal command with `npm install -g --no-audit --no-fund shinjuku@0.3.100`.
- One default AI model, `qwen3-8-flash`, for `shinjuku chat`, `shinjuku infer`,
  the private AI address and the `inference_chat` tool. An answer pays for
  up to 2048 tokens (512 for `claude-opus-5`). Correction: in a later live
  test a 300-word answer stopped at this 2048-token limit (it paid
  0.002062 USDC); 0.3.101 gives 4096 tokens. `deepseek-v4-1-flash` stays available
  (`/model deepseek-v4-1-flash` in the chat): in that test its AI provider
  took the payment and answered an error instead of a long answer.
- `shinjuku chat`: when the AI provider keeps a payment and sends an error
  instead of an answer, the chat says so, says that the payment does not
  come back, and counts it in `/cost` and at the end. Ask again or pick
  another model with `/model`. When an answer is only late, `/retry` still
  asks again with the same payment and never pays twice.
- `shinjuku chat`: the wait is one line that counts the seconds. `/balance`
  counts down from the last balance it read. `/quit` and `/q` end the chat.
  A balance too low for an answer says that nothing was paid: add funds in
  another terminal, then type `/retry`.
- Setup no longer asks about private inference, and its next step names the
  chat first.
- `shinjuku add-funds` prints shorter lines in a terminal.
- `shinjuku unshield`: the confirm of a send of all names the amount, and
  no line shows an internal step name.
- `shinjuku help infer --verbose` lists every flag of `infer`.

## 2026-10-24: wallet release `5023a291`, npm `shinjuku@0.3.99` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.98 and these:

- Install the terminal command with
  `npm install -g --no-audit --no-fund shinjuku@0.3.99`, then run `shinjuku help`.
  The lines for your agent app still name `shinjuku-shield@0.3.99`.
- One default AI model, `deepseek-v4-1-flash`, for `shinjuku chat`,
  `shinjuku infer`, the private AI address and the `inference_chat` tool.
  `qwen3-8-flash` stays available (`/model qwen3-8-flash` in the chat).
- `shinjuku chat`: an answer can be up to 2048 tokens long when your limits
  and your private balance allow it (else 512). The chat prints a line when
  it sends a paid question again, and a "still waiting" line after 20
  seconds. When the AI provider answers with an error, the chat says so and
  tells you to type `/retry`, which never pays twice. The first Ctrl+C keeps
  the chat open. `/balance` shows your private balance, and a command that
  does not exist gets a plain answer.
- `shinjuku chat` and `shinjuku infer start` read your private balance when
  they start. When it is below the price of one answer, they say so and give
  the line that adds funds.
- `shinjuku infer start` and `shinjuku infer status` give the model line for
  your app, and say that the address stops when the computer restarts: then
  run `shinjuku infer start` again. The `inference_server` tool says the
  same. `--verbose` prints every line.
- Setup ends with short next steps (add money, chat, the private AI address,
  your agent app) and prints no API key.
- `shinjuku help` is short. `shinjuku help all` lists every command.
- Every wallet text says "private balance".
- `shinjuku unshield`: press Enter to send to your own address. Before you
  confirm a send of all, it names the amount. `--split` spreads the amount
  over several exits.
- A deposit starts as soon as the wallet sees its USDC (no random wait of up
  to 5 minutes).
- A limit refusal names the 24-hour limit or the per-payment limit.
- When a seller refuses the request itself (an HTTP 4xx with a reason), the
  answer says to fix the request and pay with a new request id.
- A quiet terminal prints no line about the RPC relay.
- After a seller refuses a payment at once, the refund time uses the block
  pace that our facilitator measures, and your balance shows the refund
  from that time.

## 2026-10-24: wallet release `1fe3c2f7`, npm `shinjuku-shield@0.3.98` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.97 and these:

- The terminal command is `shinjuku`. Install it with
  `npm install -g --no-audit --no-fund shinjuku-shield@0.3.98`, then run
  `shinjuku help`. Setup asks to install it for you, over Tor when you chose
  Tor, and it updates an older `shinjuku` command.
- A command that the wallet prints starts with `shinjuku` when that command
  is on your computer. Otherwise it is a one-time line,
  `npx -y --no-audit --no-fund shinjuku-shield@0.3.98 <command>`, that works
  with nothing installed.
- The lines for your agent app name `shinjuku-shield@0.3.98`. The app entry
  stays `shinjuku`, so the slash commands stay `/shinjuku:<name>`: type / and
  pick a command, then add its value, or press Enter and the agent asks.
- When a seller refuses a payment at once, the answer gives the time when
  the refund lands, not "about 7 minutes". Your balance shows the refund soon
  after.
- When Tor stops, the wallet's answer gives the command that starts Tor
  again, and the steps to reconnect name the app entry `shinjuku`.
- A limit refusal names the limit that refused, and each text that raises a
  limit names `shinjuku limits`, which asks for each limit.
- Setup prints no onion line. After `--add-to` added your agent app, setup
  prints no manual lines for that app.
- A `curl` rerun with the same `--request-id` asks the price that the wallet
  kept for it.
- The model list says that nothing was asked or paid.
- The Releases link names this repository, `shinjuku-shield`.

## 2026-10-24: wallet release `7438f0e3`, npm `shinjuku@0.3.97` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.96 and these:

- Slash commands: in Claude Code, type `/` to see the wallet's eight
  commands: `/shinjuku:setup`, `/shinjuku:balance`, `/shinjuku:add-funds`,
  `/shinjuku:pay`, `/shinjuku:send`, `/shinjuku:receipts`,
  `/shinjuku:find-sellers` and `/shinjuku:ask-ai`. Each one puts a plain
  request for your agent in the chat.
- The wallet's name in your agent app is now `shinjuku`. Setup writes that
  name and removes an older `shinjuku-shielded` or `shinjuku-shield` entry of
  this wallet, so your app never starts two wallets.
- Add funds fills the private balance up to 5 USDC. When your balance leaves
  less room than the amount you ask for, add funds tells you before you
  send, and the payment link and its QR code ask only for the amount that
  fits.
- In a terminal, the wallet asks instead of taking flags. The setup question
  "Send every request through Tor?" takes Enter as yes. `add-funds`,
  `unshield` and `limits` ask for their values. `curl` shows the seller's
  price first and pays only after you answer y. `unshield` sends only after
  you answer y.
- The wallet card says "Last payments to sellers". Your sends and deposits
  are in your receipts.
- The wallet's instructions to your agent name the private AI tools too.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-24: wallet release `4a3321b0`, npm `shinjuku@0.3.96` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.95 and these:

- The npm name you use is now `shinjuku`. Setup and the update texts write
  `shinjuku@0.3.96` in the lines for your agent app. The names
  `shinjuku-shield` and `shinjuku-shielded` run the same wallet, and lines
  that name them keep working.
- To put money in, every answer offers one way: add funds, which gives you a
  one-time address. With the Shinjuku relay (the default), setup no longer
  offers the wallet's own public address: deposits to one public address
  can be linked to each other.
- After you send USDC to an add-funds address, the wallet watches that
  address. It no longer says that your balance is empty or asks you to add
  funds again while the deposit is on its way.
- The privacy wait after a deposit now reads "up to 5 minutes".
- Before setup, each tool says in one line what it does after setup, so your
  agent can tell you what the wallet offers.
- A wallet that runs without the Shinjuku relay says what the chain shows
  before you deposit to its own address.
- In a terminal, the add-funds command that an empty balance shows now runs
  as shown.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-24: wallet release `6304f680`, npm `shinjuku-shield@0.3.95` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.94 and these:

- When setup ends in your agent app, the first line of the answer names your
  recovery file, so your agent tells you to copy it in the same turn. This is
  also true when setup stops after the wallet was made.
- One setup call waits until setup has ended, so your agent does not stop
  half way through the downloads.
- After you accept the setup box, every setup answer names your choices.
  Before, your agent could tell you the setup box never showed.
- After you accept a send in its confirmation box, every answer of that send
  says that you confirmed it. Before, your agent could tell you that no
  confirmation was shown.
- The texts use plain words for the step that gets your balance ready to
  send. The wallet does this step by itself; the terminal command for it is
  now `shinjuku prepare`, and the old command name still works.
- When Tor is not running, the terminal gives one sentence and then the
  command that starts Tor, alone on its line, for the port that setup
  recorded.
- Each command that a hint shows now runs as shown.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-24: wallet release `af5b54d5`, npm `shinjuku-shield@0.3.94` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.93 and these:

- When your agent app sets up the wallet, the setup call waits for your answer
  in the setup box and gives the result in the same answer. Your agent goes on
  by itself after you answer: you do not type "I approved it".
- After you answer the setup box, the wallet status gives the result of setup,
  not "waiting for your answer".
- If Tor Browser is open, the first line of the setup answer now says that Tor
  Browser does not give the connection the wallet needs, the same as the rest of
  the answer. Before, it said "Tor is not running".
- If you close a confirmation box (Esc), the wallet takes it as your answer
  and sends nothing. Before, a fast close could read "this app could not show
  you the address".
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-24: wallet release `6048ca61`, npm `shinjuku-shield@0.3.93` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.92 and these:

- Setup in your agent app asks "Use Tor?", ticked by default. Tor hides your
  IP address from the payment service and from sellers. With Tor, setup
  downloads the wallet's files over Tor, and the wallet then runs over Tor in
  the same session: you do not restart the app.
- If you choose Tor and Tor is not running on your computer, setup makes
  nothing and gives one command that downloads Tor and starts it. On Windows
  the command checks the Tor download against its published SHA-256 before it
  runs it. Tor Browser alone does not give the connection the wallet needs.
- Before you answer the setup question, the wallet sends nothing: no update
  check and no seller search. The seller search (`x402_discover`) works after
  setup.
- If the wallet runs over Tor and Tor stops (for example after your computer
  restarts), each answer says why and gives the start command and the steps
  to reconnect the wallet in your app.
- A second run of setup in a terminal prints a short text that says to
  reconnect the wallet in your agent app, not the whole first-setup text.
- A wallet set up without Tor gives the whole setup command to turn Tor on
  later, not a flag.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-24: wallet release `afa037c8`, npm `shinjuku-shield@0.3.92` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.91 and these:

- Some agent apps read only the first 4096 characters of a tool's description
  and of the server's instructions. The description of `wallet_unshield` (5218
  characters) and the instructions before setup (4599) were longer, so the agent
  never read their last rules. Both are shorter now, and every release checks
  that no text is over the limit.
- The send question shows the amount as "0.01 USDC", not "0.010000 USDC".
- The check of the receiving address before the send question waits at most
  8 seconds; a slow network no longer holds the question for minutes.
- `shinjuku add-funds` and setup show amounts as "0.05 USDC", not
  "0.050000 USDC", and no longer show an internal deposit-size warning.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-24: wallet release `1d784246`, npm `shinjuku-shield@0.3.91` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.90 (known issues 1 to 6, the deposit QR code) and these:

- Known issue 7 of 0.3.86 is fixed: a plain `shinjuku balance` right after a
  deposit or a send reads the chain once and shows the number. The
  `wallet_balance` tool checks a refund from an old read before it calls the
  refund "on its way".
- Add money in a terminal in any amount from 0.01 USDC:
  `shinjuku add-funds --route exchange --amount 0.05` (with the QR code). Until
  now the terminal took whole USDC only.
- Your own wallet address, for sending money back to yourself: setup asks for
  it in a terminal (Enter skips it; setup asks again when you run it again).
  Your agent then sends to it without asking each time, also in an agent app
  that cannot show a question. Setup takes the address only in a real
  terminal, never from a script or an agent's tool, so an agent cannot
  approve an address by itself.
- In an agent app that cannot show the send question, the answer says that
  nothing was sent and tells you to run setup in a terminal to add your own
  wallet address.
- Plainer answers: a finished deposit or send says that a backup of the
  wallet was saved (not its folder), and the balance says nothing about
  spending limits when you set none.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-24: wallet release `4cda1792`, npm `shinjuku-shield@0.3.90` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 to 0.3.89 (known issues 1, 2, 3, 4 and 6) and these:

- Add money from your phone: `shinjuku add-funds` in a terminal and the
  `wallet_add_funds` tool show a QR code of the one-time deposit address (a
  Solana Pay link). Scan it with a phone wallet such as Phantom or Solflare.
  The wallet makes the code on your machine; no other server sees the address.
- Known issue 5 of 0.3.86 is fixed: before a send that must first get your
  balance ready, the agent tells you how long it takes (about 2 minutes).
- Plainer texts for a first-time user: `shinjuku chat` starts with two short
  lines, and `/help` shows the details. `shinjuku infer` and `shinjuku unshield`
  show their id only when a run stops. The texts say "the AI provider". One
  plain line says when Tor is slow to reach the payment service. A refused
  command line after setup shows short examples.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-24: wallet release `9af59797`, npm `shinjuku-shield@0.3.89` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fixes of
0.3.87 and 0.3.88 (known issues 1, 2 and 4) and two more:

- Known issues 3 and 6 of 0.3.86 are fixed: in a terminal, `shinjuku chat`,
  `shinjuku balance`, `shinjuku infer` and `shinjuku unshield` show only
  the result lines. The wallet's own Tor, RPC and history lines show only
  with `--verbose`. When Tor is slow, one plain line says so, for example
  "Tor was slow, so the wallet switched to another Tor route. This can add
  a few seconds." Errors and warnings always show.
- In a terminal, `shinjuku unshield` says once that the send takes about a
  minute, so a quiet terminal does not look stuck.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-23: wallet release `17d8275d`, npm `shinjuku-shield@0.3.88` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version. It has the fix of
0.3.87 (known issue 1) and two more:

- Known issue 2 of 0.3.86 is fixed: the terminal send no longer prints the
  internal `SELLER_STORE` line.
- Known issue 4 of 0.3.86 is fixed: when a payment is over your spending
  limit, the answer names the place that set the limit. When your host's
  MCP entry holds `--max-payment` (or `--max-session`), it tells you to
  change it there and restart the host; setup does not change that limit.
  When the entry has no such flag, it names setup, as before.
- When a seller fails before it takes the money, the answer says the money
  comes back "within about 7 minutes" (in a live test it came back in
  under 2 minutes).
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-23: wallet release `c0b0b77b`, npm `shinjuku-shield@0.3.87` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.86` (wallet release `b650bf06`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

- Known issue 1 of 0.3.86 is fixed: when a seller fails before it takes the
  money, the answer starts with "Not paid yet", not "Paid". It says to ask
  again with the same request_id, and that the money otherwise comes back
  by itself in about 7 minutes. This release fixes nothing else.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-23: npm `shinjuku-shielded@0.3.86` is the stable version (wallet release `b650bf06`, pinned)

The stable version is now 0.3.86, on npm under the tag `latest` as
`shinjuku-shielded`, `shinjuku-shield` and the `shinjuku` command. It
replaces 0.3.80 (wallet release `98296ff0`). The wallet file is the file of
the 0.3.86 candidate below. To move from an older version, run
`npx -y --no-audit --no-fund shinjuku@0.3.86 setup` once and put
`shinjuku-shield@0.3.86` in your host's MCP entry. Your wallet, its address
and its balance stay the same. How to use each feature: the
[0.3.86 release notes](README.md#release-0386).

Every feature passed a live run on the published 0.3.86 package, on
production, with real USDC, on 2026-10-23:

- Add funds (`wallet_add_funds`, `shinjuku add-funds`): 1 USDC sent at
  21:54:31 UTC was private by 21:56:55 UTC, after the agent app had closed.
- Make public USDC private (`wallet_shield`): 0.01 USDC private in one 34 s
  agent turn.
- Send any token privately (`wallet_transfer_token`): 0.132573 JUP sold;
  0.04 USDC arrived in 2 parts (22:10:51 and 22:24:32 UTC).
- Pay any x402 endpoint (`x402_pay`, `shinjuku pay`, `shinjuku curl`): the
  first payment to sellers the wallet never paid took 4.85 s and 11.31 s
  direct, 9.94 s and 18.14 s over Tor.
- Price preview (`x402_preview`): the price and the fee in 2.9 s, nothing
  paid.
- Find paid APIs (`x402_discover`): 15 paid APIs in 0.75 s.
- Automatic refunds: two failed sellers refunded in full; one seller that
  kept the money is named in the receipt.
- Slow sellers, never paid twice: sellers that answer after 30 s and 60 s,
  one payment each, and the data arrived.
- Images and files: a 1,797-byte PNG saved for 0.002 USDC.
- Cancel (`wallet_cancel`, `shinjuku cancel`): an unknown request and a paid
  one both answered correctly; nothing changed.
- Send to an address (`wallet_unshield`, `shinjuku unshield`): 0.974 USDC in
  one 48 s agent turn; 1 USDC from the terminal in 49 s.
- Send in parts at random times: 2 parts landed at 22:03:52 and 22:06:04 UTC,
  after the app had closed.
- Automatic join: 3 parts joined and sent in one call; 2 parts joined in one
  terminal command (106 s).
- Spend a received payment: a direct exit and a change exit, one transaction
  each.
- Balance (`wallet_balance`, `shinjuku balance`): answered in every run.
- Receipts (`wallet_receipts`): 6 receipts with both refunds and their
  transactions; the totals are right.
- Spending limits (`--max-payment`, `--max-session`, `shinjuku limits`): a
  0.011 USDC payment refused under a 0.001 USDC limit, nothing paid.
- Version pin and update notice: no false update notice in 11 answers.
- Ask an AI model (`inference_chat`): an answer for 0.001136 USDC in 15.1 s.
- Terminal chat (`shinjuku chat`): two answers with the context kept,
  0.002539 USDC in all.
- One question (`shinjuku infer`): both forms answered, 0.001266 USDC.
- Private AI address for your apps (`shinjuku infer start`,
  `inference_server`): the official OpenAI client streamed an answer; no
  prompt words in any log.
- Tor (`setup --tor`, `--tor`, `--no-tor`): every run of this release ran
  over Tor.
- Self-custody (`shinjuku setup`, `backup-export`): setup took 89 s; 5 min
  over Tor with the full proof download.
- The shinjuku command (`npm i -g shinjuku@0.3.86`): setup, add-funds,
  balance and send-all passed in a real terminal.

Known issues (none of them loses money; each one gets its own fix release,
tested live before the next):

1. When a seller fails before it takes the money, the answer starts with
   "Paid". The money is not taken and comes back by itself.
2. The terminal send prints one internal line that starts with
   `SELLER_STORE`.
3. `shinjuku chat` can print raw Tor lines while Tor is slow.
4. When the spending limit comes from the host's MCP entry, the refusal names
   setup as the place to change it.
5. Before a send that must first join parts, the agent may not tell you it
   takes about 2 minutes.
6. In a terminal, balance, infer and unshield print internal Tor, RPC and
   history lines.
7. A plain `shinjuku balance` right after a deposit can show no number.
   `shinjuku balance --refresh` shows it.
## 2026-10-23: wallet release `b650bf06`, npm `shinjuku-shield@0.3.86` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.80` (wallet release `98296ff0`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

- Unshield: when the facilitator answers that its exit transaction has not
  landed yet, the wallet sends the same exit again by itself (it never sends
  twice). When the exit proof's time window ends first, the wallet makes a
  new proof once and sends it. Every refusal of the exit relay now says what
  it means and what to run.
- `shinjuku unshield --amount all --unshield-id <id>` finishes an unshield
  that started earlier, with the amount it started with. `shinjuku balance`
  names an unshield that has not finished and the command that finishes it.
- `inference_chat`: a refusal for a low `max_payment` says that the cap is
  only a limit, not the price, and what the call pays.
- A run through Tor or a proxy no longer prints Node's proxy warning many
  times.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-23: wallet release `654041bc`, npm `shinjuku-shield@0.3.85` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.80` (wallet release `98296ff0`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

- `shinjuku unshield --amount all --to <wallet address>` sends a balance
  held in several parts in one command: it says how long the join takes,
  joins the parts, then sends all of it. No `merge` command first.
- `shinjuku add-funds`: when the answer to a deposit is lost on the way,
  the wallet finds the deposit on the chain and finishes it. Each new try
  prints one line that says what it waits for and when it tries again.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-23: wallet release `b73f57e5`, npm `shinjuku-shield@0.3.84` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.80` (wallet release `98296ff0`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

- A payment stopped by the `max_payment` of that one call now says so, and
  names the amount that would work. It no longer tells you to run setup.
  The private AI chat names the smallest `max_payment` it accepts.
- Asking again for a send that already finished answers "already sent",
  with how long ago it finished. Nothing is sent twice.
- A balance check while the wallet still reads the chain shows the last
  full balance and how old it is. A history read over Tor waits for the
  onion route before its time limit starts.
- The wallet keeps the payment notes it already read, so the next start
  reads less from the chain.
- A balance held in several parts: your agent says how long the join takes
  BEFORE it starts a send of all of it.
- `shinjuku unshield --amount <usdc|all> --to <wallet address>` is the whole
  command after `shinjuku setup`. It prints plain lines and your new private
  balance (`--json` prints JSON). `shinjuku balance` prints one line.
- Every `shinjuku` command uses Tor when setup chose Tor. `--no-tor` turns
  it off for one command. The Node warning about the proxy is gone.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-23: wallet release `a59aa27b`, npm `shinjuku-shield@0.3.83` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.80` (wallet release `98296ff0`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

- A payment that the seller kept is no longer reported as a refund on its
  way, also when the seller refused a late retry, and the balance no longer
  counts such a refund.
- Receipts name each refund step in plain words and agree with the balance.
- A balance held in several parts: before a send of all of it, your agent
  can tell you how long the wallet needs to join the parts, and the answer
  says why the send took that long. The answer comes as soon as the send is
  final.
- A new send while a private send in parts is open no longer stops right
  after a deposit: the wallet reads its history again and goes on.
- `shinjuku add-funds` in a terminal shows one line per step and a short
  summary. `--verbose` shows every progress line, and `--json` prints the
  status as JSON (also for `shinjuku funds-status`).
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-23: wallet release `eaf7063e`, npm `shinjuku-shield@0.3.82` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.80` (wallet release `98296ff0`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

- A seller that writes its own URL in another encoding (for example `%2C`
  for a comma) can now be paid.
- `x402_discover` answers within about 10 s. A list that is still
  downloading is searched in its older copy or in the pages downloaded so
  far, and a later search goes on from those pages.
- After you send USDC to an add-funds address, ask for your balance once:
  the wallet then makes it private by itself.
- Receipts list a deposit made with `shinjuku add-funds`.
- The balance counts every refund on its way.
- A token transfer or a private send in parts goes on by itself when
  another wallet process holds the wallet for a moment.
- Clearer answers when a seller cannot receive a payment, when a seller
  refuses after it was paid, and for a refund on its way.
- `shinjuku infer "your question"` needs no flags after setup.
  `shinjuku chat` shows one line about Tor and no progress lines
  (`--verbose` shows them). `shinjuku add-funds` and
  `shinjuku funds-status` end with a short summary in a terminal.
- The local AI address serves the OpenAI Chat Completions API and
  `/v1/models`. Apps that use the OpenAI Responses API do not work with it
  yet.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-23: wallet release `63f08b62`, npm `shinjuku-shield@0.3.81` (candidate, npm tag `next`)

A candidate: npm publishes it under the tag `next`. The stable version stays
`0.3.80` (wallet release `98296ff0`, npm tag `latest`) until we name a new
one. To try the candidate, install its exact version.

- Shinjuku Shield is the main name. The npm package `shinjuku-shield` holds
  the same files as `shinjuku-shielded`, and the npm package `shinjuku`
  gives the short command `shinjuku` at the same version
  (`npm install -g shinjuku@0.3.81`).
- Private AI in the terminal: `shinjuku chat`. Each answer is paid from the
  shielded balance, through Tor, with a cap of 0.05 USDC an answer and
  1 USDC a chat by default. The wallet keeps no copy of the conversation.
- A local AI address for an agent app that speaks the OpenAI API:
  `shinjuku infer start` prints the `base_url` and an api key. The address
  keeps running after the terminal closes; `shinjuku infer status` shows it
  and `shinjuku infer stop` stops it. Answers can stream (`stream: true`).
- New MCP tool `inference_server`: your agent starts, checks or stops that
  address. Its caps are never above the caps of setup or of the MCP launch.
- A private AI call is paid only in a way that keeps no copy of its request.
- A pay right after a part of a private send goes through.
- A private send in parts also finishes when the host closes all its child
  processes as it ends (Windows).
- A deposit made in a host that ends the wallet after each answer goes on
  in the background.
- The shield receipt says when the shield is done.
- `help` prints the real version, and `shinjuku` alone opens with a short
  animation in a real terminal (any key skips it).
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-23: wallet release `98296ff0`, npm `shinjuku-shielded@0.3.80`

- A private send in parts now finishes in every agent host. In a host
  that ends the wallet after each answer (such as `claude -p`), a small
  background wallet process sends each part at its planned time, then
  ends. The agent does not need to ask again in a loop.
- `wallet_receipts` shows each part of a private send and the minutes
  until the next part goes, and lists token transfers.
- A payment the seller served shows the transfer to the seller, also when
  the seller sends no receipt header.
- A refund that has landed leaves the "on its way" balance at once.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-23: wallet release `2b67ac65`, npm `shinjuku-shielded@0.3.79`

- A seller that takes the payment and then refuses the data: the wallet
  resends the same proof once, then says the seller keeps it. It never
  shows a refund that will not come.
- A seller that answers an error: the answer says so, and says that the
  money comes back by itself if the transfer to the seller never lands.
- `wallet_receipts` lists a payment the seller has not served yet, with
  the seller and the state of its refund.
- A seller that is not x402 v2 gets a clear refusal; nothing is paid.
- The add-funds answer gives the new balance, and the balance answer names
  all the USDC you added.
- Write `version` to print the version.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-23: wallet release `b840ab22`, npm `shinjuku-shielded@0.3.78`

- `wallet_receipts` shows the private transaction of every payment, also
  when the app ended the wallet right after the payment.
- A token transfer reports its progress in fewer, slower answers, names the
  exact SOL it needs, and sends a total rounded down to 0.01 USDC. The rest
  stays in your private balance, so the parts do not match the sale.
- A balance split into parts joins by itself across sessions, and the
  balance answer says when a send of everything must join parts first.
- Limit refusals say how to raise the limit, and where.
- Each payment, shield or send answer gives your new balance, and "show my
  wallet" gives a short wallet card.
- `npx -y --no-audit --no-fund shinjuku-shielded version` prints the
  version (in that line npm answers `--version` itself), and MCP apps show
  the real version.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-23: wallet release `e2b3bd72`, npm `shinjuku-shielded@0.3.77`

- While new USDC waits out its random privacy wait, the wallet tells you
  when to ask about your balance again. That ask starts the deposit if it
  has not started yet. It no longer says "no step from you".
- When the wallet stops a payment before it pays (for example over your
  limit), Shinjuku's server gets no request for that payment.
- The first payment reads the pool history checks sooner, and the wallet
  keeps each pool's name on disk, so a new session skips one read.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-23: wallet release `6d58045e`, npm `shinjuku-shielded@0.3.76`

- A payment to a seller whose price names an old Solana blockhash no
  longer fails: when that blockhash is about to expire, the wallet signs
  with a fresh one.
- While the wallet reads a long pool history, it still answers your other
  requests (the read runs in small steps).
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-23: wallet release `57e0bc6a`, npm `shinjuku-shielded@0.3.75`

- When a paid request fails after the money left, the refund is visible:
  the answer names the refund, `wallet_receipts` says "refund pending"
  until the money is back in the balance, and the balance says how much of
  it is a refund on its way.
- `wallet_balance` right after a payment answers at once with the new
  number.
- Closing the MCP no longer waits for background work that did not start.
- With `--tor`, every command uses the Tor setup the wallet recorded.
- Setup's background read of the pool history now also runs from the npm
  package.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-22: wallet release `bf5ad0c1`, npm `shinjuku-shielded@0.3.74`

- An unshield (a send to a normal Solana address) answers as soon as the
  transfer is final on chain, with its transaction. The wallet then checks
  the pool history by itself; there is nothing to do. If an MCP ends before
  that check ends, the next MCP finishes it.
- With `--tor`, a new wallet first tries the two facilitator onion addresses
  that the most Tor directory relays carry. The other two stay as spares.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-22: wallet release `ff6f25bc`, npm `shinjuku-shielded@0.3.73`

- A wallet that checked the pool history before needs only the newest part
  of it: it reads one small page beside the full list and stops waiting for
  the full list when the small page and its saved records pass every check.
  Every wallet sends the same two requests and reads both to the end.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-22: wallet release `07990722`, npm `shinjuku-shielded@0.3.72`

- With `--tor`, a new MCP's first payment asks for the pool history at the
  same time as its pool read, not after it. When the pool moved since the
  wallet's last check, the payment waits less.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-22: wallet release `61674c4e`, npm `shinjuku-shielded@0.3.71`

- When money you added has landed but is not counted yet, the balance answer
  now tells you that nothing is needed from you, and tells the agent to check
  again in the same turn. Before, some agents stopped and waited for you.
- The wallet reuses its saved program check for a slightly older pool view when
  the program did not change, so a send-back does not repeat that check.
- With `--tor`, a pool read that gets no answer in 5 seconds goes once more on
  another Tor circuit; the first answer wins.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-22: wallet release `ae568c80`, npm `shinjuku-shielded@0.3.70`

- A new MCP's first payment waits less for its history check. The check now
  uses the pool read that the payment already makes, with the same checks, and
  sends no extra reads of its own. If that read lacks a needed field, the
  wallet reads as before.
- A history snapshot's age now counts from its pool read, so a snapshot that
  took long to load is not read again at once for the proof.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-22: wallet release `c6cbe0a6`, npm `shinjuku-shielded@0.3.69`

- Setup now checks the pool history and the program while it downloads the
  proof tools, so the first balance after a deposit does not have to do that
  check again. Setup never waits for it, and nothing it starts runs on after
  setup ends. With `--tor` it uses its own Tor circuit, never a direct one.
- When the history service has no record newer than the wallet's last one,
  the wallet asks once more after 2 seconds before it reads the whole history.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-22: wallet release `3d64f9b4`, npm `shinjuku-shielded@0.3.68`

- An unshield, a merge or a pocket fill no longer gets refused by its own
  check when the pool adds new records while its quote is still valid. The
  wallet now checks a quote against the same records the facilitator and the
  program accept. In one case a payment was refused 12 times this way until
  its quote ran out.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-22: wallet release `4d9b6de2`, npm `shinjuku-shielded@0.3.67`

- Over Tor, a check read of one of your own past transactions that has no
  good answer after 4 seconds is sent once more on another Tor circuit, and
  the first good answer is used. In one test on 0.3.65 two such reads
  stalled for 20 seconds each on one slow circuit.
- When two steps of one wallet process need the same full check of the
  program's history, the second step uses the result of the check that is
  already running and verifies it with its own reads, instead of a second
  full check. It waits for that check for 45 seconds at most.
- When neither main facilitator onion answers, the two spare onions join
  after 8 seconds, not 15 seconds.
- The wallet no longer uses one history onion that did not answer new
  clients. Three history onions remain.
- Each step of an unshield now writes its time to the local log.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-22: wallet release `402e7c36`, npm `shinjuku-shielded@0.3.66`

- The wallet downloads the pool's history page once at a time. When a
  payment needs that page while an earlier read of it is still on its way,
  the payment uses that read instead of a second download on the same
  connection. In one test on 0.3.65 a first payment after the pool moved
  took 85 seconds because two downloads of the page slowed each other.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-22: wallet release `f1563e53`, npm `shinjuku-shielded@0.3.65`

- When the history server is a moment behind the chain right after a
  payment, the wallet now keeps the history page that is already on its way
  instead of cutting it and asking for it again. In one test on 0.3.64 a
  second request right after the first payment waited 38 seconds for that.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-22: wallet release `f7b2fe09`, npm `shinjuku-shielded@0.3.64`

- Before a payment's proof, the wallet checks its saved check of our program
  on the chain from the pool read it already makes, not by one more round
  trip. Over Tor that round trip took 0.3 to 0.8 seconds, and in 13 of 16
  measured first payments the proof waited for it.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-22: wallet release `f3c65200`, npm `shinjuku-shielded@0.3.63`

- The setup line and every host entry are now
  `npx -y --no-audit --no-fund shinjuku-shielded ...`. Without the two flags,
  npx sends npm's audit request when it installs a new version, and on
  2026-10-22 that request hung for about 5 minutes. `setup --add-to` replaces
  an entry that an older setup wrote.
- Over Tor, a pool history request that gets no answer moves to the next
  history onion, and a history source that answers nothing for 60 seconds
  ends the load with a plain error, not a wait of several minutes.
- Over Tor, a long-running MCP can again move to a new circuit after a stall
  once the new circuit has answered.
- The add-funds answer says to ask once more about 1 minute after the random
  privacy wait, for hosts that close the MCP after each answer.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-22: wallet release `d9319f9c`, npm `shinjuku-shielded@0.3.62`

- Over Tor, a tool that needs the private pocket now waits for the pool's
  pocket list itself, up to 60 seconds. Before, it waited 15 seconds and then
  refused with "Nothing was paid or moved" when a slow Tor circuit made the
  list arrive later.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-22: wallet release `fd8f40cf`, npm `shinjuku-shielded@0.3.61`

- A new MCP process now builds the private balance's spent-note tree from its
  saved history while the first payment waits for the network. Before, it
  built the whole tree after that wait. If the saved tree does not match the
  chain, the wallet builds it again in full, as before.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-22: wallet release `ad143a47`, npm `shinjuku-shielded@0.3.60`

- Over Tor, the facilitator also answers on two spare onion addresses. When
  neither main onion address answers in 15 seconds, the wallet tries the
  spares too, and one line says so. Before, setup could stop after
  100 seconds when Tor could not look up the two main addresses.
- When `wallet_balance` finishes your deposit and the new balance is not
  counted yet, it says that the USDC landed and is being counted (ask again
  in about 30 seconds). Before, it said that the balance is not known yet
  and to ask again in a minute.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-22: wallet release `a18f4dcc`, npm `shinjuku-shielded@0.3.59`

- When `wallet_transfer_token` finishes, the answer says that no tool of
  this wallet moves the SOL on the wallet's own key out yet, and that no
  private route for that SOL exists yet. The SOL pays the fees of your next
  sells.
- When USDC arrives at an add-funds address, `wallet_balance` says that the
  wait before the deposit is a random privacy wait (0 to 5 minutes). The
  wait hides the link between your deposit and your private balance. The
  wait did not change.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-22: wallet release `780f6896`, npm `shinjuku-shielded@0.3.58`

- `setup --tor` on a Tor that has just started: setup tries the release
  document again for up to 110 seconds, shows a progress line every
  10 seconds, and says that Tor has no path to the onion service yet when
  nothing answers. Before, it stopped after about 50 seconds with "no answer".
- Over Tor, a request to the facilitator waits for the fastest onion address
  for at most 15 seconds. Then it tries each onion address in turn. It never
  goes to the clearnet address.
- `setup --tor --proxy http://127.0.0.1:<port>` keeps that port in
  `config.json` (`torTunnel`), and `mcp` uses it.
- When the wallet cannot read the receipt of a deposit that landed, it looks
  for the deposit in the pool history over the history connection (its onion
  under Tor). Each look stops after 120 seconds, and the next status call
  tries again. Before, one look could take many minutes (19 minutes in our
  test).
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-22: wallet release `a5a9b7dd`, npm `shinjuku-shielded@0.3.57`

- `wallet_transfer_token` closes the sold token's empty account on the
  wallet's own key before the private send starts, so its rent comes back
  as SOL. The done answer names the SOL that stays on the key to pay the
  fees of your next transfer.
- `wallet_balance` finishes an add-funds deposit that an earlier, closed
  process started but did not sign, and one whose wait has passed.
- `wallet_balance` lists the other tokens on the wallet's own key by mint
  (`ownKeyTokens`), so a token you sent for `wallet_transfer_token` shows
  before the transfer.
- The wallet builds a part of the payment proof from its saved history on a
  second thread at start. We did not measure the first payment yet.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-21: wallet release `e18d1d95`, npm `shinjuku-shielded@0.3.56`

- Less work inside the first payment after a start. The wallet folds its
  saved history while it waits for the live pool read (our test: the fold
  after the start went from 0.74-0.80 s to 0.01-0.39 s). Every check still
  runs against the live pool account.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-21: wallet release `70ff655b`, npm `shinjuku-shielded@0.3.55`

- `wallet_balance` and `x402_preview` show `network`: `tor`, `proxy` or
  `direct`, with one line that says who can see your IP address. Your agent
  can now tell you that your payments go through Tor.
- `setup --tor` records Tor for the MCP, the same as `--prefer-tor`. The
  proof-tools download prints its progress every 10 s, and a setup error
  prints the whole command that works.
- Added funds that landed on chain show as `landingAtomic` until the wallet
  counts them, and `wallet_balance` finishes a sent deposit within 20 s of
  the call. This helps hosts that end the MCP server after each answer.
- The add-funds wait says when to ask again, and that the funds become
  private within about 1 minute of that request.
- `wallet_transfer_token` answers name the address you gave, say that the
  steps continue at your next request if the chat ends, and say that the
  address already has a USDC account. A part whose time passed while the
  wallet did not run waits again from the next start; the answer says so.
- Terminal texts are ASCII only, so a Windows console shows them correctly.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-21: wallet release `285d2c1d`, npm `shinjuku-shielded@0.3.54`

- Money flags take USDC. Write `--max-payment 0.05` for 5 cents and
  `--max-session 2` for 2 USDC. `setup` and the other commands refuse a
  whole number from 1000 up (the old atomic form) and print its USDC form.
  `mcp` still reads an old launch line as atomic, and `wallet_balance` tells
  you how to write it in USDC. Tool arguments stay atomic (`amount_atomic`).
- `--max-session` is the most this wallet pays in any 24 hours, from every
  MCP process together. `--max-shield` and `--max-unshield` count 24 hours
  the same way.
- "Send all my USDC" in one call. When your balance sits in more than one
  part, `wallet_unshield` joins the parts and sends in the same call if your
  host shows progress (our test: 0.02 USDC in 2 parts, 137 s to "Sent",
  about 55 s of it a random privacy wait). Without progress, the answer
  says how many more asks it needs and when.
- A send the wallet keeps for later says when it tries again and why. It
  stops after 8 tries in about 90 minutes, and says so.
- Clear refusals. A send above your balance, from an empty balance, or while
  a deposit is still on its way says the numbers, the amount that works now,
  and when to ask again. `to` may be left out when exactly one
  `--unshield-to` address is set.
- `wallet_receipts`: a send that did not go says why (`not_sent` with
  `reason`); a sent row's `at` is the time it left, and `startedAt` the
  start.
- A wallet that received payments but never shielded can now unshield one
  received payment directly.
- Every money record survives a crash in the middle of a write.
- `x402_pay` no longer says "The page was free" for a page that refused the
  request (for example HTTP 403 from a seller that blocks Tor exits). It
  says the status and that nothing was paid.
- `--tor` runs race four onions of our history service and keep the first
  that answers. A Node.js without the proxy support that `--tor` needs is
  refused at the start, before anything is sent.
  Node.js 22.21 or later, or Node.js 24 or later.
- The tool list shows 12 tools. `wallet_receive_shielded` left the list
  (it comes back with private escrow deals); it still answers by name.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-20: wallet release `667ac38b`, npm `shinjuku-shielded@0.3.53`

- Simpler start. `npx -y shinjuku-shielded setup` prints the host line to
  paste and how to add funds. Ask your agent to add funds:
  `wallet_add_funds` gives a one-time address, and amounts from 0.01 USDC
  become private by themselves.
- Plain answers. Every tool answer starts with a `say` line in plain words,
  and amounts also show as USDC text beside the atomic fields. No field was
  renamed or removed.
- A slow seller no longer holds your agent. After 25 s, `x402_pay` answers
  `seller_working` with its `request_id`. Call `x402_pay` again with that
  `request_id` to get the answer; it never pays twice. `inference_chat` does
  the same.
- A seller that stops answering after the payment: from 45 s the wallet
  reads our payment state, and it stops when the seller is dead (73 s in our
  test, where the old wait took 122 s).
- Faster first payment from a fresh process: the wallet hashes the pool
  roots on worker threads, so it reads your call at once.
- `--tor` runs try both of our onion addresses and keep the first that
  answers.
- New tools: `wallet_receive_shielded` (a one-time private address of this
  wallet), `wallet_transfer_token` and `wallet_transfer_token_status` (sell a
  Solana token for USDC, make it private, and send it privately). The tool
  list shows 13 tools.
- `wallet_receipts` gives `{ok, count, total, facilitatorNote, receipts}`;
  each row has `kind`. The old row fields stay.
- No tool of the Solana Agent Kit plugin changed its name or its arguments.

## 2026-10-11: wallet release `08a4b56f`, npm `shinjuku-shielded@0.3.8`

- Update now. On 2026-10-11 the pool program was upgraded (faster pool
  anchors). 0.3.7 and earlier pin the old program and proof tools
  `ad860e62`, and cannot pay. Run `npx -y shinjuku-shielded@latest setup`
  once: it pins the new program and gets proof tools `47678912`. Your
  wallet, its address, and its balance stay the same.
- A new account pays sooner: the pool takes an anchor about every 30 s when
  it grew, not only every 5 minutes. In our test on 2026-10-11, 12 of 12 new
  accounts could pay within 45 s (median 18 s).
- When an earlier payment is not finished, `x402_pay` names its
  `request_id` (`p03_resource_payment_another_request_unresolved`). Call
  `x402_pay` again with that `request_id` to finish it; it never pays twice.
  `wallet_balance` lists it with its `requestId`.

## 2026-10-11: wallet release `488372b4`, npm `shinjuku-shielded@0.3.7`

- `x402_pay` also pays a stock `exact` seller that settles on our own
  facilitator (`https://shinjukustaition.com/api/x402`), through float pay.
  0.3.6 refused it with `p03_float_seller_uses_our_facilitator`.
- A refund (`p03_float_refund_pending`) comes back within about 7 minutes,
  not 2: it waits for the next pool anchor. `wallet_balance` counts it in
  `refundsInFlightAtomic` for 8 minutes.
- A seller that offers only scheme `confidential` is refused with
  `confidential_retired` by `x402_preview` and `x402_pay`, and nothing is
  paid. `--play-token-file` is accepted and ignored.
- An error answers its code by name: 91 float pay, refund, and seller codes
  answered `unknown_error` before. An error answer carries only the wallet's
  own text.
- The wallet spends the oldest account that pays, so fresh change is not
  tied to your next payment.
- The wallet reads the faster pool anchors (one about every 30 s) that a
  coming upgrade of the pool program adds. Until that upgrade, nothing
  changes.

## 2026-10-11: wallet release `e3348092`, npm `shinjuku-shielded@0.3.6`

- Float pay. `x402_pay` pays a seller that takes only standard `exact`
  (Coinbase CDP, PayAI, any Solana `exact` seller that takes USDC) through
  Shinjuku: the wallet pays us privately from the shielded balance, the
  seller's price plus a flat fee (0.001 USDC), and we pay the seller from our
  own shared float. `x402_preview` shows `feeAtomic` and `totalAtomic`.
  `max_payment_atomic` must cover the total.
- Automatic pockets are off: the wallet fills no pocket. `--ready-pockets`
  is accepted and ignored. With `--proof-tools`, `--exit-proof-tools`, and
  `--profile`, the server returns old pockets to the shielded balance by
  itself while it is idle; `--no-auto-pockets` stops that.
- If a seller does not take our payment, `x402_pay` answers
  `p03_float_refund_pending`: the refund comes back to the balance by itself
  within about 2 minutes.
- `wallet_balance` answers one balance (`balanceAtomic`) with a
  `breakdown`: `shieldedAtomic`, `refundsInFlightAtomic`, and
  `setAsideAtomic`.
- A balance split over several accounts: `x402_pay` names the new CLI
  command `shinjuku-wallet merge`, which joins them.
- A refusal by a wallet-file cap names the new CLI command
  `shinjuku-wallet limits`, which changes or removes the cap.
- Hidden amounts (scheme `confidential`, the V0b vault) are retired: the V0b
  program was closed on chain on 2026-10-11.

## 2026-10-10: wallet release `f2ea6840`, npm `shinjuku-shielded@0.3.5`

- The pool program was upgraded, and the shielded pool moved to
  `45mhosfA2MuygZWeqYRVcEZX2Q3gA8KR8FwP6AZkK1zR`. The old pool
  `AAG16mNWTtC1sBeu2tTVTwWjqWXCefLTCByVPj5X3kV8` is retired; earlier releases
  refuse payments. Run `npx -y shinjuku-shielded@latest setup` once: it keeps
  the old wallet file, makes a wallet for the new pool (a new address), and
  downloads proof tools `ad860e62`.
- No spending limit by default. `--max-payment`, `--max-session`, and
  `--max-total` are optional; a setup rerun lifts the old default caps.
- The first deposit into an empty pool works.
- A pocket fill for a split shielded balance says why it fails: each part is
  smaller than one pocket. Shield 1 more USDC so one part holds a full pocket.

## 2026-10-09: wallet release `14dd9efa`, npm `shinjuku-shielded@0.3.4`

- Proof tools `9975fdf8` pin the upgraded pool program. With 0.3.3, setup
  worked but every pocket fill failed (`p03_seller_chain_pin_mismatch`). Run
  `npx -y shinjuku-shielded@latest setup` once.

## 2026-10-09: wallet release `36d0219d`, npm `shinjuku-shielded@0.3.3`

- Required after the pool program upgrade of 2026-10-09: earlier releases
  refuse payments. Run `npx -y shinjuku-shielded@latest setup` once; it keeps
  your wallet and downloads proof tools `a9f18f88`.

## 2026-10-08: wallet release `d2a7291f`, npm `shinjuku-shielded@0.3.2`

- When the facilitator is short of network-fee funds, the agent hears
  `p03_facilitator_underfunded`: nothing was spent; try again later with a new
  request_id.
- A seller that closes a payment request now tells the agent to pay again with
  a NEW request_id.

## 2026-10-08: wallet release `a8516e49`, npm `shinjuku-shielded@0.3.1`

- A shield call made right after the MCP server starts now waits for the
  server's own background pocket check instead of failing `wallet_locked`.
- Tool texts name fewer third-party wallets.
- Otherwise the same as 0.3.0 (wallet release `94a357bc`, no longer served).

## 2026-10-08: wallet release `94a357bc`, npm `shinjuku-shielded@0.3.0`

Update from 0.2.0. The pool program was upgraded on 2026-10-08. The proof
tools that 0.2.0 pins (`24e819a8`) name the program from before the upgrade,
so setup from 0.2.0 now refuses production. 0.3.0 pins the new set
`262e1e98`.

- `x402_discover`: searches public x402 listings (Coinbase x402 Bazaar,
  PayAI, Dexter, and others) on your machine. The first call takes about
  15 s.
- Automatic pockets: for a standard `exact` seller, `x402_pay` fills a
  1 USDC pocket from the shielded balance when it needs one.
  `--ready-pockets 0-5` (default 1) sets how many stay ready.
  `--no-auto-pockets` turns this off.
- Image answers: `x402_pay` returns image bytes (also JSON `image_base64`)
  as an MCP image block and saves the file.
- `wallet_shield` needs no SOL. Our facilitator's relayer pays the network
  fee; you pay the shield cost.
- An Approve button with an empty form (Hermes) counts as accept.
- `x402_preview` and `x402_pay` price a seller that lists several networks
  from its Solana offer.
- The pool history comes through our facilitator's https history proxy by
  default. A new wallet is ready in about 60 s instead of about 220 s.
- A seller receipt that names another payer is checked on chain.
- A payment that landed, from a seller that gives no answer, closes as paid.
- Verified on production with a new wallet, the default setup, and no SOL at
  any time: a shield
  ([`5np1EYjN…fH2`](https://solscan.io/tx/5np1EYjNkr5w7Tt6ng2KQ9cp7RgNkhpwAKtzkm2nyRKMgi1FsmM3TMZMx8EkyiAV4sUtoQ3mTtTbuehas1qV3fH2)),
  then `x402_pay` to a public satellite-imagery seller: 0.013 USDC, HTTP 200
  in 8 s, a JPEG answer
  ([`iC6gnjFM…DHwC`](https://solscan.io/tx/iC6gnjFMBwHaqArgcRL6C5GdNbcWMom82cZqcQ2C2xup9aXJX91HXmWozQcVvAyTSTZsRptynfdbBPjjxG9DHwC)).

## 2026-10-08: wallet release `11fe6b40`, npm `shinjuku-shielded@0.2.0`

One command installs and runs it: `npx -y shinjuku-shielded mcp`.

- First run with no wallet: in a terminal it asks "Set up Shinjuku Shielded
  now? (y/n)". Started by an agent app, it serves a setup mode: the tools
  `shinjuku_setup` and `wallet_status`, and the app asks you "Create a
  Shinjuku Shielded wallet on this machine?" (MCP elicitation). Nothing is
  created until you accept. The money tools answer `wallet_not_set_up`.
- `setup` (also run by the first start): creates the wallet with a
  generated passphrase in a private file, shows the recovery file to back
  up, downloads the proof tools and checks every file against a set pinned
  inside the wallet (the server alone cannot change it), and writes
  `config.json`. `--add-to claude-code|claude-desktop|cursor` adds the server
  to your agent app. `--yes` asks nothing.
- `mcp` with no flags reads `config.json`. Flags on the command line still
  win.
- Linux, or Windows with WSL. macOS is not supported (the provers are Linux
  programs).
- In the official MCP Registry as `io.github.ShinjukuStaition/shinjuku-mcp`
  0.2.0. npm versions are published from this repository's workflow with
  npm provenance (from 0.1.1).
- Verified on production: an end-to-end run from the published package
  (setup in 25 s, `mcp` with no flags, a balance read).

## 2026-10-08: npm `shinjuku-shielded@0.1.1` (same wallet release `1a336885`)

- `server.json` for the official MCP Registry
  (`io.github.ShinjukuStaition/shinjuku-mcp`).
- `mcpName` in `npm/package.json`. The registry checks it on npm, so it
  needs a new npm version before the registry entry.
- `examples/`: Claude Code, Claude Desktop, Cursor, and Hermes Agent configs,
  a first-10-minutes walkthrough, and 10 plain requests.
- `SECURITY.md`.

## 2026-10-08: wallet release `1a336885`, npm `shinjuku-shielded@0.1.0`

The MCP runs by itself. You talk in plain words, and the server does the
upkeep.

- `wallet_shield` is on by default with `--proof-tools`. `--no-shield`
  turns it off. `--max-shield` is optional. `--allow-shield` is still
  accepted for older configs.
- `wallet_unshield` is on with `--exit-proof-tools` and `--profile`. An
  address in `--unshield-to` is sent at once. Any other address is sent only
  after you confirm it in your MCP client (MCP elicitation): "Send X USDC
  from your shielded balance to <address>?". A decline, or no answer in 5
  minutes, sends nothing (`mcp_unshield_declined`). A client that cannot ask
  is refused (`mcp_unshield_to_not_allowed`). `--max-unshield` is optional.
- The wallet's own key is refused as a send address. It made the deposits,
  so a send there would link them. The server does not start when
  `--unshield-to` names it.
- Automatic refresh: after a deposit lands, and before a payment or a send
  when the local balance is stale, the server reads the chain itself.
  `wallet_balance` answers with `refreshing: true` after about 20 s and
  finishes in the background.
- Automatic backup: after each shield and each send, the wallet writes an
  encrypted backup to `$SHIELDED_WALLET_HOME/auto-backups/<pool>/` and keeps
  the newest 5.
- A send is your own money. It does not count against the payment budget of
  the wallet file (`init --max-payment`, `--max-cumulative`). Payments to
  sellers still count.
- The server instructions and the tool descriptions map plain requests
  ("what is my balance", "shield 5 USDC", "pay this URL", "send 2 USDC to
  <address>") to one tool each.
- npm: `shinjuku-shielded@0.1.0` holds this release unchanged
  (`shinjukuRelease` `1a336885`). Commands: `shinjuku-shielded` and
  `shinjuku-wallet`.

## 2026-10-08: wallet release `b7d6f394`

- New tool `wallet_shield {amount_atomic, request_id}`: moves the public
  USDC on the wallet's own key into the shielded balance. Off unless you
  start the server with `--allow-shield --max-shield <atomic>`.
- New tool `wallet_unshield {amount_atomic, to, request_id}`: sends shielded
  USDC to a public Solana address. Off unless you start the server with
  `--unshield-to <address> --max-unshield <atomic>`.
- Both take minutes. The same `request_id` reads the status and never moves
  money twice, also after a restart.
- `wallet_balance` shows SHIELDED and UNSHIELDED separately: the private
  balance, and the plain USDC on the wallet's own key.

## 2026-10-07: the `mcp` command

- `shinjuku-wallet mcp`: a local MCP server on stdio. Your keys and
  passphrase stay in that process.
- Tools: `x402_preview` (the price and the cap check; pays nothing),
  `x402_pay` (alias `fetch_paid`; pays and returns the answer),
  `wallet_balance`, `wallet_receipts`, `wallet_cancel`.
- Caps: `--max-payment` and `--max-session` are required. Without them the
  server does not start (`mcp_cap_required`). A tool argument can only lower
  the per-payment cap. Optional: `--max-per-host-day` and `--allow-host`.
- The same `request_id` never pays twice.
- Pays `shielded-exact` from the shielded balance and standard `exact` from
  a ready pocket. Not `confidential`.
- `--tor` sends seller requests, memo reads, and RPC calls through Tor.
