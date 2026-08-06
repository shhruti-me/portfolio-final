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
      <div aria-hidden className="absolute border-[#f5f5f5] border-l-2 border-solid inset-0 pointer-events-none" />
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
    <div className="content-stretch flex font-['Inconsolata:Medium',sans-serif] font-medium gap-[40px] items-start leading-[normal] relative shrink-0 text-[20px] w-[823px] whitespace-nowrap">
      <p className="relative shrink-0" style={{ fontVariationSettings: '"wdth" 100' }}>
        email →
      </p>
      <p className="relative shrink-0" style={{ fontVariationSettings: '"wdth" 100' }}>
        linkedin →
      </p>
      <p className="relative shrink-0" style={{ fontVariationSettings: '"wdth" 100' }}>
        GITHUB →
      </p>
      <p className="relative shrink-0" style={{ fontVariationSettings: '"wdth" 100' }}>
        CONTRA →
      </p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="-translate-y-1/2 [word-break:break-word] absolute content-stretch flex flex-col gap-[101px] items-start left-[172px] text-[#ccc] top-[calc(50%-8.5px)] uppercase">
      <div className="font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[0] relative shrink-0 text-[70px] w-[853px]">
        <p className="leading-[normal] mb-0">{`If you've come this far,`}</p>
        <p className="leading-[normal]">we should probably say hello.</p>
      </div>
      <Frame />
    </div>
  );
}

export default function Agentx() {
  return (
    <div className="bg-[#1f1f1f] relative size-full" data-name="agentx">
      <Sidebar />
      <Frame1 />
    </div>
  );
}