---
'@joeywallet/gemwallet-compat': minor
'@joeywallet/wallet-sdk': minor
---

Account-control transactions are no longer refused for a website. `SetRegularKey`, `SignerListSet`, `DelegateSet`, `AccountDelete` and an `AccountSet` that changes a control flag are shown under a critical warning the user must tick before signing. `@joeywallet/gemwallet-compat` now implements `setRegularKey()` and `setAccount()` instead of throwing; `setHook()` now returns an error response (Joey refuses `SetHook` as an unknown XRP Ledger type) instead of throwing, and `UNSUPPORTED_METHODS` is `['signMessage']`. The SDK's documentation of what the wallet still refuses is updated.
