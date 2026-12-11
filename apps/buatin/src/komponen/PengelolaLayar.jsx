import { useState } from 'react';
import {
  DocumentDuplicateIcon,
  PencilSquareIcon,
  PlusIcon,
  TrashIcon,
} from '@heroicons/react/24/outline';
import { Konfirmasi, Lembar, Pill } from '@bersama/ui';

export default function PengelolaLayar({
  terbuka,
  padaTutup,
  proyek,
  padaUbahNamaProyek,
  padaPilihLayar,
  padaTambahLayar,
  padaDuplikatLayar,
  padaGantiNamaLayar,
  padaHapusLayar,
}) {
  const [namaBaru, setNamaBaru] = useState('');
  const [idEdit, setIdEdit] = useState(null);
  const [teksEdit, setTeksEdit] = useState('');
  const [layarHapus, setLayarHapus] = useState(null);

  const kirimTambah = (e) => {
    e.preventDefault();
    const nama = namaBaru.trim() || `Layar ${proyek.daftarLayar.length + 1}`;
    padaTambahLayar(nama);
    setNamaBaru('');
  };

  const simpanNama = (id) => {
    const bersih = teksEdit.trim();
    if (bersih) padaGantiNamaLayar(id, bersih);
    setIdEdit(null);
    setTeksEdit('');
  };

  return (
    <>
      <Lembar terbuka={terbuka} padaTutup={padaTutup} judul="Pengelola Layar">
        <div className="tumpuk-sedang">
          <div>
            <label htmlFor="nama-proyek-input" className="ui-label">
              Nama Proyek
            </label>
            <input
              id="nama-proyek-input"
              type="text"
              className="ui-isian"
              value={proyek.nama}
              onChange={(e) => padaUbahNamaProyek(e.target.value)}
              placeholder="Nama proyek"
            />
          </div>

          <form onSubmit={kirimTambah} className="baris-form-rapat">
            <input
              type="text"
              className="ui-isian"
              value={namaBaru}
              onChange={(e) => setNamaBaru(e.target.value)}
              placeholder="Nama layar baru (contoh: Profil)"
              aria-label="Nama layar baru"
            />
            <button type="submit" className="ui-tombol ui-tombol--utama ui-tombol--ringkas">
              <PlusIcon width={18} height={18} aria-hidden="true" />
              <span>Tambah</span>
            </button>
          </form>

          <div className="daftar-layar-kelola">
            {proyek.daftarLayar.map((layar) => {
              const aktif = layar.id === proyek.layarAktifId;
              const sedangEdit = idEdit === layar.id;

              return (
                <div
                  key={layar.id}
                  className={`kartu-layar${aktif ? ' kartu-layar--aktif' : ''}`}
                >
                  {sedangEdit ? (
                    <div className="baris-form-rapat" style={{ flex: 1 }}>
                      <input
                        type="text"
                        className="ui-isian"
                        value={teksEdit}
                        autoFocus
                        onChange={(e) => setTeksEdit(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') simpanNama(layar.id);
                          if (e.key === 'Escape') setIdEdit(null);
                        }}
                      />
                      <button
                        type="button"
                        className="ui-tombol ui-tombol--utama ui-tombol--ringkas"
                        onClick={() => simpanNama(layar.id)}
                      >
                        Simpan
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="kartu-layar__pilih"
                      onClick={() => {
                        padaPilihLayar(layar.id);
                        padaTutup();
                      }}
                    >
                      <span className="kartu-layar__nama">{layar.nama}</span>
                      <div className="baris-ringkas">
                        <Pill varian={aktif ? 'utama' : 'netral'}>
                          {layar.elemen.length} elemen
                        </Pill>
                      </div>
                    </button>
                  )}

                  {!sedangEdit ? (
                    <div className="kartu-layar__aksi">
                      <button
                        type="button"
                        className="ui-tombol ui-tombol--halus ui-tombol--ikon"
                        onClick={() => {
                          setIdEdit(layar.id);
                          setTeksEdit(layar.nama);
                        }}
                        aria-label={`Ganti nama ${layar.nama}`}
                      >
                        <PencilSquareIcon width={17} height={17} />
                      </button>
                      <button
                        type="button"
                        className="ui-tombol ui-tombol--halus ui-tombol--ikon"
                        onClick={() => padaDuplikatLayar(layar.id)}
                        aria-label={`Duplikat ${layar.nama}`}
                      >
                        <DocumentDuplicateIcon width={17} height={17} />
                      </button>
                      <button
                        type="button"
                        disabled={proyek.daftarLayar.length <= 1}
                        className="ui-tombol ui-tombol--bahaya-halus ui-tombol--ikon"
                        onClick={() => setLayarHapus(layar)}
                        aria-label={`Hapus ${layar.nama}`}
                      >
                        <TrashIcon width={17} height={17} />
                      </button>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </Lembar>

      <Konfirmasi
        terbuka={Boolean(layarHapus)}
        padaTutup={() => setLayarHapus(null)}
        padaKonfirmasi={() => {
          if (layarHapus) padaHapusLayar(layarHapus.id);
        }}
        judul="Hapus Layar"
        pesan={`Layar "${layarHapus?.nama || ''}" beserta seluruh elemennya akan dihapus.`}
        labelSetuju="Hapus"
        bahaya
      />
    </>
  );
}
