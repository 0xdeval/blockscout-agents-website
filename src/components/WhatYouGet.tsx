const WhatYouGet = () => {
  return (
    <section id="what-you-get" className="w-full bg-white py-12 md:py-20 px-6 md:px-32">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center gap-8 md:gap-12">
        <div className="flex flex-col items-center gap-3 md:gap-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-[rgba(16,17,18,0.8)]">Production-ready data</h2>
          <p className="text-sm md:text-base text-[#718096]">Optimized for agentic workflows</p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 w-full max-w-6xl">
          {/* Card 1 */}
          <div className="flex flex-col gap-4 bg-[#f7fafc] border border-[#e2e8f0] rounded-xl p-6">
            <div className="flex items-center justify-center w-11 h-11 bg-[#edf2f7] rounded-[10px]">
              <svg className="w-5.5 h-5.5 text-[#2b6cb0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="16" r="1" strokeWidth="2"></circle>
                <rect x="3" y="10" width="18" height="12" rx="2" strokeWidth="2"></rect>
                <path d="M7 10V7a5 5 0 0110 0v3" strokeWidth="2" strokeLinecap="round"></path>
              </svg>
            </div>
            <h3 className="text-base font-semibold text-[rgba(16,17,18,0.8)]">No API keys</h3>
            <p className="text-[13px] leading-relaxed text-[#718096]">
              Free access to Blockscout API without any API keys or authentication required
            </p>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col gap-4 bg-[#f7fafc] border border-[#e2e8f0] rounded-xl p-6">
            <div className="flex items-center justify-center w-11 h-11 bg-[#edf2f7] rounded-[10px]">
              <svg className="w-5.5 h-5.5 text-[#2b6cb0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 7h18M3 12h18m-9 5h9M3 17h3"
                ></path>
              </svg>
            </div>
            <h3 className="text-base font-semibold text-[rgba(16,17,18,0.8)]">100+ chains</h3>
            <p className="text-[13px] leading-relaxed text-[#718096]">
              Instant data access spanning 100+ mainnet and testnet networks
            </p>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col gap-4 bg-[#f7fafc] border border-[#e2e8f0] rounded-xl p-6">
            <div className="flex items-center justify-center w-11 h-11 bg-[#edf2f7] rounded-[10px]">
              <svg className="w-5.5 h-5.5 text-[#2b6cb0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                ></path>
              </svg>
            </div>
            <h3 className="text-base font-semibold text-[rgba(16,17,18,0.8)]">Rich data types</h3>
            <p className="text-[13px] leading-relaxed text-[#718096]">
              Tokens, transactions, internal transactions, token transfers, addresses, and more
            </p>
          </div>

          {/* Card 4 */}
          <div className="flex flex-col gap-4 bg-[#f7fafc] border border-[#e2e8f0] rounded-xl p-6">
            <div className="flex items-center justify-center w-11 h-11 bg-[#edf2f7] rounded-[10px]">
              <svg className="w-5.5 h-5.5 text-[#2b6cb0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <polyline points="16 18 22 12 16 6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></polyline>
                <polyline points="8 6 2 12 8 18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></polyline>
              </svg>
            </div>
            <h3 className="text-base font-semibold text-[rgba(16,17,18,0.8)]">Build with AI</h3>
            <p className="text-[13px] leading-relaxed text-[#718096]">
              Create advanced scripts and apps using fast and reliable blockchain data.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhatYouGet
