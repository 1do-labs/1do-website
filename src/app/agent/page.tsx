import Link from "next/link";

const steps = [
  ["01", "Connect", "Use your wallet MCP or a local testnet signer."],
  ["02", "Prepare", "Read state and create a structured Runtime request."],
  ["03", "Approve", "Your wallet reviews and signs the action."],
  ["04", "Verify", "Submit only after signature and nonce checks pass."],
] as const;

export default function AgentMcpPage() {
  return (
    <main className="min-h-screen bg-[#f7f7f4] text-[#171717]">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 sm:px-10">
        <Link href="/" className="font-semibold tracking-tight">1Do</Link>
        <Link href="/zh/whitepaper" className="text-sm text-black/55 hover:text-black">Whitepaper</Link>
      </nav>
      <div className="mx-auto max-w-6xl px-6 pb-20 pt-16 sm:px-10 sm:pt-24">
        <header className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-black/45">Runtime MCP</p>
          <h1 className="mt-5 text-5xl font-semibold leading-[0.98] tracking-[-0.05em] sm:text-7xl">Agents can act.<br />Your wallet stays in control.</h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-black/60">1Do Runtime MCP lets an Agent read, prepare, simulate, and verify onchain actions. Your wallet MCP keeps the keys, approval, and final broadcast.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="https://mcp.1do.io/" className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white hover:bg-black/80">Open MCP</a>
            <Link href="/zh/whitepaper#agent-mcp" className="rounded-full border border-black/15 px-5 py-3 text-sm font-medium hover:bg-white">Read the model</Link>
          </div>
        </header>
        <section className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-black/10 bg-black/10 sm:grid-cols-4">
          {steps.map(([number, title, body]) => (
            <article key={number} className="bg-white p-6 sm:min-h-44">
              <p className="text-xs font-mono text-black/35">{number}</p>
              <h2 className="mt-10 text-xl font-semibold tracking-tight">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-black/55">{body}</p>
            </article>
          ))}
        </section>
        <section className="mt-20 grid gap-12 border-t border-black/10 pt-10 md:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-black/40">The boundary</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em]">Prepare with MCP.<br />Approve with Wallet.</h2>
          </div>
          <div className="space-y-5 text-black/65">
            <p>Runtime MCP never receives a private key. It works with an authenticated wallet adapter, reads the current account and chain, and returns a typed request for the wallet to review.</p>
            <p>Runtime Apps run through <code className="rounded bg-black/5 px-1.5 py-0.5 text-sm">executeRuntimeApp</code>. Each write still checks local app enablement, the global Registry, signatures, nonces, and replay protection.</p>
            <p>For local testnet development, use <code className="rounded bg-black/5 px-1.5 py-0.5 text-sm">npm run mcp:stdio -w @1doapp/runtime-mcp</code>. For a shared service, connect your Agent to <code className="rounded bg-black/5 px-1.5 py-0.5 text-sm">https://mcp.1do.io/</code>.</p>
          </div>
        </section>
        <footer className="mt-20 border-t border-black/10 pt-6 text-sm text-black/45"><Link href="/" className="hover:text-black">← Back to 1Do</Link></footer>
      </div>
    </main>
  );
}
