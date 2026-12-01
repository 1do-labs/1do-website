import Link from "next/link";

export const metadata = { title: "1Do Whitepaper Review | 1Do", description: "Original text and proposed revisions for the 1Do whitepaper." };

const reviews = [
  {
    number: "01", section: "摘要 / Abstract", label: "建议改写 / Rewrite",
    originalZh: "1Do 是新一代链上账户与应用运行平台。它的目标不是再造一个托管式应用入口，而是把账户、资产授权、签名验证和应用执行边界收敛到用户自己的地址。",
    proposedZh: "1Do 是一个让钱包地址获得应用运行能力的链上账户系统。用户激活一次 Runtime 后，可以继续用同一个地址使用交易、支付、NFT、遗产和 Agent 应用。资产仍然由用户地址持有，应用不需要把用户带到第二个钱包或平台账户。",
    originalEn: "1Do is a next-generation onchain account and application runtime platform. Its goal is not to create another custodial application surface, but to converge account authority, asset authorization, signature validation, and app execution boundaries back to the user's own address.",
    proposedEn: "1Do is an onchain account system that gives a wallet address an application runtime. After activating Runtime once, a user can keep using the same address for trading, payments, NFTs, wills, and Agent apps. Assets remain on the user's address; apps do not need to move the user to a second wallet or platform account.",
    why: "把抽象的“边界收敛”换成读者可以直接理解的结果。",
  },
  {
    number: "02", section: "现有概念介绍 / Existing Concepts", label: "建议加例子 / Add example",
    originalZh: "ERC-20 approve(spender, amount) / allowance(owner, spender) 是当前 DeFi 最典型的交互模型。用户先批准路由器或应用使用某个代币，再由应用在交易、支付、订阅或结算时通过 transferFrom 拉取资产。",
    proposedZh: "例如，用户想用 100 USDC 完成一次交易，传统路径通常是先给 Router 设置 allowance，再发送 swap。第一笔交易只是在说“这个合约以后可以使用我的 USDC”，第二笔交易才真正完成交易。用户需要确认两次，也需要理解这项授权是否会继续存在。",
    originalEn: "ERC-20 approve(spender, amount) plus allowance(owner, spender) is the common DeFi interaction model. The user approves a router or app first, then the app later pulls assets with transferFrom.",
    proposedEn: "For example, a user wants to spend 100 USDC in one trade. The traditional path usually sets an allowance for the Router first and sends swap in a second transaction. The first transaction only says, “this contract may use my USDC later.” The user confirms twice and must understand whether that permission remains.",
    why: "先解释交易体验，再引入 approve、allowance 和 transferFrom。",
  },
  {
    number: "03", section: "1Do / 状态模型差异", label: "建议改写 / Rewrite",
    originalZh: "1Do 把运行时放回用户地址。executeRuntimeApp(app, data) 通过 delegatecall 让应用逻辑进入用户账户执行帧；enabledApps、nonce 和应用状态使用命名空间存储，临时资产拉取则只存在于一次执行窗口。",
    proposedZh: "在 1Do 中，钱包地址仍然是资产持有人，但也可以成为 App 的执行环境。用户调用 executeRuntimeApp 时，App 逻辑进入这个地址的执行上下文；App 可以保留自己的业务状态，但钱包统一控制 App 是否启用、签名是否有效，以及一次执行能拉取哪些资产。",
    originalEn: "1Do moves the runtime back to the user's address. executeRuntimeApp(app, data) delegatecalls app logic into the user-account frame; enabledApps, nonces, and app state use namespaced storage, while asset-pull authority exists only for one execution window.",
    proposedEn: "In 1Do, the wallet address remains the asset owner and can also become the App execution environment. When executeRuntimeApp is called, App logic enters that address's execution context. The App keeps its business state, while the wallet controls whether it is enabled, whether signatures are valid, and which assets can be pulled during one execution.",
    why: "先说“谁持有资产、谁执行、谁控制权限”，再说 delegatecall 和 storage。",
  },
  {
    number: "04", section: "一次性资产拉取 / Token Pull", label: "建议收窄承诺 / Narrow claim",
    originalZh: "用户不再需要先向 Token、Router 或 Market 单独发送 approve、setApprovalForAll，也不需要建立 allowance 或 operator 权限；ERC-8284 / ERC-8285 在同一笔业务交易中创建一次性拉取上下文、完成资产转移，并在执行结束后清除。",
    proposedZh: "在兼容的 Token Pull / NFT Pull 路径中，用户不需要为这次业务调用预先给 Token、Router 或 Market 建立长期 allowance 或 operator 权限。Runtime 会在当前执行中创建绑定 target、asset、额度或 tokenId 的临时上下文；执行结束后，这个 Pull 上下文失效。用户仍然可以通过其他钱包调用主动使用普通 approve。",
    originalEn: "The user no longer needs to send a separate approve or setApprovalForAll transaction to a Token, Router, or Market. ERC-8284 / ERC-8285 create a one-time pull context during the business transaction and clear it after execution.",
    proposedEn: "On a compatible Token Pull or NFT Pull path, the user does not need to create a long-lived allowance or operator permission for that business call. Runtime creates a temporary context bound to the target, asset, cap, or tokenId; the context becomes invalid after execution. The user can still deliberately call ordinary approve through another wallet path.",
    why: "避免让读者误解为 1Do 从任何交易路径中永久消除了 approve。",
  },
  {
    number: "05", section: "支付 / Payments", label: "建议补充角色 / Explain roles",
    originalZh: "支付不应该只依赖代币合约自己实现 permit，也不应该要求每个支付应用维护一套长期授权额度。1Do 把支付能力放在钱包运行时：一次性转账可以走钱包级结构化数据签名。",
    proposedZh: "一次支付至少有三个角色：付款人、收款人和提交交易的人。付款人用钱包签署明确的资产、金额、收款人、nonce 和有效期；提交者可以是 Relayer，但 Relayer 不能改变这些字段。钱包 Runtime 负责验证签名并完成转账，因此支付应用不需要自己保存一套长期 allowance。",
    originalEn: "Payments should not rely only on token-level permit implementations, nor should every payment app maintain its own long-lived authorization. 1Do puts payment capability in the wallet runtime through wallet-level structured signatures.",
    proposedEn: "A payment has three roles: payer, recipient, and submitter. The payer signs the asset, amount, recipient, nonce, and expiry. A Relayer may submit the request, but cannot change those fields. The wallet Runtime verifies the signature and completes the transfer, so the payment app does not need its own long-lived allowance system.",
    why: "把支付设计从标准名称转成角色和责任，Agent 也更容易理解。",
  },
  {
    number: "06", section: "应用程序 / Applications", label: "建议统一模板 / Use one template",
    originalZh: "1Do 运行时应用不是把用户资产搬到新的平台账户里，而是在用户自己的钱包运行时中完成业务执行。每个应用保留自己的业务模型，但结算、签名验证、资产拉取和执行边界回到同一个账户运行时。",
    proposedZh: "每个应用都用同一个问题模板解释：用户想完成什么？App 负责什么？钱包 Runtime 负责什么？例如 DEX 负责订单和撮合，钱包 Runtime 负责签名、启用状态和资产 Pull；NFT Market 负责订单匹配，资产仍留在双方地址直到成交。",
    originalEn: "1Do Runtime Apps do not move user assets into a new platform account. They execute business logic through the user's wallet Runtime. Each app keeps its business model, while settlement, signature validation, asset pulls, and execution boundaries return to the same account Runtime.",
    proposedEn: "Explain every app with the same three questions: what does the user want, what does the App do, and what does the wallet Runtime do? For example, the DEX owns orders and matching; the wallet Runtime owns signatures, enablement, and asset Pull. The NFT Market owns matching while assets remain at both addresses until settlement.",
    why: "保留原有应用章节，但让 DEX、NFT、Session Pay、Will、Flash Loan 使用同一理解框架。",
  },
  {
    number: "07", section: "安全、费用与扩展性", label: "建议重排 / Reorder",
    originalZh: "1Do 的安全模型不是假设所有应用都可信，而是把应用能做什么限制在用户自己的钱包运行时边界内。触发执行的人可以是中继者、交易对手、维护者或普通调用者，但触发者不会因此获得钱包所有者权限。",
    proposedZh: "安全边界可以先回答四个问题：谁可以触发 App？谁可以改变 App 启用状态？谁可以签名？谁可以拉取资产？外部调用者可以触发满足条件的 App，但不能因此获得钱包所有者权限；App 启用、签名验证和资产 Pull 仍由 Runtime 规则限制。治理、Gas 数据和扩展性放在后面。",
    originalEn: "1Do's security model does not assume every app is trusted. It constrains what apps can do inside the user's wallet Runtime. A relayer, counterparty, keeper, or ordinary caller may trigger execution, but triggering an app does not grant wallet-owner authority.",
    proposedEn: "Start security with four questions: who may trigger an App, who may change enablement, who may sign, and who may pull assets? An external caller may trigger an eligible App but does not gain wallet-owner authority. Runtime rules still constrain enablement, signature validation, and asset Pull. Put governance, gas data, and scalability after this explanation.",
    why: "先建立安全直觉，再展示费用数据和治理细节。",
  },
];

export default function WhitepaperReviewPage() {
  return <main className="min-h-screen bg-[#f7f7f4] text-[#171717]"><nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 sm:px-10"><Link href="/" className="font-semibold tracking-tight">1Do</Link><div className="flex gap-4 text-sm text-black/55"><Link href="/zh/whitepaper" className="hover:text-black">Current whitepaper</Link><Link href="/whitepaper-draft" className="hover:text-black">Draft</Link></div></nav><div className="mx-auto max-w-6xl px-6 pb-24 pt-14 sm:px-10 sm:pt-20"><header className="max-w-4xl border-b border-black/10 pb-12"><p className="text-xs font-medium uppercase tracking-[0.2em] text-black/40">Original whitepaper · text review</p><h1 className="mt-5 text-5xl font-semibold leading-[0.98] tracking-[-0.05em] sm:text-7xl">1Do Protocol</h1><p className="mt-6 max-w-3xl text-xl leading-8 text-black/60">基于旧版正式白皮书原文，逐段展示“原文 → 建议改写 → 为什么这样改”。这页只供审阅，不替换正式白皮书。</p></header><div className="mt-10 space-y-6">{reviews.map((r) => <section key={r.number} className="rounded-3xl border border-black/10 bg-white p-6 sm:p-9"><div className="flex flex-wrap items-center gap-3"><span className="font-mono text-sm text-black/30">{r.number}</span><span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">{r.label}</span><h2 className="text-xl font-semibold">{r.section}</h2></div><div className="mt-7 grid gap-6 md:grid-cols-2"><div className="rounded-2xl bg-black/[0.035] p-5"><p className="text-xs font-medium uppercase tracking-[0.16em] text-black/35">旧版中文原文</p><p className="mt-3 text-[15px] leading-7 text-black/65">{r.originalZh}</p><div className="mt-6 border-t border-black/10 pt-5"><p className="text-xs font-medium uppercase tracking-[0.16em] text-black/35">建议中文改写</p><p className="mt-3 text-[15px] leading-7 text-black/75">{r.proposedZh}</p></div></div><div className="rounded-2xl bg-black/[0.035] p-5"><p className="text-xs font-medium uppercase tracking-[0.16em] text-black/35">Original English</p><p className="mt-3 text-[15px] leading-7 text-black/65">{r.originalEn}</p><div className="mt-6 border-t border-black/10 pt-5"><p className="text-xs font-medium uppercase tracking-[0.16em] text-black/35">Suggested English</p><p className="mt-3 text-[15px] leading-7 text-black/75">{r.proposedEn}</p></div></div></div><p className="mt-5 border-t border-black/10 pt-4 text-sm text-black/48"><strong className="text-black/65">修改理由：</strong>{r.why}</p></section>)}</div><footer className="mt-12 border-t border-black/10 pt-6 text-sm text-black/45">这里展示的是基于旧版内容的建议，不会自动改入正式白皮书。<Link href="/" className="ml-2 underline underline-offset-4 hover:text-black">Back to 1Do</Link></footer></div></main>;
}
