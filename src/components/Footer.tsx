import imgADigitalImageShowcasesABackgroundWithAClea2 from "figma:asset/5a603f57ecb39f6284003ff7279ec97bc8d6baa2.png";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Final CTA Section */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{ backgroundImage: `url('${imgADigitalImageShowcasesABackgroundWithAClea2}')` }}
        />
        
        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-semibold leading-tight">
              その静けさは、<br />
              あなたの新しい日常へ
            </h2>
            
            <p className="text-lg md:text-xl lg:text-2xl leading-relaxed opacity-90">
              1秒で取り出せて、すぐに使える。自由な音のコントロールを。
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <button className="bg-white text-black px-12 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900">
                今すぐ購入する
              </button>
              <button className="bg-transparent text-white px-12 py-4 rounded-full font-bold border-2 border-white hover:bg-white hover:text-black transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900">
                今すぐチェック
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700">
        <div className="container mx-auto px-4 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            {/* Login Links */}
            <div className="flex items-center space-x-6">
              <button className="text-gray-300 hover:text-white transition-colors duration-200 focus:outline-none focus:text-white">
                ログイン
              </button>
              <span className="text-gray-500">|</span>
              <button className="text-gray-300 hover:text-white transition-colors duration-200 focus:outline-none focus:text-white">
                会員登録
              </button>
            </div>

            {/* Copyright */}
            <div className="text-gray-400 text-sm">
              © 2025 All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}