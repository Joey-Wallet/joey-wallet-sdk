# Contributing

Thanks for looking. This repository holds the client SDK for
[Joey Wallet](https://joeywallet.xyz); the wallet extension itself is separate
and closed-source.

## Setup

Node 22+ and pnpm 9.

```bash
pnpm install
pnpm verify   # ts:check, lint, tests — what CI runs
```

## What to know before changing the protocol

The types in `packages/sdk/src/types.ts` are not a description of the wallet's
behaviour — they **are** the protocol. The extension imports them and is
verified against them by a wire contract test that lives in the wallet
repository and drives the real extension background against the built SDK.

So a change to a method name, a parameter shape or an error code is a change to
a contract with a consumer that cannot see your PR. Two consequences:

- Describe the wire effect in your changeset, not just the type change.
- Expect protocol changes to take longer to land than the diff suggests.

## Semver

The public API is every TypeScript symbol reachable from an `exports` entry
point, **plus** the JSON-RPC method names, parameter shapes and error codes sent
over the wire.

All of these are **major**, and the last one is the one that gets missed:

- Removing or narrowing anything exported from an `exports` entry point
- Renaming a JSON-RPC method, or changing a parameter shape the SDK sends
- Changing an error code, or the conditions under which one is thrown
- **Making the wallet refuse a call it previously accepted** — even with no
  change to the type surface. A dapp relying on the old behaviour breaks at
  runtime with a green typecheck.

If in doubt, write it down in the changeset and let it be a major.

## Changesets

Every PR that changes published behaviour needs one:

```bash
pnpm changeset
```

The body becomes the changelog entry — write it for a dapp author reading
release notes.

## Tests

`pnpm test` builds first, deliberately: `gemwallet-compat`'s tests import the
SDK through its `exports` map, which points at `dist/`, so a bare `vitest run`
grades whatever was last built.

Most of the suite runs under `node`. Files needing a DOM opt in with a
`// @vitest-environment jsdom` pragma. That is not incidental — `detect.ts`
reports listener exceptions to the global, and only a real DOM realm routes them
somewhere userland can contain them.

## What will not be merged

- `signMessage`, or anything else that signs an arbitrary string. A bare
  signature carries no domain, nonce or timestamp, so it is replayable against
  another site. `signIn()` signs a CAIP-122 message bound to the origin.
- A helper that makes an account-control transaction (`SetRegularKey`,
  `SignerListSet`, `DelegateSet`, `AccountDelete`, a control-changing
  `AccountSet`) look routine: one that hides the transaction type, pre-fills
  the key or delegate, or bundles it unannounced with something else. The
  wallet signs these only behind a critical warning the user must tick, and a
  wrapper here must not blur what that warning describes. A thin builder that
  maps fields one to one, as `setRegularKey()` and `setAccount()` in
  `gemwallet-compat` do, is fine.
- Anything that lets an XLS-56 `Batch` reach a signature without every inner
  transaction having been rendered and policed. `Batch` is supported (the
  `batch` capability) on exactly that condition: the wallet renders each inner
  transaction on its own card and holds it to the same rules as a top-level
  transaction, recursively — so `SetRegularKey` and the rest get the same
  critical warning inside a batch as outside one, whoever's inner transaction
  it is. A
  co-signed batch is signed as given (`autofill: false`) after its
  `BatchSigners` are verified, and its result reports the inner transactions'
  outcome, never the outer result alone. Do not add a helper that builds,
  fills or re-signs a batch's fields on the dapp's behalf in this package, and
  keep `signTransactionBulk` — N independent transactions, no atomicity —
  distinct from `Batch` in the code, the types, and the docs.
- A runtime dependency, unless there is no alternative. This package sits on the
  path between a dapp and a user's keys.
