import imgNeat1 from "./e4cc201e72eb099b6e27c605e9e89bd3ad026d3f.png";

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

function Frame2() {
  return (
    <div className="[word-break:break-word] h-[276px] leading-[0] relative shrink-0 text-white w-[510px] whitespace-nowrap">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Calgary_Serial:Regular',sans-serif] justify-center left-0 not-italic text-[80px] top-[39.5px] uppercase">
        <p className="leading-[normal]">ABOUT</p>
      </div>
      <div className="-translate-y-1/2 [text-box-edge:cap_alphabetic] [text-box-trim:trim-both] absolute capitalize flex flex-col font-['Inconsolata:Medium',sans-serif] font-medium justify-center left-0 text-[30px] text-justify top-[204.5px]" style={{ fontVariationSettings: '"wdth" 100' }}>
        <p className="leading-[normal] mb-0">hello. i’m shruti.</p>
        <p className="leading-[normal] mb-0">And I like things that make sense.</p>
        <p className="leading-[normal] mb-0">Interfaces.</p>
        <p className="leading-[normal] mb-0">Systems.</p>
        <p className="leading-[normal]">Occasionally people.</p>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[16px]">
      <div className="flex h-[13px] items-center justify-center relative shrink-0 w-[16px]">
        <div className="-rotate-90 flex-none">
          <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] capitalize flex flex-col font-['Inconsolata:Regular',sans-serif] font-normal justify-center leading-[0] relative text-[25px] text-white whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
            <p className="leading-[normal]">↓</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="h-[164px] relative shrink-0 w-[510px]">
      <div className="-translate-y-1/2 [text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] absolute capitalize flex flex-col font-['Inconsolata:Regular',sans-serif] font-normal justify-center leading-[0] left-0 text-[25px] text-justify text-white top-[117px] w-[510px]" style={{ fontVariationSettings: '"wdth" 100' }}>
        <p className="leading-[normal] mb-0">A designer and developer interested in thoughtful digital experiences.</p>
        <p className="leading-[normal]">Currently exploring generative AI, design systems, and creative technology.</p>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex gap-[176px] items-center justify-center left-1/2 top-1/2">
      <Frame2 />
      <Frame3 />
      <Frame1 />
    </div>
  );
}

export default function MacBookPro() {
  return (
    <div className="bg-[#1f1f1f] relative size-full" data-name="MacBook Pro 16' - 4">
      <div className="absolute h-[826px] left-[96px] top-0 w-[1676px]" data-name="neat 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgNeat1} />
      </div>
      <Sidebar />
      <Frame />
    </div>
  );
}