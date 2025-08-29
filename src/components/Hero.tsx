import imgChatGptImage20258110212562 from "figma:asset/409a61aff1194dfbc0b10a7a1027894d21d6b65c.png";
import imgHcslEp01Be44Transparent1 from "figma:asset/054e34dd631b755b660698a5146ea967626c9abf.png";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${imgChatGptImage20258110212562}')` }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/40" />

      {/* Content Container */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-8 text-center lg:text-left">
            <h1 className="md:text-6xl lg:text-7xl font-semibold text-black leading-tight text-[125px] font-[Inter]">
              音を<br />支配する
            </h1>
            
            <p className="md:text-xl lg:text-2xl text-black leading-relaxed max-w-2xl text-[18px]">
              仕事もトレーニングも、最高のパフォーマンスを。<br />
              次世代フィルターと音量コントロール機能で、必要な音だけを残し、集中力を解き放つ。
            </p>

            <div className="pt-4">
              <button className="w-full bg-black text-white px-16 py-6 text-xl font-bold hover:bg-white hover:text-black transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2">
                今すぐチェック
              </button>
            </div>
          </div>

          {/* Product Image */}
          <div className="relative">
            <div className="transform rotate-12 lg:rotate-24">
              <img 
                src={imgHcslEp01Be44Transparent1}
                alt="HCSL-EP01 Earplug Product"
                className="w-full max-w-md mx-auto drop-shadow-2xl"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}