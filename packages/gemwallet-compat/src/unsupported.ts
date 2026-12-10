/**
 * The GemWallet method Joey will not implement: `signMessage`.
 *
 * Joey has no raw message-signing method at all: a bare signature over a string
 * carries no domain, nonce or timestamp, so it can be replayed against another
 * site. See below.
 *
 * `setRegularKey`, `setHook` and `setAccount` used to be here too. They are now
 * implemented: the wallet shows each one with a critical warning naming what it
 * does — a new signing key, an account flag that changes who controls the
 * account — and signs only after the user ticks it.
 *
 * `signMessage` throws synchronously rather than returning a rejected promise or
 * a `{ type: 'reject' }` envelope, so a migrating dapp finds out at the first
 * call in development instead of shipping a silently dead code path.
 */
export const UNSUPPORTED_METHODS = ['signMessage'] as const

export type UnsupportedMethod = (typeof UNSUPPORTED_METHODS)[number]

const REASONS: Record<UnsupportedMethod, string> = {
  signMessage:
    'Joey does not sign arbitrary strings for a website: a bare signature carries no domain, nonce or timestamp, so it can be replayed against another site. Use signIn() from @joeywallet/wallet-sdk instead, which signs a CAIP-122 message bound to this origin.',
}

export class GemWalletUnsupportedError extends Error {
  /** EIP-1193 "unsupported method". */
  readonly code = 4200
  readonly method: UnsupportedMethod

  constructor(method: UnsupportedMethod) {
    super(`@joeywallet/gemwallet-compat does not implement ${method}(). ${REASONS[method]}`)
    this.name = 'GemWalletUnsupportedError'
    this.method = method
    Object.setPrototypeOf(this, GemWalletUnsupportedError.prototype)
  }
}

export function refuse(method: UnsupportedMethod): never {
  throw new GemWalletUnsupportedError(method)
}
