import { useState } from 'react'
import AnimatedBackground from './AnimatedBackground'

type InstallerTab = {
  id: string
  label: string
  type: 'command' | 'guide'
  content: string
  copyText: string
  copyLabel: string
  guideUrl?: string
}

const installerTabs: InstallerTab[] = [
  {
    id: 'claude-code',
    label: 'Claude Code',
    type: 'command',
    content: `claude plugin marketplace add blockscout/agent-skills
claude plugin install blockscout-analysis@blockscout-ai`,
    copyText: `claude plugin marketplace add blockscout/agent-skills
claude plugin install blockscout-analysis@blockscout-ai`,
    copyLabel: 'Copy',
  },
  {
    id: 'codex-cli',
    label: 'Codex CLI',
    type: 'command',
    content: `codex mcp add blockscout --url https://mcp.blockscout.com/mcp
$skill-installer Install the skill from https://github.com/blockscout/agent-skills, path \`blockscout-analysis\``,
    copyText: `codex mcp add blockscout --url https://mcp.blockscout.com/mcp
$skill-installer Install the skill from https://github.com/blockscout/agent-skills, path \`blockscout-analysis\``,
    copyLabel: 'Copy',
  },
  {
    id: 'gemini-cli',
    label: 'Gemini CLI',
    type: 'command',
    content: `gemini mcp add --transport http blockscout https://mcp.blockscout.com/mcp
gemini skills install https://github.com/blockscout/agent-skills --path blockscout-analysis`,
    copyText: `gemini mcp add --transport http blockscout https://mcp.blockscout.com/mcp
gemini skills install https://github.com/blockscout/agent-skills --path blockscout-analysis`,
    copyLabel: 'Copy',
  },
  {
    id: 'claude-desktop',
    label: 'Claude Desktop',
    type: 'guide',
    content:
      'To enable the skill on Claude Desktop you need to complete several steps. Refer to the guide ',
    copyText:
      'https://github.com/blockscout/agent-skills?tab=readme-ov-file#claude-desktop-chat--cowork--code',
    copyLabel: 'Copy guide link',
    guideUrl:
      'https://github.com/blockscout/agent-skills?tab=readme-ov-file#claude-desktop-chat--cowork--code',
  },
]

const Hero = () => {
  const [activeTab, setActiveTab] = useState(installerTabs[0].id)
  const [copiedTab, setCopiedTab] = useState<string | null>(null)
  const activeTabConfig = installerTabs.find((tab) => tab.id === activeTab) ?? installerTabs[0]
  const isGuideTab = activeTabConfig.type === 'guide'

  const copyActiveContent = () => {
    navigator.clipboard.writeText(activeTabConfig.copyText).then(() => {
      setCopiedTab(activeTabConfig.id)
      setTimeout(() => setCopiedTab(null), 2000)
    })
  }

  const openGuide = () => {
    if (!activeTabConfig.guideUrl) return
    window.open(activeTabConfig.guideUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="relative w-full overflow-hidden py-15 md:py-50">
      <AnimatedBackground />
      {/* Hero Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-52 flex flex-col items-center gap-6 md:gap-10">
        <h1 className="text-3xl md:text-5xl font-bold text-center text-[rgba(16,17,18,0.8)] max-w-[800px] leading-tight">
          Multichain intelligence <br /> for AI Agents
        </h1>

        {/* <p className="text-base md:text-lg text-center text-[#718096]">
          Copy the prompt below and deploy it in seconds.
        </p> */}

        {/* Prompt Block */}
        <div className="w-full max-w-[720px] bg-[#f7fafc] border border-[#e2e8f0] rounded-xl overflow-hidden">
          {/* Top Row */}
          <div className="flex items-center justify-between px-5 py-4 gap-3">
            {/* <span className="text-[11px] font-semibold text-[#718096] tracking-[1px]">ENABLE ONCHAIN GATEWAY FOR YOUR AGENT</span> */}
          </div>

          {/* Agent Tabs */}
          <div className="px-5 pb-2">
            <div className="flex flex-wrap gap-2">
              {installerTabs.map((tab) => {
                const isActive = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-md border transition-colors ${isActive
                      ? 'bg-[#2b6cb0] text-white border-[#2b6cb0]'
                      : 'bg-white text-[#4a5568] border-[#e2e8f0] hover:bg-[#edf2f7]'
                      }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Prompt Content */}
          <div className="px-5 py-4 w-full h-fit">
            <div className="px-5 py-4 w-full h-fit bg-[#eeeeee] rounded-lg border border-[#e2e8f0]">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <h3 className="text-sm font-semibold text-[rgba(16,17,18,0.8)]">{activeTabConfig.label}</h3>
                  {isGuideTab ? (
                    <button
                      onClick={openGuide}
                      className="flex items-center gap-1.5 bg-[#2b6cb0] hover:bg-[#2c5282] text-white text-xs font-semibold px-3 py-1.5 rounded-md transition-colors w-fit"
                    >
                      <span>View guide</span>
                      <svg className="w-2 h-2 shrink-0" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                        <path d="M6.62153 2.3531L1.17648 7.79815C0.907342 8.06728 0.470987 8.06728 0.201852 7.79815C-0.0672729 7.52902 -0.0672855 7.09269 0.201824 6.82355L5.64624 1.3785H1.10754C0.726877 1.3785 0.41829 1.06991 0.41829 0.689249C0.41829 0.308587 0.726878 0 1.10754 0H8.00003V6.89249C8.00003 7.27315 7.69144 7.58174 7.31078 7.58174C6.93012 7.58174 6.62153 7.27315 6.62153 6.89249V2.3531Z" fill="#A0AEC0" />
                      </svg>
                    </button>
                  ) : (
                    <button
                      onClick={copyActiveContent}
                      className="flex items-center gap-1.5 bg-[#2b6cb0] hover:bg-[#2c5282] text-white text-xs font-semibold px-3 py-1.5 rounded-md transition-colors w-fit"
                    >
                      {copiedTab === activeTabConfig.id ? (
                        <>
                          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                          </svg>
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" />
                          </svg>
                          <span>{activeTabConfig.copyLabel}</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                {isGuideTab ? (
                  <p className="text-sm text-[#0a0a0a] break-words">
                    {activeTabConfig.content}
                  </p>
                ) : (
                  <pre className="text-sm text-[#0a0a0a] whitespace-pre-wrap break-all font-mono m-0">
                    {activeTabConfig.content}
                  </pre>
                )}
              </div>
            </div>
          </div>

          {/* Guide Steps */}
          <div className="w-full lg:w-auto flex flex-col lg:flex-row items-start md:items-start justify-center gap-6 md:gap-8 px-5 py-6">


            <div className="flex flex-row items-start gap-2 text-start w-full lg:max-w-[220px]">

              <div className="flex p-3  items-center justify-center w-9  h-9 bg-[#e2e8f0] rounded-full">
                <span className="text-sm font-semibold text-[rgba(16,17,18,0.8)]">1</span>
              </div>
              <div className="flex flex-col items-start gap-2 text-start w-full lg:w-auto min-w-0">
                <h3 className="text-sm font-semibold text-[rgba(16,17,18,0.8)]">Choose your agent</h3>
                <p className="text-xs text-[#718096]">Select a tab and copy setup command or guide link</p>
              </div>
            </div>


            <div className="flex flex-row items-start gap-2 text-start w-full lg:max-w-[220px]">

              <div className="flex p-3  items-center justify-center w-9  h-9 bg-[#e2e8f0] rounded-full">
                <span className="text-sm font-semibold text-[rgba(16,17,18,0.8)]">2</span>
              </div>
              <div className="flex flex-col items-start gap-2 text-start w-full lg:w-auto min-w-0">
                <h3 className="text-sm font-semibold text-[rgba(16,17,18,0.8)]">Run installation steps</h3>
                <p className="text-xs text-[#718096]">Paste into your terminal or follow the desktop setup guide</p>
              </div>
            </div>


            <div className="flex flex-row items-start gap-2 text-start w-full lg:max-w-[220px]">

              <div className="flex p-3  items-center justify-center w-9  h-9 bg-[#e2e8f0] rounded-full">
                <span className="text-sm font-semibold text-[rgba(16,17,18,0.8)]">3</span>
              </div>
              <div className="flex flex-col items-start gap-2 text-start w-full lg:w-auto min-w-0">
                <h3 className="text-sm font-semibold text-[rgba(16,17,18,0.8)]">Start querying chains</h3>
                <p className="text-xs text-[#718096]">Use Blockscout AI skills for multi-chain blockchain data analysis</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
