export default function TabSegmen({
  nilai,
  pilihan = [],
  padaUbah,
  lebarPenuh = false,
  labelAria = 'Pilihan tab',
  kelasTambahan = '',
}) {
  const tanganiKey = (e, idx) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const arah = e.key === 'ArrowRight' ? 1 : -1;
    const berikut = (idx + arah + pilihan.length) % pilihan.length;
    padaUbah?.(pilihan[berikut].nilai);
  };

  return (
    <div
      role="tablist"
      aria-label={labelAria}
      className={`ui-tab-segmen${lebarPenuh ? ' ui-tab-segmen--penuh' : ''} ${kelasTambahan}`.trim()}
    >
      {pilihan.map((item, idx) => {
        const aktif = item.nilai === nilai;
        return (
          <button
            key={String(item.nilai)}
            type="button"
            role="tab"
            aria-selected={aktif}
            className={`ui-tab-segmen__item${aktif ? ' ui-tab-segmen__item--aktif' : ''}`}
            onClick={() => padaUbah?.(item.nilai)}
            onKeyDown={(e) => tanganiKey(e, idx)}
          >
            {item.ikon ? item.ikon : null}
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
