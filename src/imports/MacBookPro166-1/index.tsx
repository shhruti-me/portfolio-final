import imgSkullEffectapp1 from "./3e2b0feb9ac8baad46295cac77e053d43251df6d.png";

function MenuItem() {
  return (
    <div className="relative shrink-0 w-full" data-name="Menu item">
      <div aria-hidden className="absolute border-[#f5f5f5] border-l-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[37px] relative size-full">
          <div className="flex h-[47px] items-center justify-center relative shrink-0 w-[20px]">
            <div className="-rotate-90 flex-none">
              <p className="[word-break:break-word] font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[normal] relative text-[16px] text-white whitespace-nowrap">about</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MenuItem1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Menu item">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[37px] relative size-full">
          <div className="flex h-[36px] items-center justify-center relative shrink-0 w-[20px]">
            <div className="-rotate-90 flex-none">
              <p className="[word-break:break-word] font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[normal] relative text-[16px] text-white whitespace-nowrap">tech</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MenuItem2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Menu item">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[37px] relative size-full">
          <div className="flex h-[53px] items-center justify-center relative shrink-0 w-[20px]">
            <div className="-rotate-90 flex-none">
              <p className="[word-break:break-word] font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[normal] relative text-[16px] text-white whitespace-nowrap">design</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MenuItem3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Menu item">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[37px] relative size-full">
          <div className="flex h-[62px] items-center justify-center relative shrink-0 w-[20px]">
            <div className="-rotate-90 flex-none">
              <p className="[word-break:break-word] font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[normal] relative text-[16px] text-white whitespace-nowrap">contact</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MenuItem4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Menu item">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[37px] relative size-full">
          <div className="flex h-[57px] items-center justify-center relative shrink-0 w-[20px]">
            <div className="-rotate-90 flex-none">
              <p className="[word-break:break-word] font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[normal] relative text-[16px] text-white whitespace-nowrap">resume</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Menu() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[53px] items-center justify-center left-1/2 top-[149px] w-[95px]" data-name="Menu">
      <MenuItem />
      <MenuItem1 />
      <MenuItem2 />
      <MenuItem3 />
      <MenuItem4 />
    </div>
  );
}

function Sidebar() {
  return (
    <div className="absolute border-[#ccc] border-r border-solid h-[2086px] left-0 overflow-clip top-0 w-[96px]" data-name="Sidebar">
      <p className="[word-break:break-word] absolute font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[normal] left-[calc(50%-13.5px)] text-[32px] text-white top-[30px] whitespace-nowrap">S.</p>
      <Menu />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[54px] items-center justify-center mix-blend-exclusion relative shrink-0 w-full">
      <div className="[word-break:break-word] capitalize flex flex-col font-['Inconsolata:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[30px] text-white w-[180px]" style={{ fontVariationSettings: '"wdth" 100' }}>
        <p className="leading-[normal]">01 / me</p>
      </div>
      <div className="flex h-[13px] items-center justify-center relative shrink-0 w-[16px]">
        <div className="-rotate-90 flex-none">
          <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] capitalize flex flex-col font-['Inconsolata:Regular',sans-serif] font-normal justify-center leading-[0] relative text-[25px] text-white whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
            <p className="leading-[normal]">↓</p>
          </div>
        </div>
      </div>
      <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Inconsolata:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#ccc] text-[25px] text-justify w-[510px]" style={{ fontVariationSettings: '"wdth" 100' }}>
        <p className="leading-[normal]">I enjoy turning complicated ideas into experiences that feel simple, thoughtful, and easy to use.</p>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[54px] items-center justify-center mix-blend-exclusion relative shrink-0 w-full">
      <div className="[word-break:break-word] capitalize flex flex-col font-['Inconsolata:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[30px] text-white w-[180px]" style={{ fontVariationSettings: '"wdth" 100' }}>
        <p className="leading-[normal]">02 / vibe</p>
      </div>
      <div className="flex h-[13px] items-center justify-center relative shrink-0 w-[16px]">
        <div className="-rotate-90 flex-none">
          <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] capitalize flex flex-col font-['Inconsolata:Regular',sans-serif] font-normal justify-center leading-[0] relative text-[25px] text-white whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
            <p className="leading-[normal]">↓</p>
          </div>
        </div>
      </div>
      <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Inconsolata:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#ccc] text-[25px] text-justify w-[510px]" style={{ fontVariationSettings: '"wdth" 100' }}>
        <p className="leading-[normal]">Usually working with music in the background, and a notebook full of ideas.</p>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[54px] items-center justify-center mix-blend-exclusion relative shrink-0 w-full">
      <div className="[word-break:break-word] capitalize flex flex-col font-['Inconsolata:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[30px] text-white whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
        <p className="leading-[normal]">03 / balance</p>
      </div>
      <div className="flex h-[13px] items-center justify-center relative shrink-0 w-[16px]">
        <div className="-rotate-90 flex-none">
          <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] capitalize flex flex-col font-['Inconsolata:Regular',sans-serif] font-normal justify-center leading-[0] relative text-[25px] text-white whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
            <p className="leading-[normal]">↓</p>
          </div>
        </div>
      </div>
      <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Inconsolata:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#ccc] text-[25px] text-justify w-[510px]" style={{ fontVariationSettings: '"wdth" 100' }}>
        <p className="leading-[normal] mb-0">Design helps me think about people.</p>
        <p className="leading-[normal] mb-0">Development helps me think about systems.</p>
        <p className="leading-[normal]">The most interesting projects are usually the ones that need both.</p>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[118px] h-[494px] items-start left-[611px] top-1/2 w-[814px]">
      <Frame />
      <Frame1 />
      <Frame2 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="absolute h-[494px] left-[191px] top-[166px] w-[1425px]">
      <Frame3 />
      <div className="-translate-y-1/2 absolute h-[492px] left-0 mix-blend-luminosity top-1/2 w-[456px]" data-name="skull-effectapp 1">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[204.09%] left-[-62.1%] max-w-none top-[-49.51%] w-[220.24%]" src={imgSkullEffectapp1} />
        </div>
      </div>
    </div>
  );
}

export default function MacBookPro() {
  return (
    <div className="bg-[#1f1f1f] relative size-full" data-name="MacBook Pro 16' - 6">
      <Sidebar />
      <Frame4 />
    </div>
  );
}