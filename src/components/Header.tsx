import imgRectangle from "figma:asset/5ad1887464a180deb378734157d8c73615c1aff9.png";

export function Header() {
  return (
    <header className="bg-white sticky top-0 z-50 border-b border-gray-100">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src={imgRectangle} 
              alt="Logo" 
              className="h-10 w-auto"
              loading="eager"
            />
          </div>

          {/* Login Button */}
          <div className="hidden md:block">
            <button 
              className="bg-[#278cc5] text-white px-8 py-3 rounded-full hover:bg-[#2080b8] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#278cc5] focus:ring-offset-2"
              aria-label="ログイン・会員登録"
            >
              ログイン／会員登録
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              className="p-2 text-gray-600 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#278cc5] rounded-md"
              aria-label="メニュー"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}