import Lembar from './Lembar.jsx';

export default function Konfirmasi({
  terbuka,
  padaTutup,
  padaKonfirmasi,
  judul = 'Konfirmasi',
  pesan,
  labelBatal = 'Batal',
  labelSetuju = 'Lanjut',
  bahaya = false,
}) {
  return (
    <Lembar
      terbuka={terbuka}
      padaTutup={padaTutup}
      judul={judul}
      kaki={
        <>
          <button
            type="button"
            className="ui-tombol ui-tombol--sekunder ui-tombol--ringkas"
            onClick={padaTutup}
          >
            {labelBatal}
          </button>
          <button
            type="button"
            className={`ui-tombol ui-tombol--ringkas ${
              bahaya ? 'ui-tombol--bahaya' : 'ui-tombol--utama'
            }`}
            onClick={() => {
              padaKonfirmasi?.();
              padaTutup?.();
            }}
          >
            {labelSetuju}
          </button>
        </>
      }
    >
      <p style={{ margin: 0, color: 'var(--teks-sekunder)' }}>{pesan}</p>
    </Lembar>
  );
}
