import svgPaths from "./svg-y08052nw0s";
import imgADigitalImageShowcasesABackgroundWithAClea2 from "figma:asset/5a603f57ecb39f6284003ff7279ec97bc8d6baa2.png";
import imgChatGptImage20258110212561 from "figma:asset/6929835d2c9a2335cb9a3e6d71956ee9045fdce5.png";
import imgAPhotographCapturesAYoungWomanWithLightTo1 from "figma:asset/f2e0e845d3588d725172780402309eb545acff48.png";
import imgHcslEp01Wh391 from "figma:asset/7f80f1544dca9d9ced29a894f7bfcaf3243e97b1.png";
import imgChatGptImage20258110212562 from "figma:asset/409a61aff1194dfbc0b10a7a1027894d21d6b65c.png";
import imgHcslEp01Be44Transparent1 from "figma:asset/054e34dd631b755b660698a5146ea967626c9abf.png";
import imgRectangle from "figma:asset/5ad1887464a180deb378734157d8c73615c1aff9.png";

function Group95() {
  return (
    <div className="[grid-area:1_/_1] font-['Zen_Kaku_Gothic_Antique:Medium',_sans-serif] grid-cols-[max-content] grid-rows-[max-content] inline-grid mt-0 not-italic place-items-start relative text-[#231815] text-center text-nowrap" style={{ marginLeft: "calc(50% - 115px)" }}>
      <div className="[grid-area:1_/_1] ml-[115.5px] mt-0 relative text-[60px] tracking-[1.8px] translate-x-[-50%]">
        <p className="leading-[90px] text-nowrap whitespace-pre">FAQ</p>
      </div>
      <div className="[grid-area:1_/_1] ml-[115px] mt-[90px] relative text-[32px] tracking-[0.96px] translate-x-[-50%]">
        <p className="leading-[90px] text-nowrap whitespace-pre">よくあるご質問</p>
      </div>
    </div>
  );
}

function ChevronUp() {
  return (
    <div className="relative shrink-0 size-5" data-name="Chevron up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Chevron up">
          <path d="M15 12.5L10 7.5L5 12.5" id="Icon" stroke="var(--stroke-0, #1E1E1E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function AccordionTitle() {
  return (
    <div className="content-stretch flex gap-2 items-center justify-start relative shrink-0 w-full" data-name="Accordion Title">
      <div className="basis-0 font-['Inter:Semi_Bold',_sans-serif] font-semibold grow leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">
        <p className="leading-[1.4]">Title</p>
      </div>
      <ChevronUp />
    </div>
  );
}

function AccordionContent() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Accordion Content">
      <div className="basis-0 flex flex-col font-['Inter:Regular',_sans-serif] font-normal grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">
        <p className="leading-[1.4]">Answer the frequently asked question in a simple sentence, a longish paragraph, or even in a list.</p>
      </div>
    </div>
  );
}

function AccordionItem() {
  return (
    <div className="bg-[#ffffff] relative rounded-lg shrink-0 w-full" data-name="Accordion Item">
      <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-lg" />
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-[16px] relative w-full">
          <AccordionTitle />
          <AccordionContent />
        </div>
      </div>
    </div>
  );
}

function ChevronDown() {
  return (
    <div className="relative shrink-0 size-5" data-name="Chevron down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Chevron up">
          <path d="M15 12.5L10 7.5L5 12.5" id="Icon" stroke="var(--stroke-0, #1E1E1E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function AccordionTitle1() {
  return (
    <div className="basis-0 content-stretch flex gap-2 grow items-center justify-start min-h-px min-w-px relative shrink-0" data-name="Accordion Title">
      <div className="basis-0 font-['Inter:Semi_Bold',_sans-serif] font-semibold grow leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">
        <p className="leading-[1.4]">Title</p>
      </div>
      <ChevronDown />
    </div>
  );
}

function AccordionItem1() {
  return (
    <div className="bg-neutral-100 relative rounded-lg shrink-0 w-full" data-name="Accordion Item">
      <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-lg" />
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex items-center justify-start p-[16px] relative w-full">
          <AccordionTitle1 />
        </div>
      </div>
    </div>
  );
}

function Accordion() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex flex-col gap-4 h-[376px] items-start justify-start ml-0 mt-[243px] relative w-[1004px]" data-name="Accordion">
      <AccordionItem />
      {[...Array(4).keys()].map((_, i) => (
        <AccordionItem1 key={i} />
      ))}
    </div>
  );
}

function Group192() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <Group95 />
      <Accordion />
    </div>
  );
}

function Frame223() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-2.5 items-start justify-start left-0 overflow-clip px-[362px] py-[89px] top-[4829px] w-[1728px]">
      <Group192 />
    </div>
  );
}

function Group96() {
  return (
    <div className="font-['Zen_Kaku_Gothic_Antique:Medium',_sans-serif] grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] not-italic place-items-start relative shrink-0 text-[#231815] text-center">
      <div className="[grid-area:1_/_1] ml-[202px] mt-0 relative text-[60px] text-nowrap tracking-[3px] translate-x-[-50%]">
        <p className="leading-[90px] whitespace-pre">USERS VOICE</p>
      </div>
      <div className="[grid-area:1_/_1] ml-[202px] mt-[90px] relative text-[32px] tracking-[0.96px] translate-x-[-50%] w-[404px]">
        <p className="leading-[90px]">ユーザーの声</p>
      </div>
    </div>
  );
}

function Frame196() {
  return (
    <div className="bg-[#ffffff] box-border content-stretch flex gap-2.5 h-[326px] items-center justify-center overflow-clip px-[496px] py-[81px] relative shrink-0 w-[1728px]">
      <Group96 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="[grid-area:1_/_1] bg-[#ffffff] h-[469px] ml-0 mt-0 relative rounded-[50px] w-[529px]">
      <div className="h-[469px] overflow-clip relative w-[529px]">
        <div className="absolute font-['Zen_Kaku_Gothic_Antique:Medium',_sans-serif] inset-[31.56%_4.35%_31.44%_5.29%] leading-[40px] not-italic text-[#000000] text-[21px] tracking-[0.63px]">
          <p className="mb-0">大好きなライブに行くと、いつも翌日は耳がジンジンしていました。</p>
          <p className="mb-0">この耳栓を使ってからは、大音量でも音がクリアで臨場感もそのまま。</p>
          <p className="mb-0">MCの声もちゃんと聞こえるのが嬉しいです。</p>
          <p>耳の負担が減って、思いきり音楽を楽しめるようになりました。</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none rounded-[50px]" />
    </div>
  );
}

function Frame14() {
  return (
    <div className="[grid-area:1_/_1] bg-[#58595a] h-[129px] ml-0 mt-0 relative rounded-tl-[50px] rounded-tr-[50px] w-[529px]">
      <div className="h-[129px] overflow-clip relative w-[529px]">
        <div className="absolute bg-[rgba(217,217,217,0)] h-[85.936px] left-[52px] rounded-[20px] translate-y-[-50%] w-[426px]" style={{ top: "calc(50% + 0.468px)" }}>
          <div aria-hidden="true" className="absolute border-4 border-[#fffbfa] border-solid inset-0 pointer-events-none rounded-[20px]" />
        </div>
        <div className="absolute bg-[#58595a] h-[111px] left-[62.09px] top-[9px] w-[404.7px]" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none rounded-tl-[50px] rounded-tr-[50px]" />
    </div>
  );
}

function Group44() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <Frame13 />
      <Frame14 />
      <div className="[grid-area:1_/_1] font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] leading-[0] ml-[261.5px] mt-[43px] not-italic relative text-[#ffffff] text-[24px] text-center tracking-[0.72px] translate-x-[-50%] w-[337px]">
        <p className="leading-[40px]">耳が疲れないライブ体験</p>
      </div>
    </div>
  );
}

function Frame15() {
  return (
    <div className="[grid-area:1_/_1] bg-[#ffffff] h-[469px] ml-0 mt-0 relative rounded-[50px] w-[529px]">
      <div className="h-[469px] overflow-clip relative w-[529px]">
        <div className="absolute font-['Zen_Kaku_Gothic_Antique:Medium',_sans-serif] inset-[31.56%_4.35%_31.44%_5.29%] leading-[40px] not-italic text-[#000000] text-[21px] tracking-[0.63px]">
          <p className="mb-0">通勤中やカフェでの作業時、雑音が気にならなくなりました。</p>
          <p className="mb-0">アナウンスや会話ははっきり聞こえるのに、うるさい音だけが抑えられます。</p>
          <p className="mb-0">集中力が上がって、仕事もはかどります。</p>
          <p>もう手放せない日常アイテムです。</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none rounded-[50px]" />
    </div>
  );
}

function Frame16() {
  return (
    <div className="[grid-area:1_/_1] bg-[#58595a] h-[129px] ml-0 mt-0 relative rounded-tl-[50px] rounded-tr-[50px] w-[529px]">
      <div className="h-[129px] overflow-clip relative w-[529px]">
        <div className="absolute bg-[rgba(217,217,217,0)] h-[85.936px] left-[52px] rounded-[20px] translate-y-[-50%] w-[426px]" style={{ top: "calc(50% + 0.468px)" }}>
          <div aria-hidden="true" className="absolute border-4 border-[#fffbfa] border-solid inset-0 pointer-events-none rounded-[20px]" />
        </div>
        <div className="absolute bg-[#58595a] h-[111px] left-[62.09px] top-[9px] w-[404.7px]" />
        <div className="absolute font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] leading-[0] left-[265px] not-italic text-[#ffffff] text-[24px] text-center top-[45px] tracking-[0.72px] translate-x-[-50%] w-[370px]">
          <p className="leading-[40px]">雑音をカットして集中力アップ</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none rounded-tl-[50px] rounded-tr-[50px]" />
    </div>
  );
}

function Group45() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <Frame15 />
      <Frame16 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="[grid-area:1_/_1] bg-[#ffffff] h-[469px] ml-0 mt-0 relative rounded-[50px] w-[529px]">
      <div className="h-[469px] overflow-clip relative w-[529px]">
        <div className="absolute font-['Zen_Kaku_Gothic_Antique:Medium',_sans-serif] inset-[31.56%_4.35%_31.44%_5.29%] leading-[40px] not-italic text-[#000000] text-[21px] tracking-[0.63px]">
          <p className="mb-0">瞑想の時間に周りの雑音が入り込むのが悩みでした。</p>
          <p className="mb-0">この耳栓を使うと、低い雑音がスッと消えて呼吸に集中できます。</p>
          <p className="mb-0">先生の声もちゃんと聞こえるので安心。</p>
          <p>深いリラックス状態に入りやすくなりました。</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none rounded-[50px]" />
    </div>
  );
}

function Frame18() {
  return (
    <div className="[grid-area:1_/_1] bg-[#58595a] h-[129px] ml-0 mt-0 relative rounded-tl-[50px] rounded-tr-[50px] w-[529px]">
      <div className="h-[129px] overflow-clip relative w-[529px]">
        <div className="absolute bg-[rgba(217,217,217,0)] h-[85.936px] left-[52px] rounded-[20px] translate-y-[-50%] w-[426px]" style={{ top: "calc(50% + 0.468px)" }}>
          <div aria-hidden="true" className="absolute border-4 border-[#fffbfa] border-solid inset-0 pointer-events-none rounded-[20px]" />
        </div>
        <div className="absolute bg-[#58595a] h-[111px] left-[62.09px] top-[9px] w-[404.7px]" />
        <div className="absolute font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] leading-[0] left-[265px] not-italic text-[#ffffff] text-[24px] text-center top-[45px] tracking-[0.72px] translate-x-[-50%] w-[370px]">
          <p className="leading-[40px]">雑音に邪魔されない瞑想時間</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none rounded-tl-[50px] rounded-tr-[50px]" />
    </div>
  );
}

function Group46() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <Frame17 />
      <Frame18 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="[grid-area:1_/_1] bg-[#ffffff] h-[469px] ml-0 mt-0 relative rounded-[50px] w-[529px]">
      <div className="h-[469px] overflow-clip relative w-[529px]">
        <div className="absolute font-['Zen_Kaku_Gothic_Antique:Medium',_sans-serif] inset-[31.56%_4.35%_31.44%_5.29%] leading-[40px] not-italic text-[#000000] text-[21px] tracking-[0.63px]">
          <p className="mb-0">飛行機での移動がとても快適になりました。</p>
          <p className="mb-0">エンジン音が軽減されて、会話も聞き取りやすい。</p>
          <p className="mb-0">長時間の移動でも耳が疲れません。</p>
          <p>旅の時間がよりリラックスできるひとときになりました。</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none rounded-[50px]" />
    </div>
  );
}

function Frame20() {
  return (
    <div className="[grid-area:1_/_1] bg-[#58595a] h-[129px] ml-0 mt-0 relative rounded-tl-[50px] rounded-tr-[50px] w-[529px]">
      <div className="h-[129px] overflow-clip relative w-[529px]">
        <div className="absolute bg-[rgba(217,217,217,0)] h-[85.936px] left-[52px] rounded-[20px] translate-y-[-50%] w-[426px]" style={{ top: "calc(50% + 0.468px)" }}>
          <div aria-hidden="true" className="absolute border-4 border-[#fffbfa] border-solid inset-0 pointer-events-none rounded-[20px]" />
        </div>
        <div className="absolute bg-[#58595a] h-[111px] left-[62.09px] top-[9px] w-[404.7px]" />
        <div className="absolute font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] leading-[0] left-[265px] not-italic text-[#ffffff] text-[24px] text-center top-[45px] tracking-[0.72px] translate-x-[-50%] w-[370px]">
          <p className="leading-[40px]">移動中も会話がクリア</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none rounded-tl-[50px] rounded-tr-[50px]" />
    </div>
  );
}

function Group47() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <Frame19 />
      <Frame20 />
    </div>
  );
}

function Frame21() {
  return (
    <div className="[grid-area:1_/_1] bg-[#ffffff] h-[469px] ml-0 mt-0 relative rounded-[50px] w-[529px]">
      <div className="h-[469px] overflow-clip relative w-[529px]">
        <div className="absolute font-['Zen_Kaku_Gothic_Antique:Medium',_sans-serif] inset-[31.56%_4.35%_31.44%_5.29%] leading-[40px] not-italic text-[#000000] text-[21px] tracking-[0.63px]">
          <p className="mb-0">工場の大きな機械音に囲まれて働いていますが、耳の疲れが全然違います。</p>
          <p className="mb-0">必要な指示や会話は聞こえるので作業に支障なし。</p>
          <p>長時間でもつけ心地が軽く、快適に仕事ができます。</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none rounded-[50px]" />
    </div>
  );
}

function Frame22() {
  return (
    <div className="[grid-area:1_/_1] bg-[#58595a] h-[129px] ml-0 mt-0 relative rounded-tl-[50px] rounded-tr-[50px] w-[529px]">
      <div className="h-[129px] overflow-clip relative w-[529px]">
        <div className="absolute bg-[rgba(217,217,217,0)] h-[85.936px] left-[52px] rounded-[20px] translate-y-[-50%] w-[426px]" style={{ top: "calc(50% + 0.468px)" }}>
          <div aria-hidden="true" className="absolute border-4 border-[#fffbfa] border-solid inset-0 pointer-events-none rounded-[20px]" />
        </div>
        <div className="absolute bg-[#58595a] h-[111px] left-[62.09px] top-[9px] w-[404.7px]" />
        <div className="absolute font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] leading-[0] left-[265px] not-italic text-[#ffffff] text-[24px] text-center top-[45px] tracking-[0.72px] translate-x-[-50%] w-[370px]">
          <p className="leading-[40px]">作業効率を落とさず耳を守る</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none rounded-tl-[50px] rounded-tr-[50px]" />
    </div>
  );
}

function Group48() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <Frame21 />
      <Frame22 />
    </div>
  );
}

function Frame23() {
  return (
    <div className="[grid-area:1_/_1] bg-[#ffffff] h-[469px] ml-0 mt-0 relative rounded-[50px] w-[529px]">
      <div className="h-[469px] overflow-clip relative w-[529px]">
        <div className="absolute font-['Zen_Kaku_Gothic_Antique:Medium',_sans-serif] inset-[31.56%_4.35%_31.44%_5.29%] leading-[40px] not-italic text-[#000000] text-[21px] tracking-[0.63px]">
          <p className="mb-0">オープンスペースの雑音で集中できなかったのが嘘のようです。</p>
          <p className="mb-0">同僚の声や電話の音はちゃんと聞こえるのに、不要な音だけカット。</p>
          <p>仕事の効率がかなり上がりました。</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none rounded-[50px]" />
    </div>
  );
}

function Frame24() {
  return (
    <div className="[grid-area:1_/_1] bg-[#58595a] h-[129px] ml-0 mt-0 relative rounded-tl-[50px] rounded-tr-[50px] w-[529px]">
      <div className="h-[129px] overflow-clip relative w-[529px]">
        <div className="absolute bg-[rgba(217,217,217,0)] h-[85.936px] left-[52px] rounded-[20px] translate-y-[-50%] w-[426px]" style={{ top: "calc(50% + 0.468px)" }}>
          <div aria-hidden="true" className="absolute border-4 border-[#fffbfa] border-solid inset-0 pointer-events-none rounded-[20px]" />
        </div>
        <div className="absolute bg-[#58595a] h-[111px] left-[62.09px] top-[9px] w-[404.7px]" />
        <div className="absolute font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] leading-[0] left-[264.5px] not-italic text-[#ffffff] text-[24px] text-center top-[45px] tracking-[0.72px] translate-x-[-50%] w-[405px]">
          <p className="leading-[40px]">雑音ストレスを減らして生産性向上</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none rounded-tl-[50px] rounded-tr-[50px]" />
    </div>
  );
}

function Group49() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <Frame23 />
      <Frame24 />
    </div>
  );
}

function Frame25() {
  return (
    <div className="[grid-area:1_/_1] bg-[#ffffff] h-[469px] ml-0 mt-0 relative rounded-[50px] w-[529px]">
      <div className="h-[469px] overflow-clip relative w-[529px]">
        <div className="absolute font-['Zen_Kaku_Gothic_Antique:Medium',_sans-serif] inset-[31.56%_4.35%_31.44%_5.29%] leading-[40px] not-italic text-[#000000] text-[21px] tracking-[0.63px]">
          <p className="mb-0">うちの子は音に敏感で学校生活に疲れていました。</p>
          <p className="mb-0">この耳栓は小さくて目立たず、授業中も遊びの時間も快適。</p>
          <p>必要な声はきちんと聞こえるので安心です。</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none rounded-[50px]" />
    </div>
  );
}

function Frame26() {
  return (
    <div className="[grid-area:1_/_1] bg-[#58595a] h-[129px] ml-0 mt-0 relative rounded-tl-[50px] rounded-tr-[50px] w-[529px]">
      <div className="h-[129px] overflow-clip relative w-[529px]">
        <div className="absolute bg-[rgba(217,217,217,0)] h-[85.936px] left-[52px] rounded-[20px] translate-y-[-50%] w-[426px]" style={{ top: "calc(50% + 0.468px)" }}>
          <div aria-hidden="true" className="absolute border-4 border-[#fffbfa] border-solid inset-0 pointer-events-none rounded-[20px]" />
        </div>
        <div className="absolute bg-[#58595a] h-[111px] left-[62.09px] top-[9px] w-[404.7px]" />
        <div className="absolute font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] leading-[0] left-[264.5px] not-italic text-[#ffffff] text-[24px] text-center top-[45px] tracking-[0.72px] translate-x-[-50%] w-[405px]">
          <p className="leading-[40px]">音に敏感な子どもの味方</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none rounded-tl-[50px] rounded-tr-[50px]" />
    </div>
  );
}

function Group50() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <Frame25 />
      <Frame26 />
    </div>
  );
}

function Frame27() {
  return (
    <div className="[grid-area:1_/_1] bg-[#ffffff] h-[469px] ml-0 mt-0 relative rounded-[50px] w-[529px]">
      <div className="h-[469px] overflow-clip relative w-[529px]">
        <div className="absolute font-['Zen_Kaku_Gothic_Antique:Medium',_sans-serif] inset-[31.56%_4.35%_31.44%_5.29%] leading-[40px] not-italic text-[#000000] text-[21px] tracking-[0.63px]">
          <p className="mb-0">街を歩くときの騒音が減って、ストレスが軽くなりました。</p>
          <p className="mb-0">普段どれだけ耳に負担をかけていたのか実感。</p>
          <p>静かな時間を持てることで気持ちも落ち着きます。</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none rounded-[50px]" />
    </div>
  );
}

function Frame28() {
  return (
    <div className="[grid-area:1_/_1] bg-[#58595a] h-[129px] ml-0 mt-0 relative rounded-tl-[50px] rounded-tr-[50px] w-[529px]">
      <div className="h-[129px] overflow-clip relative w-[529px]">
        <div className="absolute bg-[rgba(217,217,217,0)] h-[85.936px] left-[52px] rounded-[20px] translate-y-[-50%] w-[426px]" style={{ top: "calc(50% + 0.468px)" }}>
          <div aria-hidden="true" className="absolute border-4 border-[#fffbfa] border-solid inset-0 pointer-events-none rounded-[20px]" />
        </div>
        <div className="absolute bg-[#58595a] h-[111px] left-[62.09px] top-[9px] w-[404.7px]" />
        <div className="absolute font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] leading-[0] left-[264.5px] not-italic text-[#ffffff] text-[24px] text-center top-[45px] tracking-[0.72px] translate-x-[-50%] w-[405px]">
          <p className="leading-[40px]">街歩きも静かに快適</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none rounded-tl-[50px] rounded-tr-[50px]" />
    </div>
  );
}

function Group51() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <Frame27 />
      <Frame28 />
    </div>
  );
}

function Frame29() {
  return (
    <div className="[grid-area:1_/_1] bg-[#ffffff] h-[469px] ml-0 mt-0 relative rounded-[50px] w-[529px]">
      <div className="h-[469px] overflow-clip relative w-[529px]">
        <div className="absolute font-['Zen_Kaku_Gothic_Antique:Medium',_sans-serif] inset-[31.56%_4.35%_31.44%_5.29%] leading-[40px] not-italic text-[#000000] text-[21px] tracking-[0.63px]">
          <p className="mb-0">外の車の音や隣の生活音が気になって、なかなか眠れない日が続いていました。</p>
          <p className="mb-0">この耳栓を使うと、騒音がやわらいで安心感が増し、眠りに入りやすくなります。</p>
          <p className="mb-0">朝までぐっすり眠れて、翌朝の目覚めもスッキリ。</p>
          <p>もう手放せない就寝時の相棒です。</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none rounded-[50px]" />
    </div>
  );
}

function Frame30() {
  return (
    <div className="[grid-area:1_/_1] bg-[#58595a] h-[129px] ml-0 mt-0 relative rounded-tl-[50px] rounded-tr-[50px] w-[529px]">
      <div className="h-[129px] overflow-clip relative w-[529px]">
        <div className="absolute bg-[rgba(217,217,217,0)] h-[85.936px] left-[52px] rounded-[20px] translate-y-[-50%] w-[426px]" style={{ top: "calc(50% + 0.468px)" }}>
          <div aria-hidden="true" className="absolute border-4 border-[#fffbfa] border-solid inset-0 pointer-events-none rounded-[20px]" />
        </div>
        <div className="absolute bg-[#58595a] h-[111px] left-[62.09px] top-[9px] w-[404.7px]" />
        <div className="absolute font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] leading-[0] left-[264.5px] not-italic text-[#ffffff] text-[24px] text-center top-[45px] tracking-[0.72px] translate-x-[-50%] w-[405px]">
          <p className="leading-[40px]">静かな夜でぐっすり眠れる</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none rounded-tl-[50px] rounded-tr-[50px]" />
    </div>
  );
}

function Group52() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <Frame29 />
      <Frame30 />
    </div>
  );
}

function Frame197() {
  return (
    <div className="bg-[#ffffff] box-border content-stretch flex gap-9 items-center justify-start leading-[0] overflow-clip px-0 py-[79px] relative shrink-0 w-full">
      <Group44 />
      <Group45 />
      <Group46 />
      <Group47 />
      <Group48 />
      <Group49 />
      <Group50 />
      <Group51 />
      <Group52 />
    </div>
  );
}

function Frame190() {
  return (
    <div className="absolute content-stretch flex flex-col items-start justify-start left-0 top-[3854px] w-[5049px]">
      <Frame196 />
      <Frame197 />
    </div>
  );
}

function UserSVoice() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] not-italic place-items-start relative shrink-0 text-[#278cc5] text-center text-nowrap" data-name="USER`S VOICE_見出し">
      <div className="[grid-area:1_/_1] font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] ml-[165.5px] mt-0 relative text-[60px] tracking-[6px] translate-x-[-50%]">
        <p className="leading-[90px] text-nowrap whitespace-pre">FEATURES</p>
      </div>
      <div className="[grid-area:1_/_1] font-['Zen_Kaku_Gothic_Antique:Medium',_sans-serif] ml-[166px] mt-[90px] relative text-[32px] tracking-[6.4px] translate-x-[-50%]">
        <p className="leading-[90px] text-nowrap whitespace-pre">製品の特徴</p>
      </div>
    </div>
  );
}

function Frame224() {
  return (
    <div className="absolute box-border content-stretch flex gap-2.5 items-start justify-start left-0 overflow-clip px-[694px] py-[27px] top-[-1px] w-[1723px]">
      <UserSVoice />
    </div>
  );
}

function Frame220() {
  return (
    <div className="absolute h-[197px] left-0 overflow-clip top-[269px] w-[337px]">
      <div className="absolute font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] h-[91px] leading-[0] left-[168.5px] not-italic text-[#a6a6a5] text-[36px] text-center top-[60px] tracking-[3.6px] translate-x-[-50%] w-[293px]">
        <p className="leading-[90px]">高遮音性能</p>
      </div>
    </div>
  );
}

function Frame216() {
  return (
    <div className="h-[466px] relative shrink-0 w-[337px]">
      <div className="h-[466px] overflow-clip relative w-[337px]">
        <Frame220 />
        <div className="absolute left-[81px] size-[175px] top-[75px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 175 175">
            <circle cx="87.5" cy="87.5" fill="var(--fill-0, #D9D9D9)" id="Ellipse 8" r="87.5" />
          </svg>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame221() {
  return (
    <div className="absolute h-[197px] left-0 overflow-clip top-[269px] w-[337px]">
      <div className="absolute font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] h-[91px] leading-[60px] left-[168.5px] not-italic text-[#a6a6a5] text-[36px] text-center top-[60px] tracking-[3.6px] translate-x-[-50%] w-[293px]">
        <p className="mb-0">片耳1gの</p>
        <p>軽量設計</p>
      </div>
    </div>
  );
}

function Frame217() {
  return (
    <div className="h-[466px] relative shrink-0 w-[337px]">
      <div className="h-[466px] overflow-clip relative w-[337px]">
        <Frame221 />
        <div className="absolute left-[81px] size-[175px] top-[75px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 175 175">
            <circle cx="87.5" cy="87.5" fill="var(--fill-0, #D9D9D9)" id="Ellipse 8" r="87.5" />
          </svg>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame222() {
  return (
    <div className="absolute h-[197px] left-0 overflow-clip top-[269px] w-[337px]">
      <div className="absolute font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] h-[91px] leading-[60px] left-[168.5px] not-italic text-[#a6a6a5] text-[36px] text-center top-[60px] tracking-[3.6px] translate-x-[-50%] w-[293px]">
        <p className="mb-0">スライド式</p>
        <p>ケース月</p>
      </div>
    </div>
  );
}

function Frame218() {
  return (
    <div className="h-[466px] relative shrink-0 w-[337px]">
      <div className="h-[466px] overflow-clip relative w-[337px]">
        <Frame222 />
        <div className="absolute left-[81px] size-[175px] top-[75px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 175 175">
            <circle cx="87.5" cy="87.5" fill="var(--fill-0, #D9D9D9)" id="Ellipse 8" r="87.5" />
          </svg>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame231() {
  return (
    <div className="absolute h-[197px] left-0 overflow-clip top-[269px] w-[337px]">
      <div className="absolute font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] h-[91px] leading-[0] left-[168.5px] not-italic text-[#a6a6a5] text-[36px] text-center top-[60px] tracking-[3.6px] translate-x-[-50%] w-[293px]">
        <p className="leading-[60px]">低価格</p>
      </div>
    </div>
  );
}

function Frame219() {
  return (
    <div className="h-[466px] relative shrink-0 w-[337px]">
      <div className="h-[466px] overflow-clip relative w-[337px]">
        <Frame231 />
        <div className="absolute left-[81px] size-[175px] top-[75px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 175 175">
            <circle cx="87.5" cy="87.5" fill="var(--fill-0, #D9D9D9)" id="Ellipse 8" r="87.5" />
          </svg>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame225() {
  return (
    <div className="absolute box-border content-stretch flex gap-8 h-[600px] items-center justify-start left-0 overflow-clip px-[141px] py-9 top-[274px]">
      <Frame216 />
      <Frame217 />
      <Frame218 />
      <Frame219 />
    </div>
  );
}

function Frame230() {
  return (
    <div className="absolute h-[876px] left-0 overflow-clip top-[-1px] w-[1728px]">
      <Frame224 />
      <Frame225 />
    </div>
  );
}

function Component() {
  return (
    <div className="absolute content-stretch flex flex-col gap-2.5 items-start justify-start left-0 overflow-clip top-[2981px] w-[1728px]" data-name="リカバリーウェアの効果">
      <div className="bg-center bg-cover bg-no-repeat h-[875px] shrink-0 w-full" data-name="A_digital_image_showcases_a_background_with_a_clea 2" style={{ backgroundImage: `url('${imgADigitalImageShowcasesABackgroundWithAClea2}')` }} />
      <Frame230 />
    </div>
  );
}

function Frame185() {
  return <div className="absolute h-[803px] left-0 top-0 w-[1728px]" />;
}

function Frame186() {
  return (
    <div className="absolute h-[218px] left-0 overflow-clip top-[807px] w-[1728px]">
      <div className="absolute bg-[#000000] h-28 left-[109px] rounded-[90px] top-[46px] w-[568px]" />
      <div className="absolute font-['Orbitron:Bold',_'Noto_Sans_JP:Bold',_sans-serif] font-bold leading-[0] left-[225px] text-[#ffffff] text-[48px] text-nowrap top-[76px]">
        <p className="leading-[1.1] whitespace-pre">今すぐ購入する</p>
      </div>
    </div>
  );
}

function Frame182() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.44)] h-[1025px] left-0 overflow-clip top-0 w-[1728px]">
      <Frame185 />
      <Frame186 />
    </div>
  );
}

function Component1Img() {
  return (
    <div className="absolute bg-gradient-to-b content-stretch flex from-[#fffbfa] from-[13.462%] gap-2.5 items-center justify-start left-0 overflow-clip to-[#fbf2eb] to-[84.615%] top-[5648px]" data-name="キービジュアル1_img">
      <div className="bg-center bg-cover bg-no-repeat shrink-0 size-[1749px]" data-name="ChatGPT Image 2025年8月11日 02_12_56 1" style={{ backgroundImage: `url('${imgChatGptImage20258110212561}')` }} />
      <Frame182 />
      <div className="absolute font-['Orbitron:SemiBold',_'Noto_Sans_JP:Bold',_sans-serif] font-semibold h-[282px] leading-[1.1] left-[118px] text-[#000000] text-[139px] top-[217px] w-[1487px]">
        <p className="mb-0">その静けさは、</p>
        <p>あなたの新しい日常へ</p>
      </div>
      <div className="absolute font-['Orbitron:Regular',_'Noto_Sans_JP:Regular',_sans-serif] font-normal h-[131px] leading-[0] left-[118px] text-[#000000] text-[43px] top-[587px] w-[1261px]">
        <p className="leading-[1.1]">1秒で取り出せて、すぐに使える。自由な音のコントロールを。</p>
      </div>
    </div>
  );
}

function Group184() {
  return (
    <div className="absolute contents leading-[0] left-1/2 not-italic text-[#278cc5] text-center text-nowrap top-[-1px] translate-x-[-50%]">
      <div className="absolute font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] left-1/2 text-[60px] top-[-1px] tracking-[6px] translate-x-[-50%]">
        <p className="leading-[90px] text-nowrap whitespace-pre">USE CASE</p>
      </div>
      <div className="absolute font-['Zen_Kaku_Gothic_Antique:Medium',_sans-serif] text-[32px] top-[89px] tracking-[6.4px] translate-x-[-50%]" style={{ left: "calc(50% + 1px)" }}>
        <p className="leading-[90px] text-nowrap whitespace-pre">使用シーン</p>
      </div>
    </div>
  );
}

function Frame227() {
  return (
    <div className="h-[219px] overflow-clip relative shrink-0 w-full">
      <Group184 />
    </div>
  );
}

function Group24() {
  return (
    <div className="absolute contents left-[-1121px] top-[-1331px]">
      <div className="absolute h-[2350.73px] left-[-1121px] top-[-1331px] w-[4166px]" data-name="HCR-BD01GY_47 2" />
    </div>
  );
}

function Group97() {
  return (
    <div className="absolute contents left-[-1121px] top-[-1331px]">
      <Group24 />
    </div>
  );
}

function Frame199() {
  return (
    <div className="absolute h-[130px] left-1/2 overflow-clip top-1/2 translate-x-[-50%] translate-y-[-50%] w-[750px]">
      <div className="absolute flex flex-col font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] h-[130px] justify-center leading-[0] left-[415px] not-italic text-[#ffffff] text-[80px] text-center top-[65px] tracking-[4px] translate-x-[-50%] translate-y-[-50%] w-[750px]">
        <p className="leading-[150px]">SLEEP</p>
      </div>
    </div>
  );
}

function Frame200() {
  return (
    <div className="absolute h-[200px] left-1/2 overflow-clip translate-x-[-50%] translate-y-[-50%] w-[1580px]" style={{ top: "calc(50% + 233px)" }}>
      <div className="absolute flex flex-col font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] h-[200px] justify-center leading-[60px] left-1/2 not-italic text-[#ffffff] text-[0px] text-center top-[100px] tracking-[1.8px] translate-x-[-50%] translate-y-[-50%] w-[1580px]">
        <p className="mb-0 text-[36px]">騒音ゼロの安眠サポート</p>
        <p className="font-['Zen_Kaku_Gothic_Antique:Regular',_sans-serif] mb-0 text-[24px]">独自形状が耳にフィットし、寝返りをしても外れにくい設計。</p>
        <p className="font-['Zen_Kaku_Gothic_Antique:Regular',_sans-serif] text-[24px]">深夜の生活音や外の騒音を遮り、朝までぐっすり眠れます。</p>
      </div>
    </div>
  );
}

function Frame183() {
  return (
    <div className="absolute bg-[rgba(35,24,21,0.17)] h-[710px] left-1/2 overflow-clip top-px translate-x-[-50%] w-[1728px]">
      <Frame199 />
      <Frame200 />
    </div>
  );
}

function Frame228() {
  return (
    <div className="absolute h-[711px] left-0 overflow-clip top-[156px] w-[1728px]">
      <Frame183 />
    </div>
  );
}

function Top3() {
  return (
    <div className="absolute bg-[#fffefe] h-[1020px] left-1/2 overflow-clip top-[-155px] translate-x-[-50%] w-[1728px]" data-name="TOP3">
      <Group97 />
      <div className="absolute h-[1020px] left-0 top-0 w-[1728px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <g id="Rectangle 84"></g>
        </svg>
      </div>
      <div className="absolute bg-center bg-cover bg-no-repeat h-[1152px] left-0 top-[-113px] w-[1728px]" data-name="A_photograph_captures_a_young_woman_with_light_to_ 1" style={{ backgroundImage: `url('${imgAPhotographCapturesAYoungWomanWithLightTo1}')` }} />
      <Frame228 />
    </div>
  );
}

function Component1() {
  return (
    <div className="[grid-area:1_/_1] h-[714px] ml-0 mt-0 overflow-clip relative w-[1728px]" data-name="商品キービジュアル">
      <Top3 />
    </div>
  );
}

function UseCase() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="USE CASE">
      <Component1 />
    </div>
  );
}

function Group74() {
  return (
    <div className="absolute contents inset-[48%_4.63%_46.95%_13.08%]">
      <div className="absolute bg-[#278cc5] inset-[48%_60.04%_46.95%_13.08%]" data-name="長方形 11" />
      <div className="absolute inset-[48%_32.37%_46.95%_40.75%]" data-name="長方形 12">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 465 8">
          <path d="M0 0H464.567V7.72115H0V0Z" fill="var(--fill-0, #ECECEC)" id="é·æ¹å½¢ 12" />
        </svg>
      </div>
      <div className="absolute bg-[#ececec] inset-[48%_4.63%_46.95%_68.49%]" data-name="長方形 13" />
    </div>
  );
}

function Slider() {
  return (
    <div className="absolute contents inset-[37.91%_4.63%_36.86%_4.63%]" data-name="slider">
      <div className="absolute flex inset-[37.91%_93.06%_36.86%_4.63%] items-center justify-center">
        <div className="flex-none h-[38.606px] rotate-[180deg] scale-y-[-100%] w-10">
          <div className="relative size-full" data-name="Vector">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 39">
              <path d={svgPaths.p9b1d500} fill="var(--fill-0, #ECECEC)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute inset-[37.91%_89.58%_36.86%_8.1%]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 39">
          <path d={svgPaths.p9b1d500} fill="var(--fill-0, #ECECEC)" id="Vector" />
        </svg>
      </div>
      <Group74 />
    </div>
  );
}

function Frame226() {
  return (
    <div className="h-[153px] overflow-clip relative shrink-0 w-full">
      <Slider />
    </div>
  );
}

function Frame187() {
  return (
    <div className="absolute content-stretch flex flex-col items-start justify-start left-0 top-[1896px] w-[1728px]">
      <Frame227 />
      <UseCase />
      <Frame226 />
    </div>
  );
}

function Frame192() {
  return (
    <div className="basis-0 grow h-[627px] min-h-px min-w-px overflow-clip relative rounded-[20px] shrink-0">
      <div className="absolute bg-center bg-cover bg-no-repeat h-[865px] left-[-332px] top-[-238px] w-[1297px]" data-name="HCSL-EP01WH_39 1" style={{ backgroundImage: `url('${imgHcslEp01Wh391}')` }} />
    </div>
  );
}

function Frame198() {
  return (
    <div className="box-border content-stretch flex gap-2.5 items-start justify-start overflow-clip px-[53px] py-11 relative shrink-0 w-[864px]">
      <Frame192 />
    </div>
  );
}

function Frame194() {
  return (
    <div className="h-[276px] overflow-clip relative shrink-0 w-full">
      <div className="absolute flex flex-col font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] h-60 justify-center leading-[60px] left-[369px] not-italic text-[#000000] text-[28px] text-center top-32 translate-x-[-50%] translate-y-[-50%] w-[694px]">
        <p className="mb-0">独自のD字形状が耳のくぼみに沿ってフィット。</p>
        <p className="mb-0">さらに高い遮音性能で、騒がしい環境に静けさを。</p>
        <p className="mb-0">片耳わずか1gの軽量設計だから、</p>
        <p>装着していることを忘れて自然に使えます。</p>
      </div>
    </div>
  );
}

function Frame193() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-[60px] h-[591px] items-center justify-start left-[41px] overflow-clip px-0 py-[50px] top-[65px] w-[768px]">
      <div className="flex flex-col font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] h-[140px] justify-center leading-[60px] not-italic relative shrink-0 text-[#000000] text-[46px] text-center w-full">
        <p className="mb-0">耳にフィットする、</p>
        <p>新しい“音のコントロール”</p>
      </div>
      <Frame194 />
    </div>
  );
}

function Frame201() {
  return (
    <div className="h-[715px] overflow-clip relative shrink-0 w-[864px]">
      <Frame193 />
    </div>
  );
}

function Frame202() {
  return (
    <div className="absolute bg-[#ffffff] content-stretch flex items-center justify-between left-0 overflow-clip top-[1165px]">
      <Frame198 />
      <Frame201 />
    </div>
  );
}

function Frame189() {
  return <div className="absolute h-[803px] left-0 top-0 w-[1728px]" />;
}

function Frame191() {
  return (
    <div className="absolute h-[218px] left-0 overflow-clip top-[807px] w-[1728px]">
      <div className="absolute bg-[#000000] h-28 left-[109px] rounded-[90px] top-[46px] w-[568px]" />
      <div className="absolute font-['Orbitron:Bold',_'Noto_Sans_JP:Bold',_sans-serif] font-bold leading-[0] left-[225px] text-[#ffffff] text-[48px] text-nowrap top-[76px]">
        <p className="leading-[1.1] whitespace-pre">今すぐチェック</p>
      </div>
    </div>
  );
}

function Frame184() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.44)] h-[1025px] left-0 overflow-clip top-0 w-[1728px]">
      <Frame189 />
      <Frame191 />
    </div>
  );
}

function Component1Img1() {
  return (
    <div className="absolute bg-gradient-to-b from-[#fffbfa] from-[13.462%] h-[1025px] left-0 overflow-clip to-[#fbf2eb] to-[84.615%] top-[140px] w-[1728px]" data-name="キービジュアル1_img">
      <div className="absolute bg-center bg-cover bg-no-repeat left-0 size-[1826px] top-[-336px]" data-name="ChatGPT Image 2025年8月11日 02_12_56 1" style={{ backgroundImage: `url('${imgChatGptImage20258110212562}')` }} />
      <Frame184 />
      <div className="absolute font-['Orbitron:SemiBold',_'Noto_Sans_JP:Bold',_sans-serif] font-semibold h-[282px] leading-[1.1] left-[118px] text-[#000000] text-[139px] top-[217px] w-[663px]">
        <p className="mb-0">音を</p>
        <p>支配する</p>
      </div>
      <div className="absolute font-['Orbitron:Regular',_'Noto_Sans_JP:Regular',_sans-serif] font-normal h-[131px] leading-[1.1] left-[101px] text-[#000000] text-[43px] top-[587px] w-[994px]">
        <p className="mb-0">仕事もトレーニングも、最高のパフォーマンスを。</p>
        <p>次世代フィルターと音量コントロール機能で、必要な音だけを残し、集中力を解き放つ。</p>
      </div>
      <div className="absolute flex h-[1392.782px] items-center justify-center left-[459px] top-[-296px] w-[1392.782px]">
        <div className="flex-none rotate-[24.431deg]">
          <div className="bg-center bg-cover bg-no-repeat shadow-[10px_10px_30px_0px_rgba(0,0,0,0.25)] size-[1051.92px]" data-name="HCSL-EP01BE_44_transparent 1" style={{ backgroundImage: `url('${imgHcslEp01Be44Transparent1}')` }} />
        </div>
      </div>
    </div>
  );
}

function Frame229() {
  return (
    <div className="absolute h-[140px] left-0 overflow-clip top-0 w-[1727px]">
      <div className="absolute bg-no-repeat bg-size-[100%_100%] bg-top-left h-14 left-[53px] top-[42px] w-[185px]" data-name="Rectangle" style={{ backgroundImage: `url('${imgRectangle}')` }} />
    </div>
  );
}

function Frame179() {
  return (
    <div className="basis-0 bg-[#ffffff] grow h-[140px] min-h-px min-w-px overflow-clip relative shrink-0">
      <Frame229 />
    </div>
  );
}

function Frame181() {
  return (
    <div className="bg-[#ffffff] content-stretch flex gap-2.5 items-start justify-start overflow-clip relative shrink-0 w-[291px]">
      <Frame179 />
    </div>
  );
}

function Frame99() {
  return (
    <div className="bg-[#278cc5] box-border content-stretch flex gap-2.5 h-14 items-start justify-end px-[39px] py-[19px] relative rounded-[36.5px] shrink-0 w-[263px]">
      <div className="flex flex-col font-['Zen_Kaku_Gothic_Antique:Regular',_sans-serif] h-[18px] justify-center leading-[0] not-italic relative shrink-0 text-[#ffffff] text-[20px] text-center w-[185px]">
        <p className="leading-[0px]">ログイン／会員登録</p>
      </div>
    </div>
  );
}

function Frame180() {
  return (
    <div className="bg-[#ffffff] box-border content-stretch flex gap-2.5 items-end justify-end overflow-clip px-[63px] py-[42px] relative shrink-0 w-[864px]">
      <Frame99 />
    </div>
  );
}

function Frame188() {
  return (
    <div className="absolute content-stretch flex gap-[573px] items-center justify-start left-0 top-0">
      <Frame181 />
      <Frame180 />
    </div>
  );
}

export default function EarplugLp() {
  return (
    <div className="bg-[#ffffff] relative size-full" data-name="earplug-LP">
      <Frame223 />
      <Frame190 />
      <Component />
      <Component1Img />
      <Frame187 />
      <Frame202 />
      <Component1Img1 />
      <Frame188 />
    </div>
  );
}