import Link from "next/link";

export const metadata = {
  title: "1Do Whitepaper Recommendations | 1Do",
  description: "A marked review of further changes recommended for the original 1Do whitepaper.",
};

type Recommendation = {
  number: string;
  priority: "已完成" | "建议下一轮";
  section: string;
  old: string;
  change: string;
  english: string;
  reason: string;
};

const recommendations: Recommendation[] = [
  {
    number: "01",
    priority: "已完成",
    section: "摘要定位 / Abstract positioning",
    old: "新一代链上账户与应用运行平台；DeFi、支付、NFT、遗产和未来应用围绕同一个链上账户运行。",
    change: "改为“以用户地址为执行边界的链上账户运行时”。同时把交易、支付、NFT、遗产和 Runtime Apps 与 Agent 分开说明。",
    english: "Use “an onchain account runtime centered on the user’s address.” Describe Runtime Apps and external Agents as two different layers.",
    reason: "Runtime 是当前实现最准确的技术定义；Agent 通过 MCP 调用能力，不是另一种 Runtime App。",
  },
  {
    number: "02",
    priority: "建议下一轮",
    section: "增加 Agent / MCP 架构小节",
    old: "Agent 目前只在支付、Session Pay 和少数应用段落中出现，没有独立的架构定义。",
    change: "在“1Do”之后增加“外部 Agent 与 MCP”小节，明确三步：Agent 准备请求，钱包批准授权，Runtime 执行业务。列出读取、prepare、verify、submit 的边界。",
    english: "Add a dedicated “External Agents and MCP” section: the Agent prepares, the wallet approves, and the Runtime executes. Separate read, prepare, verify, and submit operations.",
    reason: "这是 1Do 与自动化客户端的核心关系，不能只在 Session Pay 中间接解释。",
  },
  {
    number: "03",
    priority: "建议下一轮",
    section: "Token Pull 的适用范围",
    old: "用户不再需要先向 Token、Router 或 Market 单独发送 approve、setApprovalForAll，也不需要建立 allowance 或 operator 权限。",
    change: "统一加上“在兼容 ERC-8284 / ERC-8285 的路径中”。补充：普通 ERC-20、旧版资产和非兼容外部协议仍可能需要 transfer 或 approve + transferFrom。",
    english: "Qualify the claim with “on compatible ERC-8284 / ERC-8285 paths.” State that ordinary ERC-20 and non-compatible protocols may still use transfer or approve plus transferFrom.",
    reason: "避免读者理解为 1Do 在所有资产、所有协议和所有交易路径中永久消除了 approve。",
  },
  {
    number: "04",
    priority: "建议下一轮",
    section: "标准状态与实现状态",
    old: "正文连续使用 ERC-7196、ERC-7561、ERC-8112、ERC-8280、ERC-8284 等名称。",
    change: "在标准关系表前增加状态说明：哪些是已部署接口，哪些是草案，哪些是 1Do 扩展；每个接口注明当前实现范围和未来可能变化。",
    english: "Add a status table before the standards map: deployed interface, draft proposal, or 1Do extension, with the current implementation scope for each.",
    reason: "机构读者需要区分规范承诺、当前合约能力和仍在评审中的提案。",
  },
  {
    number: "05",
    priority: "建议下一轮",
    section: "安全边界改成问答式",
    old: "1Do 的安全模型不是假设所有应用都可信，而是把应用能做什么限制在用户自己的钱包运行时边界内。",
    change: "紧接着回答四个问题：谁能触发？谁能启用或禁用？谁能签名？谁能拉取资产？再说明 Registry、wallet enablement、ERC-1271 和 execution lock 的关系。",
    english: "Start security with four questions: who can trigger, enable or disable, sign, and pull assets? Then map Registry gating, local enablement, ERC-1271, and the execution lock.",
    reason: "安全模型从抽象判断变成可检查的权限表，机构和开发者更容易评估。",
  },
  {
    number: "06",
    priority: "建议下一轮",
    section: "应用分类和流程",
    old: "应用程序章节连续介绍 DEX、NFT Market、Session Pay、Will 和 Flash Loan。",
    change: "在章节开头增加统一模板：用户目标、Runtime App 负责什么、钱包 Runtime 负责什么、Agent/MCP 是否参与。每个应用只保留一段流程和一段边界。",
    english: "Use one template for every Runtime App: user goal, App responsibility, wallet Runtime responsibility, and whether an Agent/MCP participates.",
    reason: "统一结构可以减少重复，也能持续区分应用逻辑、钱包权限和外部自动化。",
  },
  {
    number: "07",
    priority: "建议下一轮",
    section: "Gas 与数据证据",
    old: "白皮书同时展示主网中位数、1Do 本地基线和 approval 成本。",
    change: "为每组数据补充样本窗口、交易定义、是否包含激活和失败交易、数据来源与复现方法；把“典型成本”改成“该样本的中位数”。",
    english: "For each gas figure, state the sample window, transaction definition, whether activation and failed transactions are included, source, and reproduction method. Call it the median of the sample.",
    reason: "这样比较会更像可复核的工程数据，而不是对所有用户成本的普遍承诺。",
  },
  {
    number: "08",
    priority: "建议下一轮",
    section: "结论中的承诺范围",
    old: "激活一次账户运行时，就能持续扩展 DeFi、支付、NFT、遗产与未来应用。",
    change: "保留愿景，但补充前提：应用必须通过本地 enablement、Registry 门控、签名验证和相应资产接口；Agent 只能在钱包批准后自动化提交。",
    english: "Keep the vision, but state the conditions: local enablement, Registry gating, signature validation, and compatible asset interfaces. Agents submit automation only after wallet approval.",
    reason: "愿景与实际执行条件同时出现，可以降低“任意应用都能直接运行”的误解。",
  },
];

export default function WhitepaperRecommendationsPage() {
  return (
    <main className="min-h-screen bg-[#f7f7f4] text-[#171717]">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 sm:px-10">
        <Link href="/" className="font-semibold tracking-tight">1Do</Link>
        <div className="flex gap-4 text-sm text-black/55">
          <Link href="/zh/whitepaper" className="hover:text-black">正式白皮书</Link>
          <Link href="/whitepaper-review" className="hover:text-black">逐段审阅</Link>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl px-6 pb-24 pt-14 sm:px-10 sm:pt-20">
        <header className="max-w-4xl border-b border-black/10 pb-12">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-black/40">Original whitepaper · next review</p>
          <h1 className="mt-5 text-5xl font-semibold leading-[0.98] tracking-[-0.05em] sm:text-7xl">下一轮白皮书修改建议</h1>
          <p className="mt-6 max-w-3xl text-xl leading-8 text-black/60">
            基于旧版正式白皮书和当前 1do-core 实现，列出还需要继续改的地方。这里标出原文问题、建议改法、英文同步方向和修改原因；正式白皮书暂不自动替换。
          </p>
          <div className="mt-7 flex flex-wrap gap-2 text-xs text-black/55">
            <span className="rounded-full border border-black/10 bg-white px-3 py-1">已完成：定位与 Agent 关系</span>
            <span className="rounded-full border border-black/10 bg-white px-3 py-1">建议：技术边界与证据</span>
            <span className="rounded-full border border-black/10 bg-white px-3 py-1">中文 / English 同步</span>
          </div>
        </header>

        <div className="mt-10 space-y-6">
          {recommendations.map((item) => (
            <section key={item.number} className="rounded-3xl border border-black/10 bg-white p-6 sm:p-9">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-sm text-black/30">{item.number}</span>
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${item.priority === "已完成" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
                  {item.priority}
                </span>
                <h2 className="text-xl font-semibold">{item.section}</h2>
              </div>
              <div className="mt-7 grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl bg-black/[0.035] p-5">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-black/35">当前原文 / Current text</p>
                  <p className="mt-3 text-[15px] leading-7 text-black/65">{item.old}</p>
                  <div className="mt-6 border-t border-black/10 pt-5">
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-black/35">建议修改 / Proposed change</p>
                    <p className="mt-3 text-[15px] leading-7 text-black/75">{item.change}</p>
                  </div>
                </div>
                <div className="rounded-2xl bg-black/[0.035] p-5">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-black/35">English sync</p>
                  <p className="mt-3 text-[15px] leading-7 text-black/75">{item.english}</p>
                  <div className="mt-6 border-t border-black/10 pt-5">
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-black/35">为什么要改 / Why</p>
                    <p className="mt-3 text-[15px] leading-7 text-black/65">{item.reason}</p>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>

        <footer className="mt-12 border-t border-black/10 pt-6 text-sm text-black/45">
          这页是下一轮修改清单，不会自动改入正式白皮书。<Link href="/zh/whitepaper" className="ml-2 underline underline-offset-4 hover:text-black">查看正式白皮书</Link>
        </footer>
      </div>
    </main>
  );
}
