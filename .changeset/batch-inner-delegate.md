---
'@joeywallet/wallet-sdk': patch
---

`BatchInnerTransaction` gains an optional `Delegate` field, and the documentation of co-signed batches now says what Joey accepts: an inner transaction carrying an XLS-75 `Delegate` is authorised by its delegate, so it needs that account's `BatchSigner` — or none when the delegate is the signing account itself.
