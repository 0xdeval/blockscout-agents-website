const Footer = () => {
  return (
    <footer className="w-full bg-white py-6 px-6 md:px-20">
      <div className="max-w-[1440px] mx-auto">
        <div className="h-px bg-[#f7fafc] mb-4"></div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[13px] text-[#a0aec0]">© 2026 Blockscout. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href="https://blockscout.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] font-medium text-[#718096] hover:text-[#2b6cb0] transition-colors"
            >
              blockscout.com
            </a>
            <span className="text-[13px] text-[#a0aec0]">·</span>
            <a
              href="https://eaas.blockscout.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] font-medium text-[#718096] hover:text-[#2b6cb0] transition-colors"
            >
              eaas.blockscout.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
