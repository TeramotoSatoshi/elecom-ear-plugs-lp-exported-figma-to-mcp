import { VolumeX, Scale, Package, BadgeDollarSign } from "lucide-react";
import imgHcslEp01Wh391 from "figma:asset/7f80f1544dca9d9ced29a894f7bfcaf3243e97b1.png";

const features = [
  {
    title: "高遮音性能",
    icon: VolumeX
  },
  {
    title: "片耳1gの軽量設計",
    icon: Scale
  },
  {
    title: "スライド式ケース",
    icon: Package
  },
  {
    title: "低価格",
    icon: BadgeDollarSign
  }
];

export function Features() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#278cc5] mb-4 tracking-wider">
            FEATURES
          </h2>
          <p className="text-xl lg:text-2xl text-[#278cc5] tracking-widest">
            製品の特徴
          </p>
        </div>

        {/* Product Detail Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Product Image */}
          <div className="order-2 lg:order-1">
            <div className="bg-gray-50 rounded-3xl p-8">
              <img 
                src={imgHcslEp01Wh391}
                alt="HCSL-EP01 Product Detail"
                className="w-full h-auto"
                loading="lazy"
              />
            </div>
          </div>

          {/* Feature Description */}
          <div className="order-1 lg:order-2 text-center lg:text-left space-y-8">
            <h3 className="text-2xl lg:text-3xl font-bold text-black leading-tight">
              耳にフィットする、<br />
              新しい"音のコントロール"
            </h3>
            
            <div className="text-lg text-black leading-relaxed space-y-4">
              <p>独自のD字形状が耳のくぼみに沿ってフィット。</p>
              <p>さらに高い遮音性能で、騒がしい環境に静けさを。</p>
              <p>片耳わずか1gの軽量設計だから、</p>
              <p>装着していることを忘れて自然に使えます。</p>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div 
                key={index}
                className="text-center p-8 border border-gray-300 hover:shadow-lg transition-shadow duration-200 rounded-[10px]"
              >
                <div className="w-32 h-32 mx-auto mb-6 bg-gray-200 rounded-full flex items-center justify-center">
                  <IconComponent 
                    strokeWidth={2} 
                    size={48} 
                    className="text-[#278cc5] md:w-8 md:h-8 lg:w-12 lg:h-12" 
                  />
                </div>
                <h3 className="text-2xl font-bold text-gray-600 leading-tight tracking-wider">
                  {feature.title}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}