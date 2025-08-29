import { useState } from 'react';

const faqs = [
  {
    question: "耳栓の装着方法を教えてください",
    answer: "独自のD字形状により、耳のくぼみに沿って自然にフィットします。軽く押し込むだけで装着完了です。無理に押し込む必要はありません。"
  },
  {
    question: "どのくらいの遮音効果がありますか？",
    answer: "高遮音性能により、周囲の騒音を大幅にカットします。ただし、必要な音（アナウンスや会話など）は聞こえるよう設計されています。"
  },
  {
    question: "長時間の使用でも痛くなりませんか？",
    answer: "片耳わずか1gの軽量設計で、長時間装着していても疲れにくい構造です。柔らかい素材を使用しているため、耳への負担を最小限に抑えています。"
  },
  {
    question: "ケースは付属していますか？",
    answer: "はい。スライド式ケースが付属しており、1秒で取り出せる便利な設計になっています。持ち運びも簡単です。"
  },
  {
    question: "お手入れ方法を教えてください",
    answer: "中性洗剤を薄めた水で軽く洗い、よく乾燥させてからご使用ください。アルコール系の洗剤は避けてください。"
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-black mb-4 tracking-wider">
            FAQ
          </h2>
          <p className="text-xl lg:text-2xl text-black tracking-wider">
            よくあるご質問
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-white rounded-lg border border-gray-200 overflow-hidden"
            >
              <button
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 focus:outline-none focus:bg-gray-50 transition-colors duration-200"
                onClick={() => toggleAccordion(index)}
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <span className="font-semibold text-black pr-4">
                  {faq.question}
                </span>
                <svg 
                  className={`w-5 h-5 text-gray-500 transition-transform duration-200 flex-shrink-0 ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {openIndex === index && (
                <div 
                  id={`faq-answer-${index}`}
                  className="px-6 pb-4 text-gray-700 leading-relaxed"
                >
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}