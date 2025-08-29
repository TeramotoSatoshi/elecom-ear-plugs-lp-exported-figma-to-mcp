import { useState } from 'react';
import imgAPhotographCapturesAYoungWomanWithLightTo1 from "figma:asset/f2e0e845d3588d725172780402309eb545acff48.png";
import svgPaths from "../imports/svg-6gtggy2laj";

const useCases = [
  {
    id: 'sleep',
    title: 'SLEEP',
    subtitle: '騒音ゼロの安眠サポート',
    description: '独自形状が耳にフィットし、寝返りをしても外れにくい設計。深夜の生活音や外の騒音を遮り、朝までぐっすり眠れます。',
    image: imgAPhotographCapturesAYoungWomanWithLightTo1
  },
  {
    id: 'work',
    title: 'WORK',
    subtitle: '集中力アップ',
    description: 'オフィスや在宅ワークでの集中力向上。必要な音は聞こえるまま、雑音だけをカットします。',
    image: imgAPhotographCapturesAYoungWomanWithLightTo1
  },
  {
    id: 'live',
    title: 'LIVE',
    subtitle: '耳の負担を減らす',
    description: 'ライブやコンサートで音楽を楽しみながら、耳への負担を軽減。音質は保ったまま安全な音量に。',
    image: imgAPhotographCapturesAYoungWomanWithLightTo1
  },
  {
    id: 'meditation',
    title: 'MEDITATION',
    subtitle: '雑音に邪魔されないリラックス',
    description: '瞑想やヨガの時間に。周囲の雑音をシャットアウトして、深いリラクゼーション状態へ。',
    image: imgAPhotographCapturesAYoungWomanWithLightTo1
  }
];

export function UseCase() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % useCases.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + useCases.length) % useCases.length);
  };

  const currentCase = useCases[currentSlide];

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#278cc5] mb-4 tracking-wider">
            USE CASE
          </h2>
          <p className="text-xl lg:text-2xl text-[#278cc5] tracking-widest">
            使用シーン
          </p>
        </div>

        {/* Main Slide */}
        <div className="relative">
          <div 
            id="usecase-carousel"
            className="slide relative h-[500px] lg:h-[600px] w-screen left-1/2 -translate-x-1/2 rounded-none overflow-visible bg-cover bg-center"
            style={{ 
              backgroundImage: `url('${currentCase.image}')`,
              borderRadius: '0',
              overflow: 'visible'
            }}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40" />
            
            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-center items-center text-white text-center p-8">
              <h3 className="text-5xl lg:text-6xl font-bold mb-8 tracking-wider">
                {currentCase.title}
              </h3>
              
              <div className="max-w-2xl space-y-6">
                <h4 className="text-2xl lg:text-3xl font-bold">
                  {currentCase.subtitle}
                </h4>
                <p className="text-lg lg:text-xl leading-relaxed">
                  {currentCase.description}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button 
            onClick={prevSlide}
            className="absolute -left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 md:p-3 rounded-none transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white/50 z-20"
            style={{ borderRadius: '0' }}
            aria-label="前のスライド"
          >
            <svg className="w-4 h-4 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute -right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 md:p-3 rounded-none transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white/50 z-20"
            style={{ borderRadius: '0' }}
            aria-label="次のスライド"
          >
            <svg className="w-4 h-4 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Slider Indicators */}
        <div className="flex justify-center mt-8 space-x-8">
          {useCases.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-none transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#278cc5] ${
                index === currentSlide 
                  ? 'w-16 bg-[#278cc5]' 
                  : 'w-8 bg-gray-300 hover:bg-gray-400'
              }`}
              style={{ borderRadius: '0' }}
              aria-label={`スライド ${index + 1} に移動`}
            />
          ))}
        </div>
      </div>

      {/* High specificity CSS fallback */}
      <style jsx>{`
        #usecase-carousel,
        #usecase-carousel .slide,
        #usecase-carousel .slide img,
        #usecase-carousel .slide picture,
        #usecase-carousel .slide video {
          border-radius: 0 !important;
        }

        #usecase-carousel,
        #usecase-carousel .slide,
        #usecase-carousel .slide > * {
          overflow: visible !important;
        }
      `}</style>
    </section>
  );
}