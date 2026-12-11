import {
  AdjustmentsHorizontalIcon,
  ArrowUpTrayIcon,
  Squares2X2Icon,
  ViewColumnsIcon,
} from '@heroicons/react/24/outline';
import { TombolTambah } from '@bersama/ui';

const ITEM_MENU = [
  { id: 'kanvas', label: 'Kanvas', Ikon: ViewColumnsIcon },
  { id: 'elemen', label: 'Elemen', Ikon: Squares2X2Icon },
  { id: 'gaya', label: 'Gaya', Ikon: AdjustmentsHorizontalIcon },
  { id: 'ekspor', label: 'Ekspor', Ikon: ArrowUpTrayIcon },
];

export default function MenuBawahHp({ tabAktif, padaPilihTab, padaTambahCepat }) {
  return (
    <>
      <div className="fab-hp">
        <TombolTambah padaKlik={padaTambahCepat} label="Tambah elemen" />
      </div>

      <nav className="menu-bawah-hp" aria-label="Navigasi utama HP">
        {ITEM_MENU.map(({ id, label, Ikon }) => {
          const aktif = tabAktif === id;
          return (
            <button
              key={id}
              type="button"
              className={`menu-bawah-hp__item${aktif ? ' menu-bawah-hp__item--aktif' : ''}`}
              onClick={() => padaPilihTab(id)}
              aria-current={aktif ? 'page' : undefined}
            >
              <Ikon width={22} height={22} aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
