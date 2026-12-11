import { InboxIcon } from '@heroicons/react/24/outline';

export default function StateKosong({ ikon, judul, deskripsi, aksi }) {
  return (
    <div className="ui-kosong">
      <div className="ui-kosong__ikon" aria-hidden="true">
        {ikon || <InboxIcon width={24} height={24} />}
      </div>
      <h3 className="ui-kosong__judul">{judul}</h3>
      {deskripsi ? <p className="ui-kosong__deskripsi">{deskripsi}</p> : null}
      {aksi ? <div>{aksi}</div> : null}
    </div>
  );
}
