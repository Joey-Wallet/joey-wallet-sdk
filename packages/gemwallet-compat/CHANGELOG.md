# @joeywallet/gemwallet-compat

## 0.6.2

### Patch Changes

- 0ce6d98: Build and test tooling moves past CVE-2026-140097: vitest 3.2.7 on vite 6.4.6. No change to the published API or runtime code.
- Updated dependencies [0ce6d98]
  - @joeywallet/wallet-sdk@0.6.2

## 0.6.1

### Patch Changes

- Updated dependencies [cb147ab]
  - @joeywallet/wallet-sdk@0.6.1

## 0.6.0

### Minor Changes

- 1d10b9e: Account-control transactions are no longer refused for a website. `SetRegularKey`, `SignerListSet`, `DelegateSet`, `AccountDelete` and an `AccountSet` that changes a control flag are shown under a critical warning the user must tick before signing. `@joeywallet/gemwallet-compat` now implements `setRegularKey()` and `setAccount()` instead of throwing; `setHook()` now returns an error response (Joey refuses `SetHook` as an unknown XRP Ledger type) instead of throwing, and `UNSUPPORTED_METHODS` is `['signMessage']`. The SDK's documentation of what the wallet still refuses is updated.

### Patch Changes

- Updated dependencies [1d10b9e]
  - @joeywallet/wallet-sdk@0.6.0

## 0.5.0

### Patch Changes

- Updated dependencies [8f8d8cb]
  - @joeywallet/wallet-sdk@0.5.0

## 0.4.0

### Patch Changes

- Updated dependencies [64bfd27]
  - @joeywallet/wallet-sdk@0.4.0

## 0.3.0

### Patch Changes

- Updated dependencies [2ae6cab]
  - @joeywallet/wallet-sdk@0.3.0

## 0.2.0

### Minor Changes

- 831d8fd: First published release.

  The SDK and the GemWallet compatibility layer, extracted from the Joey Wallet
  extension. Pre-1.0 deliberately: the wire protocol is still moving, and 0.x is
  where a breaking change costs a minor bump rather than a migration note.

### Patch Changes

- Updated dependencies [831d8fd]
  - @joeywallet/wallet-sdk@0.2.0
