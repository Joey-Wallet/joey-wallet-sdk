# Security Policy

## Reporting a vulnerability

Please report security issues privately, not as a public GitHub issue.

Use GitHub's [private vulnerability
reporting](https://github.com/Joey-Wallet/joey-wallet-sdk/security/advisories/new)
on this repository.

Include what the issue is, the versions affected, and a reproduction if you
have one. You will get an acknowledgement within 72 hours.

## Scope

This repository holds the client SDK. It runs in the dapp's page and in the
extension's injected provider. It never has access to a private key, a seed, a
mnemonic or the wallet password — those live in the extension and never cross
this boundary.

Issues that are in scope here:

- A way to make the SDK send a request the dapp did not author.
- A way to make a call resolve with data belonging to an account the user did
  not share with that origin.
- A way to make the SDK misreport what the user approved — a resolved promise
  for a rejected approval, a transaction shape that differs from what the
  approval screen displayed, a hash that does not correspond to what was
  submitted.
- Prototype pollution, injection, or supply-chain exposure in the published
  tarballs.

Issues in the **wallet extension itself** — key storage, the approval screens,
transaction risk analysis — are not in this repository. Report those to the
same address; they will be routed.

## Account-control transactions

A dapp may ask the wallet to sign `SetRegularKey`, `SignerListSet`,
`DelegateSet`, `AccountDelete`, or an `AccountSet` that changes a control flag.
The extension shows each one under a critical warning the user must tick, and
checks that tick again in its background before it signs. A way to get one of
these signed **without** the user ticking its warning is a vulnerability: report
it.

## What is deliberately refused

The wallet refuses, whatever the user does: pseudo-transactions
(`EnableAmendment`, `SetFee`, `UNLModify`), `SetHook` (not an XRP Ledger type),
a `DelegateSet` with no `Authorize`, a future-numbered signature with no expiry,
an empty-string account field, and the field rules (fee ceiling, `NetworkID`,
X-addresses). `signMessage` does not exist at all: see
`packages/gemwallet-compat/src/unsupported.ts`. These are by design and are not
bug reports.
