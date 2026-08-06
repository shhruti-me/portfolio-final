import imgAntlersEffectapp1 from "./af51528dae353383a00152e711044d6bfdc540c7.png";
import imgHeartEffectapp1 from "./997a80a708bf8a1ce566f731940567a6202ae449.png";
import imgPomegranateEffectapp1 from "./9f0e1e5784074bfd066164db142c86fddab0968d.png";
import imgSkullEffectapp1 from "./0c899ee83fefe39c11be35230d7584da217f716a.png";
import imgKnifeEffectapp1 from "./d25cc12c24eeac72173a5d099a49fbdb5cc8aed5.png";
import imgTeacupEffectapp1 from "./56376496d10c9318ba490e9f3057eed82dbf4f13.png";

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
    <div className="absolute h-[681px] left-[-1932px] top-0 w-[1917px]">
      <div className="absolute h-[681px] left-[366px] mix-blend-luminosity top-0 w-[454px]" data-name="antlers-effectapp 1">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAntlersEffectapp1} />
        </div>
      </div>
      <div className="absolute left-0 mix-blend-luminosity size-[315px] top-0" data-name="heart-effectapp 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeartEffectapp1} />
      </div>
      <div className="absolute left-[870px] mix-blend-luminosity size-[681px] top-0" data-name="pomegranate-effectapp 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPomegranateEffectapp1} />
      </div>
      <div className="absolute left-0 mix-blend-luminosity size-[315px] top-[366px]" data-name="skull-effectapp 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgSkullEffectapp1} />
      </div>
      <div className="absolute left-[1602px] mix-blend-luminosity size-[315px] top-0" data-name="knife-effectapp 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgKnifeEffectapp1} />
      </div>
      <div className="absolute left-[1602px] mix-blend-luminosity size-[315px] top-[366px]" data-name="teacup-effectapp 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgTeacupEffectapp1} />
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute h-[681px] left-[130px] overflow-x-auto overflow-y-clip top-[62px] w-[1551px]">
      <Frame />
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute h-[454px] left-[201px] mix-blend-exclusion top-[175px] w-[1370px]">
      <div className="-translate-y-1/2 [text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] absolute flex flex-col font-['Space_Grotesk:Bold',sans-serif] font-bold justify-center leading-[0] left-0 mix-blend-exclusion text-[100px] text-white top-[227px] uppercase w-[1370px]">
        <p className="leading-[normal]">You entered the foyer of my mind and stumbled down the hall of my beginnings.</p>
      </div>
    </div>
  );
}

export default function MacBookPro() {
  return (
    <div className="bg-[#1f1f1f] relative size-full" data-name="MacBook Pro 16' - 3">
      <Sidebar />
      <Frame2 />
      <Frame1 />
    </div>
  );
}