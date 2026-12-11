import { toPng } from 'html-to-image';
import { namaBerkasAman } from './proyekJson.js';

export async function eksporKanvasPng(elemenDom, namaProyek, namaLayar) {
  if (!elemenDom) {
    throw new Error('Area kanvas tidak ditemukan.');
  }

  const urlData = await toPng(elemenDom, {
    pixelRatio: 2,
    cacheBust: true,
    filter: (node) => {
      if (node instanceof HTMLElement && node.dataset?.abaikanEkspor === 'true') {
        return false;
      }
      return true;
    },
  });

  const tautan = document.createElement('a');
  tautan.download = `${namaBerkasAman(namaProyek)}-${namaBerkasAman(namaLayar)}.png`;
  tautan.href = urlData;
  document.body.appendChild(tautan);
  tautan.click();
  document.body.removeChild(tautan);
}
