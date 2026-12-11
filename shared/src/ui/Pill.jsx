export default function Pill({ children, varian = 'netral', kelasTambahan = '' }) {
  return <span className={`ui-pill ui-pill--${varian} ${kelasTambahan}`.trim()}>{children}</span>;
}
