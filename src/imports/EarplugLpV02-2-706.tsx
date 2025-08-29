import svgPaths from "./svg-6gtggy2laj";
import imgADigitalImageShowcasesABackgroundWithAClea2 from "figma:asset/5a603f57ecb39f6284003ff7279ec97bc8d6baa2.png";
import imgChatGptImage20258110212561 from "figma:asset/6929835d2c9a2335cb9a3e6d71956ee9045fdce5.png";
import imgAPhotographCapturesAYoungWomanWithLightTo1 from "figma:asset/f2e0e845d3588d725172780402309eb545acff48.png";
import imgHcslEp01Wh391 from "figma:asset/7f80f1544dca9d9ced29a894f7bfcaf3243e97b1.png";
import imgChatGptImage20258110212562 from "figma:asset/409a61aff1194dfbc0b10a7a1027894d21d6b65c.png";
import imgHcslEp01Be44Transparent1 from "figma:asset/054e34dd631b755b660698a5146ea967626c9abf.png";
import imgRectangle from "figma:asset/5ad1887464a180deb378734157d8c73615c1aff9.png";

function FaqHeaderContainer() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex flex-col font-['Zen_Kaku_Gothic_Antique:Medium',_sans-serif] items-center justify-start ml-[387px] mt-0 not-italic relative text-[#231815] text-center w-[230px]" data-name="FAQ Header Container">
      <div className="relative shrink-0 text-[60px] tracking-[1.8px] w-full">
        <p className="leading-[90px]">FAQ</p>
      </div>
      <div className="relative shrink-0 text-[32px] tracking-[0.96px] w-full">
        <p className="leading-[90px]">よくあるご質問</p>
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

function FaqAccordion() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex flex-col gap-4 h-[376px] items-start justify-start ml-0 mt-[243px] relative w-[1004px]" data-name="FAQ Accordion">
      <AccordionItem />
      {[...Array(4).keys()].map((_, i) => (
        <AccordionItem1 key={i} />
      ))}
    </div>
  );
}

function FaqContentContainer() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="FAQ Content Container">
      <FaqHeaderContainer />
      <FaqAccordion />
    </div>
  );
}

function FaqContainer() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-2.5 items-start justify-start left-0 overflow-clip px-[362px] py-[89px] top-[4829px] w-[1728px]" data-name="FAQ Container">
      <FaqContentContainer />
    </div>
  );
}

function UsersVoiceHeaderTextContainer() {
  return (
    <div className="content-stretch flex flex-col font-['Zen_Kaku_Gothic_Antique:Medium',_sans-serif] items-center justify-center leading-[0] not-italic relative shrink-0 text-[#231815] text-center text-nowrap w-[404px]" data-name="Users Voice Header Text Container">
      <div className="relative shrink-0 text-[60px] tracking-[3px]">
        <p className="leading-[90px] text-nowrap whitespace-pre">USERS VOICE</p>
      </div>
      <div className="relative shrink-0 text-[32px] tracking-[0.96px]">
        <p className="leading-[90px] text-nowrap whitespace-pre">ユーザーの声</p>
      </div>
    </div>
  );
}

function UsersVoiceHeaderContainer() {
  return (
    <div className="bg-[#ffffff] box-border content-stretch flex gap-2.5 h-[326px] items-center justify-center overflow-clip px-[496px] py-[81px] relative shrink-0 w-[1728px]" data-name="Users Voice Header Container">
      <UsersVoiceHeaderTextContainer />
    </div>
  );
}

function UserReviewTextContainer() {
  return (
    <div className="bg-[#ffffff] relative rounded-[50px] shrink-0 w-full" data-name="User Review Text Container">
      <div className="flex flex-col items-center justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-center justify-center px-[23px] py-[147px] relative w-full">
          <div className="font-['Zen_Kaku_Gothic_Antique:Medium',_sans-serif] h-[173.53px] leading-[40px] not-italic relative shrink-0 text-[#000000] text-[21px] tracking-[0.63px] w-[478px]">
            <p className="mb-0">大好きなライブに行くと、いつも翌日は耳がジンジンしていました。</p>
            <p className="mb-0">この耳栓を使ってからは、大音量でも音がクリアで臨場感もそのまま。</p>
            <p className="mb-0">MCの声もちゃんと聞こえるのが嬉しいです。</p>
            <p>耳の負担が減って、思いきり音楽を楽しめるようになりました。</p>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none rounded-[50px]" />
    </div>
  );
}

function UserReviewBackground() {
  return (
    <div className="absolute bg-[#58595a] h-[129px] left-1/2 rounded-tl-[50px] rounded-tr-[50px] top-0 translate-x-[-50%] w-[529px]" data-name="User Review Background">
      <div className="h-[129px] overflow-clip relative w-[529px]">
        <div className="absolute bg-[rgba(217,217,217,0)] h-[85.936px] left-[52px] rounded-[20px] translate-y-[-50%] w-[426px]" data-name="User Review Foreground" style={{ top: "calc(50% + 0.468px)" }}>
          <div aria-hidden="true" className="absolute border-4 border-[#fffbfa] border-solid inset-0 pointer-events-none rounded-[20px]" />
        </div>
        <div className="absolute bg-[#58595a] h-[111px] left-[62.09px] top-[9px] w-[404.7px]" data-name="User Review Foreground" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none rounded-tl-[50px] rounded-tr-[50px]" />
    </div>
  );
}

function UserReviewContainer() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start relative shadow-[6px_6px_6px_0px_rgba(0,0,0,0.31)] shrink-0 w-[529px]" data-name="User Review Container">
      <UserReviewTextContainer />
      <UserReviewBackground />
      <div className="absolute font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] h-10 leading-[0] left-[261.5px] not-italic text-[#ffffff] text-[24px] text-center top-[43px] tracking-[0.72px] translate-x-[-50%] w-[337px]">
        <p className="leading-[40px]">耳が疲れないライブ体験</p>
      </div>
    </div>
  );
}

function UserReviewTextContainer1() {
  return (
    <div className="bg-[#ffffff] relative rounded-[50px] shrink-0 w-full" data-name="User Review Text Container">
      <div className="flex flex-col items-center justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-center justify-center px-[23px] py-[147px] relative w-full">
          <div className="font-['Zen_Kaku_Gothic_Antique:Medium',_sans-serif] h-[173.53px] leading-[40px] not-italic relative shrink-0 text-[#000000] text-[21px] tracking-[0.63px] w-[478px]">
            <p className="mb-0">通勤中やカフェでの作業時、雑音が気にならなくなりました。</p>
            <p className="mb-0">アナウンスや会話ははっきり聞こえるのに、うるさい音だけが抑えられます。</p>
            <p className="mb-0">集中力が上がって、仕事もはかどります。</p>
            <p>もう手放せない日常アイテムです。</p>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none rounded-[50px]" />
    </div>
  );
}

function UserReviewBackground1() {
  return (
    <div className="absolute bg-[#58595a] h-[129px] left-1/2 rounded-tl-[50px] rounded-tr-[50px] top-0 translate-x-[-50%] w-[529px]" data-name="User Review Background">
      <div className="h-[129px] overflow-clip relative w-[529px]">
        <div className="absolute bg-[rgba(217,217,217,0)] h-[85.936px] left-[52px] rounded-[20px] translate-y-[-50%] w-[426px]" data-name="User Review Foreground" style={{ top: "calc(50% + 0.468px)" }}>
          <div aria-hidden="true" className="absolute border-4 border-[#fffbfa] border-solid inset-0 pointer-events-none rounded-[20px]" />
        </div>
        <div className="absolute bg-[#58595a] h-[111px] left-[62.09px] top-[9px] w-[404.7px]" data-name="User Review Foreground" />
        <div className="absolute font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] leading-[0] left-[265px] not-italic text-[#ffffff] text-[24px] text-center top-[45px] tracking-[0.72px] translate-x-[-50%] w-[370px]">
          <p className="leading-[40px]">雑音をカットして集中力アップ</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none rounded-tl-[50px] rounded-tr-[50px]" />
    </div>
  );
}

function UserReviewContainer1() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start relative shadow-[6px_6px_6px_0px_rgba(0,0,0,0.31)] shrink-0 w-[529px]" data-name="User Review Container">
      <UserReviewTextContainer1 />
      <UserReviewBackground1 />
    </div>
  );
}

function UserReviewTextContainer2() {
  return (
    <div className="bg-[#ffffff] relative rounded-[50px] shrink-0 w-full" data-name="User Review Text Container">
      <div className="flex flex-col items-center justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-center justify-center px-[23px] py-[147px] relative w-full">
          <div className="font-['Zen_Kaku_Gothic_Antique:Medium',_sans-serif] h-[173.53px] leading-[40px] not-italic relative shrink-0 text-[#000000] text-[21px] tracking-[0.63px] w-[478px]">
            <p className="mb-0">瞑想の時間に周りの雑音が入り込むのが悩みでした。</p>
            <p className="mb-0">この耳栓を使うと、低い雑音がスッと消えて呼吸に集中できます。</p>
            <p className="mb-0">先生の声もちゃんと聞こえるので安心。</p>
            <p>深いリラックス状態に入りやすくなりました。</p>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none rounded-[50px]" />
    </div>
  );
}

function UserReviewBackground2() {
  return (
    <div className="absolute bg-[#58595a] h-[129px] left-1/2 rounded-tl-[50px] rounded-tr-[50px] top-0 translate-x-[-50%] w-[529px]" data-name="User Review Background">
      <div className="h-[129px] overflow-clip relative w-[529px]">
        <div className="absolute bg-[rgba(217,217,217,0)] h-[85.936px] left-[52px] rounded-[20px] translate-y-[-50%] w-[426px]" data-name="User Review Foreground" style={{ top: "calc(50% + 0.468px)" }}>
          <div aria-hidden="true" className="absolute border-4 border-[#fffbfa] border-solid inset-0 pointer-events-none rounded-[20px]" />
        </div>
        <div className="absolute bg-[#58595a] h-[111px] left-[62.09px] top-[9px] w-[404.7px]" data-name="User Review Foreground" />
        <div className="absolute font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] leading-[0] left-[265px] not-italic text-[#ffffff] text-[24px] text-center top-[45px] tracking-[0.72px] translate-x-[-50%] w-[370px]">
          <p className="leading-[40px]">雑音に邪魔されない瞑想時間</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none rounded-tl-[50px] rounded-tr-[50px]" />
    </div>
  );
}

function UserReviewContainer2() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start relative shadow-[6px_6px_6px_0px_rgba(0,0,0,0.31)] shrink-0 w-[529px]" data-name="User Review Container">
      <UserReviewTextContainer2 />
      <UserReviewBackground2 />
    </div>
  );
}

function UsersVoiceContentContainer() {
  return (
    <div className="bg-[#ffffff] box-border content-stretch flex gap-9 items-center justify-center overflow-clip px-0 py-[79px] relative shrink-0 w-[1728px]" data-name="Users Voice Content Container">
      <UserReviewContainer />
      <UserReviewContainer1 />
      <UserReviewContainer2 />
    </div>
  );
}

function UsersVoiceContainer() {
  return (
    <div className="absolute content-stretch flex flex-col h-[953px] items-start justify-start left-0 top-[3854px] w-[1723px]" data-name="Users Voice Container">
      <UsersVoiceHeaderContainer />
      <UsersVoiceContentContainer />
    </div>
  );
}

function UserSVoice() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-start leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#278cc5] text-center" data-name="USER`S VOICE_見出し">
      <div className="font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] relative shrink-0 text-[60px] tracking-[6px] w-full">
        <p className="leading-[90px]">FEATURES</p>
      </div>
      <div className="font-['Zen_Kaku_Gothic_Antique:Medium',_sans-serif] relative shrink-0 text-[32px] tracking-[6.4px] w-full">
        <p className="leading-[90px]">製品の特徴</p>
      </div>
    </div>
  );
}

function FeaturesHeaderContainer() {
  return (
    <div className="absolute box-border content-stretch flex gap-2.5 items-start justify-start left-0 overflow-clip px-[694px] py-[27px] top-0 w-[1723px]" data-name="Features Header Container">
      <UserSVoice />
    </div>
  );
}

function FeatureItemTextContainer() {
  return (
    <div className="relative shrink-0 w-full" data-name="Feature Item Text Container">
      <div className="flex flex-col items-center justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-center justify-center px-[22px] py-[46px] relative w-full">
          <div className="font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] h-[91px] leading-[0] not-italic relative shrink-0 text-[#a6a6a5] text-[36px] text-center tracking-[3.6px] w-[293px]">
            <p className="leading-[90px]">高遮音性能</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureItemContainer() {
  return (
    <div className="h-[501px] relative shrink-0 w-[337px]" data-name="Feature Item Container">
      <div className="content-stretch flex flex-col gap-[19px] h-[501px] items-center justify-center overflow-clip relative w-[337px]">
        <div className="relative shrink-0 size-[175px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 175 175">
            <circle cx="87.5" cy="87.5" fill="var(--fill-0, #D9D9D9)" id="Ellipse 8" r="87.5" />
          </svg>
        </div>
        <FeatureItemTextContainer />
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function FeatureItemTextContainer1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Feature Item Text Container">
      <div className="flex flex-col items-center justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-center justify-center px-[22px] py-[46px] relative w-full">
          <div className="font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] h-[91px] leading-[60px] not-italic relative shrink-0 text-[#a6a6a5] text-[36px] text-center tracking-[3.6px] w-[293px]">
            <p className="mb-0">片耳1gの</p>
            <p>軽量設計</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureItemContainer1() {
  return (
    <div className="h-[501px] relative shrink-0 w-[337px]" data-name="Feature Item Container">
      <div className="content-stretch flex flex-col gap-[19px] h-[501px] items-center justify-center overflow-clip relative w-[337px]">
        <div className="relative shrink-0 size-[175px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 175 175">
            <circle cx="87.5" cy="87.5" fill="var(--fill-0, #D9D9D9)" id="Ellipse 8" r="87.5" />
          </svg>
        </div>
        <FeatureItemTextContainer1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function FeatureItemTextContainer2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Feature Item Text Container">
      <div className="flex flex-col items-center justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-center justify-center px-[22px] py-[46px] relative w-full">
          <div className="font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] h-[91px] leading-[60px] not-italic relative shrink-0 text-[#a6a6a5] text-[36px] text-center tracking-[3.6px] w-[293px]">
            <p className="mb-0">スライド式</p>
            <p>ケース月</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureItemContainer2() {
  return (
    <div className="h-[501px] relative shrink-0 w-[337px]" data-name="Feature Item Container">
      <div className="content-stretch flex flex-col gap-[19px] h-[501px] items-center justify-center overflow-clip relative w-[337px]">
        <div className="relative shrink-0 size-[175px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 175 175">
            <circle cx="87.5" cy="87.5" fill="var(--fill-0, #D9D9D9)" id="Ellipse 8" r="87.5" />
          </svg>
        </div>
        <FeatureItemTextContainer2 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function FeatureItemTextContainer3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Feature Item Text Container">
      <div className="flex flex-col items-center justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-center justify-center px-[22px] py-[46px] relative w-full">
          <div className="font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] h-[91px] leading-[0] not-italic relative shrink-0 text-[#a6a6a5] text-[36px] text-center tracking-[3.6px] w-[293px]">
            <p className="leading-[60px]">低価格</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureItemContainer3() {
  return (
    <div className="h-[501px] relative shrink-0 w-[337px]" data-name="Feature Item Container">
      <div className="content-stretch flex flex-col gap-[19px] h-[501px] items-center justify-center overflow-clip relative w-[337px]">
        <div className="relative shrink-0 size-[175px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 175 175">
            <circle cx="87.5" cy="87.5" fill="var(--fill-0, #D9D9D9)" id="Ellipse 8" r="87.5" />
          </svg>
        </div>
        <FeatureItemTextContainer3 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#a6a6a5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function RecoveryWearFeaturesContainer() {
  return (
    <div className="absolute box-border content-stretch flex gap-8 h-[600px] items-center justify-start left-0 overflow-clip px-[141px] py-9 top-[274px]" data-name="Recovery Wear Features Container">
      <FeatureItemContainer />
      <FeatureItemContainer1 />
      <FeatureItemContainer2 />
      <FeatureItemContainer3 />
    </div>
  );
}

function RecoveryWearContainer() {
  return (
    <div className="absolute h-[876px] left-0 overflow-clip top-[-1px] w-[1728px]" data-name="Recovery Wear Container">
      <FeaturesHeaderContainer />
      <RecoveryWearFeaturesContainer />
    </div>
  );
}

function Component() {
  return (
    <div className="absolute content-stretch flex flex-col gap-2.5 items-start justify-start left-0 overflow-clip top-[2981px] w-[1728px]" data-name="リカバリーウェアの効果">
      <div className="bg-center bg-cover bg-no-repeat h-[875px] shrink-0 w-full" data-name="A_digital_image_showcases_a_background_with_a_clea 2" style={{ backgroundImage: `url('${imgADigitalImageShowcasesABackgroundWithAClea2}')` }} />
      <RecoveryWearContainer />
    </div>
  );
}

function SliderForeground() {
  return <div className="absolute h-[691px] left-0 top-0 w-[1728px]" data-name="Slider Foreground" />;
}

function SliderBackground() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.44)] h-[698px] left-0 overflow-clip top-0 w-[1728px]" data-name="Slider Background">
      <SliderForeground />
    </div>
  );
}

function Component1Img() {
  return (
    <div className="absolute bg-gradient-to-b content-stretch flex from-[#fffbfa] from-[13.462%] gap-2.5 h-[698px] items-center justify-start left-0 overflow-clip to-[#fbf2eb] to-[84.615%] top-[5648px]" data-name="キービジュアル1_img">
      <div className="bg-center bg-cover bg-no-repeat shrink-0 size-[1749px]" data-name="ChatGPT Image 2025年8月11日 02_12_56 1" style={{ backgroundImage: `url('${imgChatGptImage20258110212561}')` }} />
      <SliderBackground />
      <div className="absolute font-['Orbitron:SemiBold',_'Noto_Sans_JP:Bold',_sans-serif] font-semibold h-[282px] leading-[1.1] left-[118px] text-[#000000] text-[90px] top-[217px] w-[1487px]">
        <p className="mb-0">その静けさは、</p>
        <p>あなたの新しい日常へ</p>
      </div>
      <div className="absolute font-['Orbitron:Regular',_'Noto_Sans_JP:Regular',_sans-serif] font-normal leading-[0] left-[118px] text-[#000000] text-[32px] top-[464px] w-[1261px]">
        <p className="leading-[1.1]">1秒で取り出せて、すぐに使える。自由な音のコントロールを。</p>
      </div>
    </div>
  );
}

function UseCaseHeaderTextContainer() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] not-italic place-items-start relative shrink-0 text-[#278cc5] text-center text-nowrap" data-name="Use Case Header Text Container">
      <div className="[grid-area:1_/_1] font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] ml-[162px] mt-0 relative text-[60px] tracking-[6px] translate-x-[-50%]">
        <p className="leading-[90px] text-nowrap whitespace-pre">USE CASE</p>
      </div>
      <div className="[grid-area:1_/_1] font-['Zen_Kaku_Gothic_Antique:Medium',_sans-serif] ml-[163px] mt-[90px] relative text-[32px] tracking-[6.4px] translate-x-[-50%]">
        <p className="leading-[90px] text-nowrap whitespace-pre">使用シーン</p>
      </div>
    </div>
  );
}

function UseCaseHeaderContainer() {
  return (
    <div className="relative shrink-0 w-full" data-name="Use Case Header Container">
      <div className="overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-[702px] py-0 relative w-full">
          <UseCaseHeaderTextContainer />
        </div>
      </div>
    </div>
  );
}

function UseCaseTitleContainer() {
  return (
    <div className="absolute content-stretch flex flex-col gap-2.5 items-center justify-center overflow-clip top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Use Case Title Container" style={{ left: "calc(50% + 20px)" }}>
      <div className="flex flex-col font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ffffff] text-[80px] text-center text-nowrap tracking-[4px]">
        <p className="leading-[150px] whitespace-pre">SLEEP</p>
      </div>
    </div>
  );
}

function UseCaseDescriptionContainer() {
  return (
    <div className="absolute content-stretch flex flex-col gap-2.5 items-center justify-center left-1/2 overflow-clip translate-x-[-50%] translate-y-[-50%]" data-name="Use Case Description Container" style={{ top: "calc(50% + 244px)" }}>
      <div className="flex flex-col font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] justify-center leading-[60px] not-italic relative shrink-0 text-[#ffffff] text-[0px] text-center text-nowrap tracking-[1.8px] whitespace-pre">
        <p className="mb-0 text-[36px]">騒音ゼロの安眠サポート</p>
        <p className="font-['Zen_Kaku_Gothic_Antique:Regular',_sans-serif] mb-0 text-[24px]">独自形状が耳にフィットし、寝返りをしても外れにくい設計。</p>
        <p className="font-['Zen_Kaku_Gothic_Antique:Regular',_sans-serif] text-[24px]">深夜の生活音や外の騒音を遮り、朝までぐっすり眠れます。</p>
      </div>
    </div>
  );
}

function UseCaseContentBackground() {
  return (
    <div className="bg-[rgba(35,24,21,0.17)] h-[710px] overflow-clip relative shrink-0 w-[1728px]" data-name="Use Case Content Background">
      <UseCaseTitleContainer />
      <UseCaseDescriptionContainer />
    </div>
  );
}

function UseCaseContentContainer() {
  return (
    <div className="content-stretch flex flex-col gap-2.5 items-start justify-start overflow-clip relative shrink-0 w-full" data-name="Use Case Content Container">
      <UseCaseContentBackground />
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-2.5 items-start justify-start left-0 top-0 w-[1728px]">
      <UseCaseContentContainer />
    </div>
  );
}

function Top3() {
  return (
    <div className="bg-[#fffefe] content-stretch flex flex-col gap-2.5 h-[714px] items-start justify-start overflow-clip relative shrink-0 w-[1728px]" data-name="TOP3">
      <div className="bg-center bg-cover bg-no-repeat h-[1152px] shrink-0 w-[1728px]" data-name="A_photograph_captures_a_young_woman_with_light_to_ 1" style={{ backgroundImage: `url('${imgAPhotographCapturesAYoungWomanWithLightTo1}')` }} />
      <Frame1 />
    </div>
  );
}

function Component1() {
  return (
    <div className="content-stretch flex flex-col gap-2.5 items-start justify-start overflow-clip relative shrink-0" data-name="商品キービジュアル">
      <Top3 />
    </div>
  );
}

function UseCase() {
  return (
    <div className="content-stretch flex flex-col gap-2.5 items-start justify-start relative shrink-0" data-name="USE CASE">
      <Component1 />
    </div>
  );
}

function Slider() {
  return (
    <div className="h-[38.606px] relative shrink-0 w-[1567.7px]" data-name="slider">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1568 39">
        <g id="slider">
          <path d={svgPaths.p2ae6b300} fill="var(--fill-0, #ECECEC)" id="Vector" />
          <path d={svgPaths.p2b910800} fill="var(--fill-0, #ECECEC)" id="Vector_2" />
          <g id="Slider Track">
            <rect fill="var(--fill-0, #278CC5)" height="7.72115" id="é·æ¹å½¢ 11" width="464.567" x="146" y="15.4423" />
            <path d={svgPaths.pbd12000} fill="var(--fill-0, #ECECEC)" id="é·æ¹å½¢ 12" />
            <rect fill="var(--fill-0, #ECECEC)" height="7.72115" id="é·æ¹å½¢ 13" width="464.567" x="1103.13" y="15.4423" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function SliderContainer() {
  return (
    <div className="relative shrink-0 w-full" data-name="Slider Container">
      <div className="overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-20 py-14 relative w-full">
          <Slider />
        </div>
      </div>
    </div>
  );
}

function UseCaseContainer() {
  return (
    <div className="absolute content-stretch flex flex-col items-start justify-start left-0 top-[1895px] w-[1728px]" data-name="Use Case Container">
      <UseCaseHeaderContainer />
      <UseCase />
      <SliderContainer />
    </div>
  );
}

function FeatureImage() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px overflow-clip relative rounded-[20px] shrink-0" data-name="Feature Image">
      <div className="aspect-[1500/1000] bg-center bg-cover bg-no-repeat shrink-0 w-full" data-name="HCSL-EP01WH_39 1" style={{ backgroundImage: `url('${imgHcslEp01Wh391}')` }} />
    </div>
  );
}

function FeatureImageContainer() {
  return (
    <div className="box-border content-stretch flex gap-2.5 items-start justify-start overflow-clip px-[53px] py-11 relative shrink-0 w-[864px]" data-name="Feature Image Container">
      <FeatureImage />
    </div>
  );
}

function FeatureDescriptionContainer() {
  return (
    <div className="relative shrink-0 w-full" data-name="Feature Description Container">
      <div className="flex flex-col items-center justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-center justify-center px-[22px] py-2 relative w-full">
          <div className="flex flex-col font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] h-60 justify-center leading-[60px] not-italic relative shrink-0 text-[#000000] text-[28px] text-center w-[694px]">
            <p className="mb-0">独自のD字形状が耳のくぼみに沿ってフィット。</p>
            <p className="mb-0">さらに高い遮音性能で、騒がしい環境に静けさを。</p>
            <p className="mb-0">片耳わずか1gの軽量設計だから、</p>
            <p>装着していることを忘れて自然に使えます。</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureTextBox() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[60px] h-[591px] items-center justify-start overflow-clip px-0 py-[50px] relative shrink-0 w-full" data-name="Feature Text Box">
      <div className="flex flex-col font-['Zen_Kaku_Gothic_Antique:Bold',_sans-serif] h-[140px] justify-center leading-[60px] not-italic relative shrink-0 text-[#000000] text-[46px] text-center w-full">
        <p className="mb-0">耳にフィットする、</p>
        <p>新しい“音のコントロール”</p>
      </div>
      <FeatureDescriptionContainer />
    </div>
  );
}

function FeatureTextContainer() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start overflow-clip px-[41px] py-[59px] relative shrink-0 w-[850px]" data-name="Feature Text Container">
      <FeatureTextBox />
    </div>
  );
}

function FeaturesContainer() {
  return (
    <div className="absolute bg-[#ffffff] content-stretch flex items-center justify-start left-0 overflow-clip top-[1165px]" data-name="Features Container">
      <FeatureImageContainer />
      <FeatureTextContainer />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-0 top-0">
      <div className="absolute bg-[0%_41.95%] bg-no-repeat bg-size-[105.67%_178.15%] h-[1025px] left-0 top-0 w-[1728px]" data-name="ChatGPT Image 2025年8月11日 02_12_56 1" style={{ backgroundImage: `url('${imgChatGptImage20258110212562}')` }} />
      <div className="absolute flex h-[719.812px] items-center justify-center left-[677.23px] top-[22.33px] w-[978.495px]">
        <div className="flex-none rotate-[24.431deg]">
          <div className="bg-[51.72%_46.85%] bg-no-repeat bg-size-[116.67%_276.08%] h-[381.024px] shadow-[10px_10px_30px_0px_rgba(0,0,0,0.25)] w-[901.648px]" data-name="HCSL-EP01BE_44_transparent 1" style={{ backgroundImage: `url('${imgHcslEp01Be44Transparent1}')` }} />
        </div>
      </div>
    </div>
  );
}

function MainImageBackground() {
  return <div className="absolute h-[803px] left-0 top-0 w-[1728px]" data-name="Main Image Background" />;
}

function CheckNowContainer() {
  return (
    <div className="absolute bg-[#000000] box-border content-stretch flex flex-col gap-2.5 h-28 items-center justify-center left-[109px] overflow-clip px-[7px] py-0 rounded-[90px] top-[853px] w-[568px]" data-name="Check Now Container">
      <div className="font-['Orbitron:Bold',_'Noto_Sans_JP:Bold',_sans-serif] font-bold leading-[0] relative shrink-0 text-[#ffffff] text-[48px] text-nowrap">
        <p className="leading-[1.1] whitespace-pre">今すぐチェック</p>
      </div>
    </div>
  );
}

function MainImageContainer() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.44)] h-[1025px] left-0 overflow-clip top-0 w-[1728px]" data-name="Main Image Container">
      <MainImageBackground />
      <CheckNowContainer />
    </div>
  );
}

function Component1Img1() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-[88px] h-[1025px] items-start justify-start left-0 overflow-clip px-[101px] py-[217px] top-[140px] w-[1728px]" data-name="キービジュアル1_img">
      <Group1 />
      <MainImageContainer />
      <div className="font-['Orbitron:SemiBold',_'Noto_Sans_JP:Bold',_sans-serif] font-semibold h-[282px] leading-[1.1] relative shrink-0 text-[#000000] text-[139px] w-[663px]">
        <p className="mb-0">音を</p>
        <p>支配する</p>
      </div>
      <div className="font-['Orbitron:Regular',_'Noto_Sans_JP:Regular',_sans-serif] font-normal h-[131px] leading-[1.1] relative shrink-0 text-[#000000] text-[43px] w-[994px]">
        <p className="mb-0">仕事もトレーニングも、最高のパフォーマンスを。</p>
        <p>次世代フィルターと音量コントロール機能で、必要な音だけを残し、集中力を解き放つ。</p>
      </div>
    </div>
  );
}

function MainContainer() {
  return (
    <div className="absolute h-[6675px] left-0 overflow-clip top-0 w-[1727px]" data-name="Main Container">
      <div className="absolute bg-no-repeat bg-size-[100%_100%] bg-top-left h-14 left-[53px] top-[42px] w-[185px]" data-name="Rectangle" style={{ backgroundImage: `url('${imgRectangle}')` }} />
    </div>
  );
}

function HeaderContainer() {
  return (
    <div className="absolute h-[140px] left-0 overflow-clip top-0 w-[1727px]" data-name="Header Container">
      <MainContainer />
    </div>
  );
}

function Logo() {
  return (
    <div className="basis-0 bg-[#ffffff] grow h-[140px] min-h-px min-w-px overflow-clip relative shrink-0" data-name="Logo">
      <HeaderContainer />
    </div>
  );
}

function LogoContainer() {
  return (
    <div className="bg-[#ffffff] content-stretch flex gap-2.5 items-start justify-start overflow-clip relative shrink-0 w-[291px]" data-name="Logo Container">
      <Logo />
    </div>
  );
}

function LoginButtonContainer() {
  return (
    <div className="bg-[#278cc5] box-border content-stretch flex gap-2.5 h-14 items-start justify-end px-[39px] py-[19px] relative rounded-[36.5px] shrink-0 w-[263px]" data-name="Login Button Container">
      <div className="flex flex-col font-['Zen_Kaku_Gothic_Antique:Regular',_sans-serif] h-[18px] justify-center leading-[0] not-italic relative shrink-0 text-[#ffffff] text-[20px] text-center w-[185px]">
        <p className="leading-[0px]">ログイン／会員登録</p>
      </div>
    </div>
  );
}

function LoginContainer() {
  return (
    <div className="bg-[#ffffff] box-border content-stretch flex gap-2.5 items-end justify-end overflow-clip px-[63px] py-[42px] relative shrink-0 w-[864px]" data-name="Login Container">
      <LoginButtonContainer />
    </div>
  );
}

function Header() {
  return (
    <div className="absolute content-stretch flex gap-[573px] items-center justify-start left-0 top-0" data-name="Header">
      <LogoContainer />
      <LoginContainer />
    </div>
  );
}

export default function EarplugLpV02() {
  return (
    <div className="bg-[#ffffff] relative size-full" data-name="earplug-LP_v.0.2">
      <FaqContainer />
      <UsersVoiceContainer />
      <Component />
      <Component1Img />
      <UseCaseContainer />
      <FeaturesContainer />
      <Component1Img1 />
      <Header />
    </div>
  );
}