import Link from "next/link";

export const metadata = {
  title: "1Do Whitepaper Draft | 1Do",
  description: "A simplified bilingual draft of the 1Do protocol whitepaper.",
};

const sections = [
  {
    number: "01",
    zhTitle: "问题：今天的钱包为什么难用",
    enTitle: "The problem: wallets are hard to use",
    zh: "很多链上应用仍然要求用户先 approve，再执行交易；NFT 还可能需要 setApprovalForAll。用户需要理解 spender、额度、路由器和长期授权，钱包弹窗也很难说明这些权限未来能做什么。",
    en: "Many onchain apps still ask users to approve first and execute later. NFT flows may also require setApprovalForAll. Users must understand spenders, limits, routers, and permissions that can remain active after the transaction.",
  },
  {
    number: "02",
    zhTitle: "1Do：把执行边界放回钱包地址",
    enTitle: "1Do: put the execution boundary back in the wallet",
    zh: "1Do 让连接的钱包地址成为实际工作的 Runtime 地址。用户可以用 ERC-7702 激活 Runtime，也可以使用兼容的智能合约账户。同一个地址可以继续使用交易、支付、NFT、遗产和 Agent 应用，不需要迁移资产到第二个钱包。",
    en: "1Do makes the connected wallet address the working Runtime address. A user can activate Runtime through ERC-7702 or use a compatible smart contract account. The same address can keep using trading, payments, NFTs, wills, and Agent apps without moving assets to a second wallet.",
  },
  {
    number: "03",
    zhTitle: "一次操作如何完成",
    enTitle: "How one action works",
    zh: "用户表达意图，钱包展示并确认，钱包完成签名，Runtime 校验应用权限和签名，Runtime App 执行业务，最后返回交易回执。Token / NFT Pull 只在当前执行窗口内有效，不为这条路径留下长期授权。",
    en: "The user expresses an intent. The wallet shows and confirms it. The wallet signs. Runtime checks the app, signature, nonce, and chain. The Runtime App executes the business logic and returns a receipt. Token and NFT Pull authority exists only for the current execution window.",
  },
  {
    number: "04",
    zhTitle: "Agent MCP：Agent 准备，钱包批准",
    enTitle: "Agent MCP: agents prepare, wallets approve",
    zh: "Agent 可以读取账户和应用状态，准备 typed data 或交易，模拟执行并检查结果。MCP 不持有私钥，也不代替钱包签名。钱包 MCP 负责展示确认、签名和广播；Relayer 只提交已经验证的请求。",
    en: "An Agent can read account and app state, prepare typed data or a transaction, simulate execution, and inspect the result. MCP does not hold a private key or sign for the user. A wallet MCP handles review, signing, and broadcast. The Relayer submits only validated requests.",
  },
  {
    number: "05",
    zhTitle: "安全边界",
    enTitle: "Security boundaries",
    zh: "Runtime App 必须同时通过钱包本地启用和全局 Registry。外部调用者可以触发已启用的 App，但不会因此获得钱包所有者权限。签名、nonce、有效期、重放保护和执行锁共同限制一次操作能做什么。",
    en: "A Runtime App must pass both local wallet enablement and the global Registry. An external caller may trigger an enabled app, but does not gain wallet-owner authority. Signatures, nonces, deadlines, replay protection, and execution locks constrain each action.",
  },
] as const;

export default function WhitepaperDraftPage() {
  return (
    <main className="min-h-screen bg-[#f7f7f4] text-[#171717]">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 sm:px-10">
        <Link href="/" className="font-semibold tracking-tight">1Do</Link>
        <div className="flex gap-4 text-sm text-black/55">
          <Link href="/zh/whitepaper" className="hover:text-black">Current whitepaper</Link>
          <Link href="/agent" className="hover:text-black">Agent MCP</Link>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl px-6 pb-24 pt-14 sm:px-10 sm:pt-20">
        <header className="max-w-4xl border-b border-black/10 pb-12">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-black/40">Draft for review · v0.1</p>
          <h1 className="mt-5 text-5xl font-semibold leading-[0.98] tracking-[-0.05em] sm:text-7xl">1Do Protocol</h1>
          <p className="mt-6 max-w-2xl text-xl leading-8 text-black/60">Activate once. Use apps, payments, and agents from the same account boundary.</p>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-black/45">这是一个独立草案页面。它先用更短、更容易理解的方式解释 1Do，不会替换当前正式白皮书。</p>
        </header>

        <div className="mt-12 space-y-5">
          {sections.map((section) => (
            <section key={section.number} className="grid gap-6 rounded-3xl border border-black/10 bg-white p-6 sm:p-8 md:grid-cols-[5rem_1fr_1fr]">
              <p className="font-mono text-sm text-black/35">{section.number}</p>
              <div>
                <h2 className="text-xl font-semibold tracking-tight">{section.zhTitle}</h2>
                <p className="mt-3 text-[15px] leading-7 text-black/65">{section.zh}</p>
              </div>
              <div className="border-t border-black/10 pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                <h2 className="text-xl font-semibold tracking-tight">{section.enTitle}</h2>
                <p className="mt-3 text-[15px] leading-7 text-black/65">{section.en}</p>
              </div>
            </section>
          ))}
        </div>

        <section className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            ["Ethereum standards", "EIP-712 · ERC-1271 · ERC-165 · EIP-7702 · ERC-7201"],
            ["1Do Runtime", "executeRuntimeApp · local enablement · global Registry"],
            ["Wallet-native", "bounded Token / NFT Pull · signed transfer · Relayer"],
          ].map(([title, body]) => (
            <article key={title} className="rounded-3xl bg-black p-6 text-white">
              <p className="text-sm font-medium text-white/55">{title}</p>
              <p className="mt-4 text-sm leading-6 text-white/80">{body}</p>
            </article>
          ))}
        </section>

        <footer className="mt-14 border-t border-black/10 pt-6 text-sm text-black/45">先看内容，再决定是否替换正式白皮书。<Link href="/" className="ml-2 underline underline-offset-4 hover:text-black">Back to 1Do</Link></footer>
      </div>
    </main>
  );
}
