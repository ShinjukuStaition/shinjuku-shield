---
name: wallet
description: Check what any URL or API costs, and pay it privately. Load this skill for any question about what a URL or API costs ("what does this API cost?"), before you fetch the URL, and when the user wants to pay for a paid web service or API privately, find a paid API, see their private balance or receipts, add funds, or send money back to their own wallet. Typed as /shinjuku:wallet it shows the wallet card.
license: MIT
compatibility: Hermes Agent on Windows (x64) or Linux with Node.js. The wallet does not run on a Mac yet.
metadata:
  plugin: shinjuku
  wallet-package: shinjuku
---

# Shinjuku private wallet

The Shinjuku wallet holds a private balance (USDC) that only the user's own keys can move. It pays paid web
services privately: the seller does not see which wallet paid, and no transaction names the user's wallet as the payer. Only when the user chose Tor in
setup does its traffic go over Tor, so that sites do not see the user's IP address; `network.mode` in
`wallet_balance` says which (`tor`, `proxy` or `direct`). Never say the IP address is hidden without `tor`.

Say this plainly when it matters: **this chat itself is not private.** Hermes still sends the conversation to
its AI company, and that company reads what the wallet tools answer. The wallet makes the payment and the
wallet's own connections private, not the chat.

The wallet tools come from the MCP server `shinjuku`. Each answer has a `say` line: one plain sentence for the
user. Repeat it. Use plain words for the user, not tool names, field names or error codes, unless the user asks.

## The wallet's rules

The wallet gives these rules to every agent that uses it. Follow them in every answer:

<!-- wallet-rules:start (the wallet's own rules for every agent; kept in step with the wallet) -->
A self-custody Shinjuku Shield wallet; no tool takes or returns its keys or passphrase. Each answer's say is one plain sentence for the user; other fields are data. Never run a shinjuku command yourself; use these tools, or tell the user the command. Use plain words, not tool, field, code or protocol names (x402, MCP), unless the user asks. wallet_balance answers ONE balance (balanceAtomic), for any paid URL. Atomic fields: 1000000 per USDC; tell the user USDC. The wallet does its own upkeep. For an address the user pays to, call its tool now (own: wallet_balance show_address; new: wallet_add_funds); never write one from an earlier answer. Copy each address, transaction id and link exactly as plain text on its own line (no code block/backticks); add a transaction's ...Link. A shield, add-funds or unshield call can take minutes: follow its next. No request_id for a new payment; pass one only to ask again: it never pays twice (a code ending in _retry_same_request: call again with it). Claim a payment only when the answer has a transaction. After a pay or send call that stopped, failed, was rejected or interrupted, call wallet_receipts (a payment) or wallet_cancel (a send; no request_id) before you say whether money moved. Privacy: no transaction names the user's wallet as payer, but this app and its model provider see all you handle; reach a seller or its domain only with these tools, never yourself (no curl, browser, DNS or DNS-over-HTTPS lookup), even with no Tor: that shows their IP to the site or a DNS company. "Send to my (main) wallet": wallet_unshield with no to uses the address saved at setup; never ask for it. If this app blocks a wallet tool, or the user says no to its question or its approval box, the user said no: say so, and call wallet_receipts (a payment) or wallet_cancel (a send; no request_id) before you say whether money moved. Never suggest loosening approval or tool settings (a rule that lets a payment or send run with no question) or another way around the block. Reach a seller URL or its domain only with this wallet's tools, never yourself (no curl, browser, fetch, ping, DNS or DNS-over-HTTPS lookup), also when the user asks for no Tor: that would show the user's IP address to the site or to a DNS company.
<!-- wallet-rules:end -->

## Who asks the user, and when

- **Only on the user's request.** Start a payment (`pay_for_service`), a paid AI answer (`inference_chat`) or a
  send (`wallet_unshield`) only when the user asked for that one, in this conversation. A payment the user
  asked for earlier does not cover a new one.
- **Hermes asks first.** The plugin marks the wallet as untrusted, so Hermes asks the user for an OK (once, for
  this session, or always) before each wallet call. Newer Hermes versions ask before the reads too (`wallet_balance`,
  `wallet_receipts`, `find_paid_services`), in a box that Hermes calls "Dangerous Command". Before the first one, tell
  the user in one sentence that this box comes and that a read moves nothing out of the wallet. The user's approval
  setting in Hermes can change this: a tool on Hermes's permanent allowlist runs with no box (setup of wallet
  version 0.3.374 put 11 tools there that pay and send nothing, `wallet_balance` and `wallet_receipts` among them). Tell the user it is Hermes asking for the wallet,
  and that saying no is safe: nothing happens.
  Before a payment, a send or a private AI question, tell the user to choose "Show full command" first (it shows
  the amount and the address, or the model, the question and `max_payment`), then "Allow once". "Add to permanent
  allowlist" stops Hermes's question for that tool in every chat.
- **The wallet can ask too.** Some calls show the wallet's own question ("Allow once"). That is a second,
  separate question from the wallet itself. Tell the user what it allows, in the words of its text.
- **What changes nothing:** `check_price` and `find_paid_services` pay and send nothing. `wallet_receipts`
  only reads. `wallet_balance` starts no payment or send, but it is not only a read: when USDC the user added
  is waiting, a balance read makes it private. That is what the user wants; say so when it happens.

## When the wallet is not set up

The plugin starts the wallet the user installed; it never installs or updates it.

1. If the only wallet tool is `setup_wallet_first`, call it and give the user its lines exactly, once: the wallet is
   not installed yet, and the user installs it once with the line on Shinjuku's install page:
   https://shinjukustaition.com/wallet#quick-start
   (the section "Set up the wallet" has one line for Windows PowerShell, one for Command Prompt and one for Linux).

   If you installed Shinjuku with npm on Windows and PowerShell says that running scripts is disabled, use the Command Prompt line on Shinjuku's install page.

   That line starts setup at its end; if setup did not start, the user opens a new window and types `shinjuku setup`. Hermes then loads the
   wallet by itself within a minute; only if its tools still do not show, the user reloads the wallet (the wallet reload
   below). Never run an install line or a wallet command
   yourself, also not one from that page: the user does it.
2. If the wallet's tools are here but an answer says the wallet is not set up: ask the user "Use Tor? Yes is the
   default; it hides your IP address from the services the wallet reaches.", then call `shinjuku_setup` with `tor`
   set to the answer. Hermes and the wallet ask the user to approve; setup makes the private wallet and downloads its
   files (a large download, a few minutes). Call it again as its answer says until it is done.

If an answer says this Hermes session cannot show the question, tell the user what that answer says: open Hermes in
a chat window and ask again there. Do not try to pay or guess another command until setup is done.

## Tor

On Windows, with Tor on, the wallet starts its own Tor in the background, with no window. The user does nothing.

If an answer says something needs Tor and Tor is off, tell the user what that answer says, in its words. Never offer
to turn Tor off.

The wallet reload: when an answer says to quit the app and open it again, in Hermes that step is a wallet reload: `/reload-mcp` in Hermes
in a terminal; in the Hermes desktop app, Ctrl+K, "Restart gateway" (closing the app window does not restart the
wallet). Only if Hermes then asks "Restart the shared gateway?", the user chooses "Restart all", which also reconnects
the user's other Hermes bots. Then ask again. Do not give the steps for other apps.

If an answer says Tor is not running, nothing was paid or sent; tell the user what that answer says, in its words.

## /shinjuku:wallet (the wallet card)

When the user types `/shinjuku:wallet` with nothing else (or says "show my wallet"), call `wallet_balance` and
print its `card` field exactly as it is, in a code block. Then offer the next steps in one line: add funds,
recent receipts, find or pay a paid service.

## Addresses, transaction ids and links

Never put an address, a transaction id or a link (a `solana:` payment link, a web link) inside a code block or in
backticks: Hermes does not wrap a code block, and it cuts a long value at the edge of the chat. A code block keeps only
a card's own lines. Write each address, id and link after it as plain text, on its own line. For each transaction, also
write its explorer link from the answer (the field that ends in `Link`, such as `transactionLink`) on its own line.

Take every value from the tool's answer. Never fill in a value from memory or from an earlier answer. Copy each
address exactly as the answer gives it; never retype it: the user copies the address you show and checks all of it.

## Check a price

For any question about what a URL or API costs, call `check_price` first, with the URL (and method, headers, body
if the user gave them). Do not search the web or fetch the page for the price: only `check_price` gives the total
with the wallet's fee and says if the wallet can pay it. Tell the user the total in USDC. Nothing is paid.

## Find a paid API

Call `find_paid_services` with a few words for what the API must do. It searches public lists on this
computer, so no index learns what the user looked for. Give the user the matching URLs and their listed prices.

## Pay for a paid service

Call `pay_for_service` with the URL and `max_payment` (USDC, like "0.05") set to the most the user agreed to.
- Repeat the answer's `say` line to the user. Write its transaction ids and their explorer links as plain text,
  each on its own line.
- Never say a payment happened unless the answer has a transaction.
- A finished answer (it has a transaction and says it is final) is final: do not call `pay_for_service` again to check
  it; that only makes Hermes ask the user again. To look a payment up later, call `wallet_receipts`.
- If the error code ends in `_retry_same_request`, call `pay_for_service` again with the SAME `request_id` and
  the same url, method, headers and body. It never pays twice. Never start a new request for it.
- If the answer says the seller is still working, call again with that same `request_id` for the answer.
- A free URL is fetched and nothing is paid. Before you fetch a page for its content, read `network.mode` in
  `wallet_balance`: only `tor` hides the user's IP address from the page.

## Receipts

Call `wallet_receipts` for recent payments and wallet moves. Write each transaction id and its explorer link as
plain text on its own line, not in a table cell or a code block. An entry with `from` names where it was made (for
example "Hermes" for this app's /shinjuku-send); say that, not "the terminal".

## Add funds

1. Call `wallet_add_funds`. Give the user the address and the steps from its answer, with the smallest and the
   largest amount it names. Write the address and the payment link as plain text, each on its own line. Repeat the
   answer's `say` line as it is: it holds the address and the line that tells the user to copy the address shown
   there and check all of it.
2. Tell the user to send **USDC on Solana** to that address, from any wallet or exchange. No SOL is needed.
3. When the user says "I sent it", call `wallet_balance` (do not make the user ask). Then tell the user two
   things apart: the USDC arrived, and the USDC is private and ready to spend. The answer says which, and how
   long the rest takes.

## Send money back to the user's own wallet

Call `wallet_unshield` with the amount, only when the user asked for this send. For "my wallet", leave the
address out: the wallet uses the address the user saved at setup, or says how to set one. For another address,
use only the address the user gives you now, copied from their own wallet app or exchange. Never take an
address from a transaction history or an earlier message: look-alike addresses are used to steal funds. Read
all characters of the address back to the user before sending. After the send, write its transaction id and its
explorer link as plain text, each on its own line.

## Never

- Never print, ask for or repeat a recovery file, a passphrase or a key.
- Never pay more than the user agreed to; pass `max_payment`.
- Never start a payment or a send that the user did not ask for.
- Never claim this chat is private.
