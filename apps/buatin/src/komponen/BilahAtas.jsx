import {
  ArrowUpTrayIcon,
  Cog6ToothIcon,
  ComputerDesktopIcon,
  DevicePhoneMobileIcon,
  RectangleStackIcon,
  Squares2X2Icon,
} from '@heroicons/react/24/outline';
import { TabSegmen } from '@bersama/ui';

export default function BilahAtas({
  proyek,
  layarAktif,
  padaUbahPerangkat,
  padaUbahMode,
  padaBukaLayar,
  padaBukaEkspor,
  padaBukaPengaturan,
}) {
  return (
    <header className="bilah-atas">
      <div className="bilah-atas__kiri">
        <div className="merek">
          <span className="merek__ikon" aria-hidden="true">
            <Squares2X2Icon width={20} height={20} />
          </span>
          <div className="merek__teks">
            <span className="merek__nama">Buatin</span>
            <span className="merek__sub">{proyek.nama}</span>
          </div>
        </div>

        <button
          type="button"
          className="ui-tombol ui-tombol--sekunder ui-tombol--ringkas tombol-layar"
          onClick={padaBukaLayar}
          aria-label="Kelola layar proyek"
        >
          <RectangleStackIcon width={18} height={18} aria-hidden="true" />
          <span className="tombol-layar__nama">{layarAktif?.nama || 'Beranda'}</span>
          <span className="tombol-layar__jumlah">{proyek.daftarLayar.length}</span>
        </button>
      </div>

      <div className="bilah-atas__tengah">
        <TabSegmen
          nilai={proyek.targetPerangkat}
          padaUbah={padaUbahPerangkat}
          labelAria="Ukuran perangkat kanvas"
          pilihan={[
            {
              nilai: 'hp',
              label: 'HP',
              ikon: <DevicePhoneMobileIcon width={16} height={16} aria-hidden="true" />,
            },
            {
              nilai: 'desktop',
              label: 'Desktop',
              ikon: <ComputerDesktopIcon width={16} height={16} aria-hidden="true" />,
            },
          ]}
        />

        <TabSegmen
          nilai={proyek.modeTataLetak}
          padaUbah={padaUbahMode}
          labelAria="Mode tata letak kanvas"
          pilihan={[
            { nilai: 'auto', label: 'Auto' },
            { nilai: 'bebas', label: 'Bebas' },
            { nilai: 'gabungan', label: 'Gabungan' },
          ]}
        />
      </div>

      <div className="bilah-atas__kanan">
        <button
          type="button"
          className="ui-tombol ui-tombol--utama ui-tombol--ringkas bilah-atas__ekspor"
          onClick={padaBukaEkspor}
        >
          <ArrowUpTrayIcon width={18} height={18} aria-hidden="true" />
          <span>Ekspor</span>
        </button>

        <button
          type="button"
          className="ui-tombol ui-tombol--sekunder ui-tombol--ikon"
          onClick={padaBukaPengaturan}
          aria-label="Buka Pengaturan"
        >
          <Cog6ToothIcon width={20} height={20} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
