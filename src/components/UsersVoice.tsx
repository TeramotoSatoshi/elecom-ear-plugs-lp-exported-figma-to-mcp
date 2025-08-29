import { useState } from 'react';

// 9 actual user voice objects
const voices = [
  {
    id: "voice-1",
    title: "耳が疲れないライブ体験",
    description: "大好きなライブに行くと、いつも耳が痛くなって翌日まで響いていました。これを使うようになってから、音楽はしっかり聞こえるのに耳への負担が全然違います。ライブがもっと楽しめるようになりました。"
  },
  {
    id: "voice-2", 
    title: "雑音をカットして集中力アップ",
    description: "通勤中やカフェでの作業時に使っています。周りの騒音はしっかりカットしてくれるのに、必要な音（アナウンスや話しかけられた声）は聞こえるので安心です。仕事の効率が格段に上がりました。"
  },
  {
    id: "voice-3",
    title: "軽くて一日中快適",
    description: "片耳1gという軽さが本当にすごいです。朝つけて夜まで使っても全く疲れません。耳の形にフィットするので、寝返りをうっても外れることがなく、ぐっすり眠れます。"
  },
  {
    id: "voice-4",
    title: "コスパ最高の遮音性能",
    description: "他社の高価な耳栓と比べても遮音性能は全く劣りません。むしろこの価格でこの性能は驚きです。ケースもスライド式で持ち運びが便利で、毎日持ち歩いています。"
  },
  {
    id: "voice-5",
    title: "瞑想時間がより深くなった",
    description: "瞑想やヨガの時間に使用しています。外の雑音に気を取られることなく、深いリラクゼーション状態に入れるようになりました。集中力が続くので、瞑想の質が向上しました。"
  },
  {
    id: "voice-6",
    title: "勉強に集中できる環境作り",
    description: "図書館や自宅での勉強時に愛用しています。家族の生活音や外の工事音も気にならなくなり、長時間の集中が可能になりました。受験勉強の必需品です。"
  },
  {
    id: "voice-7",
    title: "睡眠の質が劇的に改善",
    description: "隣人の騒音や早朝の交通音で何度も目が覚めていましたが、これを使うようになって朝まで熟睡できるようになりました。翌日の体調も良く、生活の質が向上しました。"
  },
  {
    id: "voice-8",
    title: "出張先でも安眠サポート",
    description: "仕事の出張が多く、ホテルでの睡眠に悩んでいました。このケースは小さくて荷物にならないし、どんな環境でも静かな空間を作れます。出張の疲れが全然違います。"
  },
  {
    id: "voice-9",
    title: "長時間装着でも快適",
    description: "工場で働いているため、8時間以上装着することもありますが、全く痛くなりません。D字形状が本当に耳にフィットして、装着していることを忘れるほど自然です。安全性も確保できて安心です。"
  }
];

export function UsersVoice() {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Calculate how many positions we can slide to
  // Desktop shows 3 cards, so from 9 cards we have 7 positions (0, 1, 2, 3, 4, 5, 6)
  const maxIndex = voices.length - 3;
  
  const nextSlide = () => {
    setCurrentIndex(prev => prev >= maxIndex ? 0 : prev + 1);
  };
  
  const prevSlide = () => {
    setCurrentIndex(prev => prev <= 0 ? maxIndex : prev - 1);
  };
  
  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-black mb-4 tracking-wider">
            USERS VOICE
          </h2>
          <p className="text-xl lg:text-2xl text-black tracking-wider">
            ユーザーの声
          </p>
        </div>

        {/* Slider Container */}
        <div className="relative overflow-hidden">
          {/* Slider Track */}
          <div 
            className="flex transition-transform duration-300 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / 3)}%)`,
            }}
          >
            {voices.map((voice, index) => (
              <div 
                key={voice.id}
                className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-4"
              >
                <div className="bg-white rounded-[20px] border border-gray-300 shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden h-80">
                  {/* Header with colored background */}
                  <div className="bg-[#58595a] text-white p-6 text-center">
                    <h3 className="font-bold tracking-wide" style={{fontSize: '18px'}}>
                      {voice.title}
                    </h3>
                  </div>
                  
                  {/* Content with actual description */}
                  <div className="p-6 h-full overflow-y-auto">
                    <p className="text-black" style={{fontSize: '16px', lineHeight: '1.6'}}>
                      {voice.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button 
            onClick={prevSlide}
            className="absolute -left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-2 md:p-3 rounded-full shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#278cc5] z-20"
            aria-label="前のスライド"
          >
            <svg className="w-4 h-4 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute -right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-2 md:p-3 rounded-full shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#278cc5] z-20"
            aria-label="次のスライド"
          >
            <svg className="w-4 h-4 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center mt-8 space-x-4">
          {Array.from({ length: maxIndex + 1 }, (_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#278cc5] ${
                index === currentIndex 
                  ? 'bg-[#278cc5] scale-125' 
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`スライド ${index + 1} に移動`}
            />
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <button className="bg-black text-white px-12 py-4 rounded-full text-lg font-bold hover:bg-gray-800 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2">
            今すぐ購入する
          </button>
        </div>
      </div>
    </section>
  );
}