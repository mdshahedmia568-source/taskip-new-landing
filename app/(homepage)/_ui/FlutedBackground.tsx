/** Green fluted-glass backdrop used behind product shots (Figma "Section": gradient + 12 column strips). */
export default function FlutedBackground() {
  const widths = [...Array(11).fill(109), 121];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0" style={{ top: '-17.875%', height: '168.75%' }}>
      <div className="absolute inset-0 bg-linear-to-b from-white from-[17.8%] via-[#A8C9C0] via-[42%] to-[rgba(39,104,86,0.57)] to-[71.2%]" />
      <div className="absolute inset-x-0 top-0 flex" style={{ height: '93.1%' }}>
        {widths.map((w, i) => (
          <div
            key={i}
            className="h-full bg-white/[0.01] shadow-[inset_0_4px_80.9px_rgba(0,0,0,0.16)]"
            style={{ width: `${(w / 1320) * 100}%` }}
          />
        ))}
      </div>
    </div>
  );
}
