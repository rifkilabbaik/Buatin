import { PlusIcon } from '@heroicons/react/24/outline';

export default function TombolTambah({
  padaKlik,
  label = 'Tambah',
  tampilkanTeks = false,
  kelasTambahan = '',
}) {
  return (
    <button
      type="button"
      className={`ui-tombol-tambah ${kelasTambahan}`.trim()}
      onClick={padaKlik}
      aria-label={label}
    >
      <PlusIcon width={24} height={24} aria-hidden="true" />
      {tampilkanTeks ? <span>{label}</span> : null}
    </button>
  );
}
