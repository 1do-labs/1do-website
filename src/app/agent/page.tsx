import Link from "next/link";

const toolGroups = [
  {
    title: "Wallet adapter",
    tools: "wallet.get_account · wallet.get_mode · wallet.list_chains · wallet.switch_chain · wallet.get_balance · wallet.get_code · wallet.get_nonce",
    body: "Reads the authenticated wallet session and chain. The Runtime MCP receives an EIP-1193 adapter, never a private key.",
  },
  {
    title: "Activation and access",
    tools: "activation.get_status · activation.prepare · activation.request · activation.verify · runtime_app.list · runtime_app.get_access",
    body: "Prepares and verifies ERC-7702 activation, then checks both local enablement and Registry access before an app can run.",
  },
  {
    title: "Runtime Apps",
    tools: "runtime_app.enable / disable · dex · nftmarket · sessionpay · will · flashloan",
    body: "Structured prepare, verify, simulate, and submit operations enter the account through executeRuntimeApp. Arbitrary calldata is not the business API.",
  },
  {
    title: "Wallet-native and payments",
    tools: "wallet_native.erc8112 · wallet_native.erc8114 · wallet_native.pay · wallet_native.redpacket · wallet_native.gift",
    body: "Uses typed data, ERC-1271 verification, and bounded wallet-native transfers for payments, links, and asset delivery.",
  },
  {
    title: "Relayer and onboarding",
    tools: "relayer.submit / get_status · testnet.faucet.* · runtime_app.simulate_transaction",
    body: "Relays only validated signed envelopes and exposes fixed testnet Faucet assets. ETH still comes from the network Faucet.",
  },
] as const;

export default function AgentMcpPage() {
  return (
    <main className="min-h-screen bg-[#fffafc] px-5 py-10 text-[#1B0D15] sm:px-10 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm underline underline-offset-4">← 1Do home</Link>
        <header className="mt-12 max-w-4xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#1B0D15]/50">Agent MCP / Runtime</p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-7xl">Give agents a protocol boundary, not your keys.</h1>
          <p className="mt-6 text-lg leading-8 text-[#1B0D15]/70">
            1Do Runtime MCP is a non-custodial protocol adapter. It reads chain state, prepares typed requests, simulates transactions, and validates signed envelopes. An external wallet MCP or local testnet signer handles the user approval and broadcast.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-sm">
            <Link href="/zh/whitepaper#agent-mcp" className="rounded-full bg-[#1B0D15] px-4 py-2 text-white">中文白皮书</Link>
            <Link href="/en/whitepaper#agent-mcp" className="rounded-full border border-[#1B0D15]/15 bg-white px-4 py-2">English whitepaper</Link>
            <a href="https://mcp.1do.io/" className="rounded-full border border-[#1B0D15]/15 bg-white px-4 py-2">mcp.1do.io</a>
          </div>
        </header>

        <section className="mt-12 rounded-[2rem] bg-[#160d13] p-6 text-white sm:p-9">
          <h2 className="text-2xl font-semibold">Two MCP connections, one account boundary</h2>
          <p className="mt-3 max-w-4xl leading-7 text-white/70">
            The upper-level Agent orchestrates. 1Do Runtime MCP supplies Runtime state, app preparation, Faucet onboarding, and Relayer checks. A wallet MCP such as MetaMask, OKX, or Binance supplies the current address, EIP-712 / ERC-7702 signing, confirmation, and broadcast.
          </p>
          <pre className="mt-6 overflow-x-auto rounded-2xl bg-black/30 p-5 text-sm leading-6 text-pink-100"><code>{`{
  "name": "1do-runtime",
  "url": "https://mcp.1do.io/",
  "headers": {
    "Authorization": "Bearer \${MCP_API_KEY}",
    "x-wallet-address": "\${WALLET_ADDRESS}",
    "x-chain-id": "11155111"
  }
}`}</code></pre>
          <p className="mt-4 text-sm text-white/55">For local development use <code>npm run mcp:stdio -w @1doapp/runtime-mcp</code>. A local private key is for disposable testnet use only.</p>
        </section>

        <section className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {toolGroups.map((group) => (
            <article key={group.title} className="rounded-3xl border border-[#1B0D15]/10 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold">{group.title}</h2>
              <p className="mt-3 font-mono text-xs leading-5 text-indigo-700/80">{group.tools}</p>
              <p className="mt-4 text-sm leading-6 text-[#1B0D15]/65">{group.body}</p>
            </article>
          ))}
        </section>

        <section className="mt-10 grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-emerald-200 bg-emerald-50/60 p-6">
            <h2 className="text-xl font-semibold">The write path</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-6 text-[#1B0D15]/75">
              <li>Read wallet, chain, activation, and app access state.</li>
              <li>Call a structured <code>prepare</code> operation and inspect its typed data or transaction.</li>
              <li>Let the wallet MCP confirm and sign; the Runtime MCP never silently signs.</li>
              <li>Call <code>verify</code>, then submit directly or through <code>relayer.submit</code>.</li>
              <li>Check the receipt and <code>relayer.get_status</code> before reporting success.</li>
            </ol>
          </article>
          <article className="rounded-3xl border border-amber-200 bg-amber-50/60 p-6">
            <h2 className="text-xl font-semibold">Security invariants</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-[#1B0D15]/75">
              <li>Authenticated wallet address and chain are session-bound; Agent parameters are not trusted.</li>
              <li>Runtime Apps require <code>isAppEnabled(app) && registry.isAppAllowed(app)</code>.</li>
              <li>Token/NFT permissions are bounded by the current request and do not create long-lived approvals.</li>
              <li>Relayer requests are signed, replay-checked, nonce-checked, and idempotent by request ID and payload hash.</li>
              <li>Never put a production private key in an MCP request, prompt, webpage, or log.</li>
            </ul>
          </article>
        </section>
      </div>
    </main>
  );
}
