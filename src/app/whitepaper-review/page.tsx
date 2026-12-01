import Link from "next/link";

export const metadata = { title: "1Do Whitepaper Review Draft | 1Do", description: "A marked-up review draft for the 1Do whitepaper." };

type ReviewSection = {
  number: string;
  mark: "新增" | "改写" | "澄清" | "保留结构";
  markEn: string;
  title: string;
  titleEn: string;
  zh: string[];
  en: string[];
};

const sections: ReviewSection[] = [
  {
    number: "01", mark: "改写", markEn: "Rewritten", title: "问题：一次交易为什么需要多次授权", titleEn: "The problem: why one action needs multiple approvals",
    zh: ["用户想完成一次交易，却常常要先给 Token 或 NFT 合约授权，再调用 DEX、支付或市场合约。", "approve 和 setApprovalForAll 解决了早期 DeFi 的组合性问题，但它们可能把长期权限留在外部合约中。用户看到的是多个底层调用，很难判断这些权限未来还能做什么。", "这一节的重点不是说旧模型错误，而是说明：它把应用执行、资产权限和用户确认拆散了。"],
    en: ["A user wants to complete one action, but often has to approve a Token or NFT first and then call a DEX, payment, or marketplace contract.", "approve and setApprovalForAll made early DeFi composable, but they can leave long-lived authority in external contracts. Users see several low-level calls and cannot easily tell what the permission may do later.", "The point is not that the old model was wrong. It is that execution, asset authority, and user confirmation became separated."],
  },
  {
    number: "02", mark: "澄清", markEn: "Clarified", title: "1Do：地址就是钱包和应用的边界", titleEn: "1Do: the address is the wallet and app boundary",
    zh: ["1Do 让用户当前连接的地址继续持有资产，同时成为 Runtime 宿主和应用结算边界。", "EOA 可以通过 ERC-7702 激活 Runtime；兼容的智能合约账户也可以直接使用同一模型。用户不需要把资产迁移到第二个钱包。", "App 负责自己的业务逻辑，钱包 Runtime 负责 App 启用、签名验证、执行锁和 wallet-native 资产能力。"],
    en: ["1Do keeps assets on the user’s connected address while making that address the Runtime host and settlement boundary.", "An EOA can activate Runtime through ERC-7702. A compatible smart contract account can use the same model directly. Users do not need to move assets to a second wallet.", "Apps own their business logic. The wallet Runtime owns app enablement, signature validation, execution locks, and wallet-native asset capabilities."],
  },
  {
    number: "03", mark: "新增", markEn: "New", title: "例子：一次 DEX 操作如何完成", titleEn: "Example: how one DEX action works",
    zh: ["用户想用最多 100 USDC 买入一种 Token。DEX App 先生成结构化订单，钱包展示资产、金额、目标和有效期。", "用户确认后，钱包完成签名；Runtime 检查 App 是否本地启用、Registry 是否放行、签名和 nonce 是否有效。", "如果使用 Token Pull，DEX 只能在当前执行中拉取指定资产和额度。交易完成后，这条 Pull 权限不会自动变成下一笔交易的长期授权。"],
    en: ["The user wants to spend up to 100 USDC to buy a Token. The DEX App creates a structured order, and the wallet shows the asset, amount, target, and expiry.", "After confirmation, the wallet signs. Runtime checks local app enablement, Registry approval, the signature, and the nonce.", "With Token Pull, the DEX can pull only the specified asset and cap during the current execution. The pull permission does not become a reusable approval for the next transaction."],
  },
  {
    number: "04", mark: "澄清", markEn: "Clarified", title: "Runtime App：平台门和用户门", titleEn: "Runtime Apps: a platform gate and a user gate",
    zh: ["Runtime App 通过 executeRuntimeApp(app, data) 进入钱包执行帧。它可以使用钱包地址、余额和执行上下文，但不能重新定义钱包核心权限。", "一个 App 要运行，需要同时通过两道门：Logic Registry 的平台门，以及钱包本地 enableApp 的用户门。", "平台放行不等于每个用户自动授权；用户启用也不能绕过平台全局阻断。"],
    en: ["A Runtime App enters the wallet execution frame through executeRuntimeApp(app, data). It can use the wallet address, balance, and execution context, but cannot redefine wallet-core authority.", "An app needs two gates: the platform gate from the Logic Registry and the user gate from local enableApp.", "Platform approval does not automatically authorize every user, and local enablement cannot bypass a global block."],
  },
  {
    number: "05", mark: "改写", markEn: "Rewritten", title: "Agent MCP：Agent 准备，钱包批准", titleEn: "Agent MCP: the Agent prepares, the wallet approves",
    zh: ["Agent 擅长读取状态、选择能力、准备请求和解释结果，但不应该持有用户私钥。", "Runtime MCP 负责 Runtime 状态、App 准备、模拟、权限检查和 Relayer 请求；钱包 MCP 负责当前地址、确认、签名和广播。", "完整路径是：读取账户 → 检查 App → prepare → 钱包确认 → sign → verify → submit → 查询 receipt。Agent 可以编排流程，但不能跳过钱包确认。"],
    en: ["An Agent is good at reading state, choosing a capability, preparing a request, and explaining results. It should not hold the user’s private key.", "Runtime MCP handles Runtime state, app preparation, simulation, permission checks, and Relayer requests. A wallet MCP handles the current address, confirmation, signing, and broadcast.", "The full path is: read account → check app → prepare → wallet review → sign → verify → submit → read the receipt. The Agent orchestrates the flow but cannot skip wallet confirmation."],
  },
  {
    number: "06", mark: "澄清", markEn: "Clarified", title: "安全：能力有边界，风险不会消失", titleEn: "Security: bounded capability, not zero risk",
    zh: ["外部调用者可以触发已经启用且被 Registry 放行的 App，但触发权限不等于钱包所有者权限。改变 App 状态和核心资产操作仍受账户自调用保护。", "EIP-712、ERC-1271、nonce、deadline、replay protection 和 execution lock 共同限制一次操作。", "1Do 不承诺消除所有风险。App 代码、Registry 治理、钱包签名展示、Relayer 服务和用户确认仍然需要审计和清晰规则。"],
    en: ["An external caller may trigger an enabled and Registry-approved app, but trigger authority is not wallet-owner authority. App management and core asset operations remain protected by account self-authorization.", "EIP-712, ERC-1271, nonces, deadlines, replay protection, and execution locks constrain each action.", "1Do does not promise to remove every risk. App code, Registry governance, wallet signing displays, Relayer services, and user confirmation still need audits and clear rules."],
  },
];

const markClass = { 新增: "bg-emerald-100 text-emerald-800", 改写: "bg-amber-100 text-amber-800", 澄清: "bg-sky-100 text-sky-800", 保留结构: "bg-slate-100 text-slate-700" } as const;

export default function WhitepaperReviewPage() {
  return <main className="min-h-screen bg-[#f7f7f4] text-[#171717]">
    <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 sm:px-10"><Link href="/" className="font-semibold tracking-tight">1Do</Link><div className="flex gap-4 text-sm text-black/55"><Link href="/whitepaper-draft" className="hover:text-black">Original draft</Link><Link href="/zh/whitepaper" className="hover:text-black">Current whitepaper</Link></div></nav>
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-14 sm:px-10 sm:pt-20">
      <header className="max-w-4xl border-b border-black/10 pb-12"><p className="text-xs font-medium uppercase tracking-[0.2em] text-black/40">Review draft · changes marked</p><h1 className="mt-5 text-5xl font-semibold leading-[0.98] tracking-[-0.05em] sm:text-7xl">1Do Protocol</h1><p className="mt-6 max-w-3xl text-xl leading-8 text-black/60">这不是正式替换版本。每个章节都标记了本轮建议：新增、改写、澄清，方便先审内容方向。</p><div className="mt-6 flex flex-wrap gap-2 text-xs font-medium"><span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-800">新增 / New</span><span className="rounded-full bg-amber-100 px-3 py-1 text-amber-800">改写 / Rewritten</span><span className="rounded-full bg-sky-100 px-3 py-1 text-sky-800">澄清 / Clarified</span></div></header>
      <section className="mt-10 rounded-3xl border border-black/10 bg-white p-6 sm:p-8"><h2 className="text-xl font-semibold">本轮修改目标 / Review goal</h2><p className="mt-3 max-w-3xl text-[15px] leading-7 text-black/62">保留原有白皮书的章节方向，只把读者最容易困惑的地方讲清楚：问题是什么、1Do 改变了什么、一次操作怎么完成、MCP 和钱包分别负责什么，以及系统不承诺什么。</p></section>
      <div className="mt-8 space-y-6">{sections.map((s) => <section key={s.number} className="rounded-3xl border border-black/10 bg-white p-6 sm:p-9"><div className="flex flex-wrap items-center gap-3"><span className="font-mono text-sm text-black/30">{s.number}</span><span className={`rounded-full px-3 py-1 text-xs font-medium ${markClass[s.mark]}`}>{s.mark} / {s.markEn}</span></div><div className="mt-7 grid gap-8 md:grid-cols-2"><div><h2 className="text-2xl font-semibold tracking-tight">{s.title}</h2><div className="mt-4 space-y-4 text-[15px] leading-7 text-black/65">{s.zh.map((p) => <p key={p}>{p}</p>)}</div></div><div className="border-t border-black/10 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0"><h2 className="text-2xl font-semibold tracking-tight">{s.titleEn}</h2><div className="mt-4 space-y-4 text-[15px] leading-7 text-black/65">{s.en.map((p) => <p key={p}>{p}</p>)}</div></div></div></section>)}</div>
      <footer className="mt-12 border-t border-black/10 pt-6 text-sm text-black/45">先审这一页的内容方向，再决定是否合并到正式白皮书。<Link href="/" className="ml-2 underline underline-offset-4 hover:text-black">Back to 1Do</Link></footer>
    </div>
  </main>;
}
