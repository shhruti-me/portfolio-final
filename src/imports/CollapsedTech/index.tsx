function MenuItem() {
  return (
    <div className="relative shrink-0 w-full" data-name="Menu item">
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
      <div aria-hidden className="absolute border-[#f5f5f5] border-l-2 border-solid inset-0 pointer-events-none" />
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
    <div className="absolute border-[#ccc] border-r border-solid h-[782px] left-0 overflow-clip top-0 w-[96px]" data-name="Sidebar">
      <p className="[word-break:break-word] absolute font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[normal] left-[calc(50%-13.5px)] text-[32px] text-white top-[30px] whitespace-nowrap">S.</p>
      <Menu />
    </div>
  );
}

function Frame() {
  return (
    <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] relative shrink-0 text-white w-full whitespace-nowrap">
      <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold relative shrink-0 text-[100px]">01/ AGENTX</p>
      <p className="font-['Inconsolata:Medium',sans-serif] font-medium relative shrink-0 text-[12px]" style={{ fontVariationSettings: '"wdth" 100' }}>
        View on GitHub →
      </p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col items-start py-[10px] relative shrink-0 w-full">
      <div aria-hidden className="absolute border-[#ccc] border-b border-solid inset-0 pointer-events-none" />
      <Frame />
    </div>
  );
}

function Frame4() {
  return (
    <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] relative shrink-0 text-white w-full whitespace-nowrap">
      <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold relative shrink-0 text-[100px]">02/ AUTHX</p>
      <p className="font-['Inconsolata:Medium',sans-serif] font-medium relative shrink-0 text-[12px]" style={{ fontVariationSettings: '"wdth" 100' }}>
        View on GitHub →
      </p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col items-start py-[10px] relative shrink-0 w-full">
      <div aria-hidden className="absolute border-[#ccc] border-b border-solid inset-0 pointer-events-none" />
      <Frame4 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] relative shrink-0 text-white w-full whitespace-nowrap">
      <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold relative shrink-0 text-[100px]">03/ CRISISNET</p>
      <p className="font-['Inconsolata:Medium',sans-serif] font-medium relative shrink-0 text-[12px]" style={{ fontVariationSettings: '"wdth" 100' }}>
        View on GitHub →
      </p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col items-start py-[10px] relative shrink-0 w-full">
      <div aria-hidden className="absolute border-[#ccc] border-b border-solid inset-0 pointer-events-none" />
      <Frame6 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] relative shrink-0 text-white w-full whitespace-nowrap">
      <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold relative shrink-0 text-[100px]">01/ PLOTLINES</p>
      <p className="font-['Inconsolata:Medium',sans-serif] font-medium relative shrink-0 text-[12px]" style={{ fontVariationSettings: '"wdth" 100' }}>
        View on GitHub →
      </p>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col items-start py-[10px] relative shrink-0 w-full">
      <div aria-hidden className="absolute border-[#ccc] border-b border-solid inset-0 pointer-events-none" />
      <Frame8 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col items-start left-[calc(50%+45.5px)] top-1/2 w-[1082px]">
      <Frame1 />
      <Frame2 />
      <Frame5 />
      <Frame7 />
    </div>
  );
}

export default function CollapsedTech() {
  return (
    <div className="bg-[#1f1f1f] relative size-full" data-name="collapsed tech">
      <Sidebar />
      <Frame3 />
      <p className="[word-break:break-word] absolute font-['Inconsolata:Medium',sans-serif] font-medium leading-[normal] left-[136px] text-[12px] text-white top-[51px] uppercase whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
        A record of things I wanted to understand:
        <br aria-hidden />
        <br aria-hidden />
      </p>
    </div>
  );
}