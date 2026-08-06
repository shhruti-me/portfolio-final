export default function SideDropdownMenu() {
  return (
    <div className="[word-break:break-word] bg-[#1f1f1f] font-['Inconsolata:Medium',sans-serif] font-medium leading-[normal] relative size-full text-[12px] text-white uppercase whitespace-nowrap" data-name="side dropdown menu">
      <p className="absolute left-[calc(50%-91.5px)] top-[38px]" style={{ fontVariationSettings: '"wdth" 100' }}>
        Technical resume →
      </p>
      <p className="absolute left-[calc(50%-91.5px)] top-[74px]" style={{ fontVariationSettings: '"wdth" 100' }}>
        DESIGN resume →
      </p>
    </div>
  );
}