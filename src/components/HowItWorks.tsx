const HowItWorks = () => {
  return (
    <section id="how-it-works" className="w-full py-12 md:py-20 px-6 md:px-32">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center gap-8 md:gap-12">
        <div className="flex flex-col items-center gap-3 md:gap-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-[rgba(16,17,18,0.8)]">Simple setup</h2>
          <p className="text-sm md:text-base text-[#718096]">No API keys. Fast RPCs. A single prompt</p>
        </div>

        {/* Flow Diagram */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 w-full max-w-4xl">
          {/* Step 1 */}
          <div className="flex flex-col items-center gap-2.5">
            <div className="flex items-center justify-center w-14 h-14 bg-[#e2e8f0] rounded-xl">
              <svg className="w-7 h-7 text-[#2b6cb0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="3" y="11" width="18" height="10" rx="2" ry="2" strokeWidth="2"></rect>
                <circle cx="12" cy="5" r="2" strokeWidth="2"></circle>
                <path d="M12 7v4" strokeWidth="2"></path>
              </svg>
            </div>
            <span className="text-[13px] font-semibold text-[rgba(16,17,18,0.8)]">Agent</span>
          </div>

          <svg className="w-6 h-6 text-[#a0aec0] rotate-90 md:rotate-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
          </svg>

          {/* Step 2 */}
          <div className="flex flex-col items-center gap-2.5">
            <div className="flex items-center justify-center w-14 h-14 bg-[#e2e8f0] rounded-xl">
              <svg className="w-7 h-7 text-[#2b6cb0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 10l5 5 5-5M7 14l5 5 5-5"></path>
              </svg>
            </div>
            <span className="text-[13px] font-semibold text-[rgba(16,17,18,0.8)]">Blockscout MCP</span>
          </div>

          <svg className="w-6 h-6 text-[#a0aec0] rotate-90 md:rotate-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
          </svg>

          {/* Step 3 */}
          <div className="flex flex-col items-center gap-2.5">
            <div className="flex items-center justify-center w-14 h-14 bg-[#e2e8f0] rounded-xl">
              <svg className="w-7 h-7 text-[#2b6cb0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <ellipse cx="12" cy="5" rx="9" ry="3" strokeWidth="2"></ellipse>
                <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" strokeWidth="2"></path>
                <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" strokeWidth="2"></path>
              </svg>
            </div>
            <span className="text-[13px] font-semibold text-[rgba(16,17,18,0.8)]">100+ Chains</span>
          </div>

          <svg className="w-6 h-6 text-[#a0aec0] rotate-90 md:rotate-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
          </svg>

          {/* Step 4 */}
          <div className="flex flex-col items-center gap-2.5">
            <div className="flex items-center justify-center w-14 h-14 bg-[#e2e8f0] rounded-xl">
              <svg className="w-7 h-7 text-[#2b6cb0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
                ></path>
              </svg>
            </div>
            <span className="text-[13px] font-semibold text-[rgba(16,17,18,0.8)]">Response</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
