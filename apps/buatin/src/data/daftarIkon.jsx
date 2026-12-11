import {
  ArrowDownTrayIcon,
  ArrowLeftIcon,
  BellIcon,
  BoltIcon,
  CalendarDaysIcon,
  ChartBarIcon,
  ChatBubbleLeftRightIcon,
  CheckCircleIcon,
  Cog6ToothIcon,
  DocumentTextIcon,
  FunnelIcon,
  HeartIcon,
  HomeIcon,
  InformationCircleIcon,
  LockClosedIcon,
  MagnifyingGlassIcon,
  PhotoIcon,
  PlusIcon,
  ShareIcon,
  ShoppingBagIcon,
  Squares2X2Icon,
  StarIcon,
  UserIcon,
  WalletIcon,
} from '@heroicons/react/24/outline';

import LucideArrowLeft from 'lucide-react/dist/esm/icons/arrow-left';
import LucideChartBar from 'lucide-react/dist/esm/icons/bar-chart-3';
import LucideBell from 'lucide-react/dist/esm/icons/bell';
import LucideCalendar from 'lucide-react/dist/esm/icons/calendar';
import LucideCheckCircle from 'lucide-react/dist/esm/icons/check-circle-2';
import LucideDownload from 'lucide-react/dist/esm/icons/download';
import LucideFileText from 'lucide-react/dist/esm/icons/file-text';
import LucideHeart from 'lucide-react/dist/esm/icons/heart';
import LucideHome from 'lucide-react/dist/esm/icons/home';
import LucideImage from 'lucide-react/dist/esm/icons/image';
import LucideInfo from 'lucide-react/dist/esm/icons/info';
import LucideLayoutGrid from 'lucide-react/dist/esm/icons/layout-grid';
import LucideLock from 'lucide-react/dist/esm/icons/lock';
import LucideMessage from 'lucide-react/dist/esm/icons/message-square';
import LucidePlus from 'lucide-react/dist/esm/icons/plus';
import LucideSearch from 'lucide-react/dist/esm/icons/search';
import LucideSettings from 'lucide-react/dist/esm/icons/settings';
import LucideShare from 'lucide-react/dist/esm/icons/share-2';
import LucideShoppingBag from 'lucide-react/dist/esm/icons/shopping-bag';
import LucideFilter from 'lucide-react/dist/esm/icons/sliders-horizontal';
import LucideStar from 'lucide-react/dist/esm/icons/star';
import LucideUser from 'lucide-react/dist/esm/icons/user';
import LucideWallet from 'lucide-react/dist/esm/icons/wallet';
import LucideBolt from 'lucide-react/dist/esm/icons/zap';

import { ArrowLeft as PhArrowLeft } from '@phosphor-icons/react/dist/icons/ArrowLeft';
import { Bell as PhBell } from '@phosphor-icons/react/dist/icons/Bell';
import { CalendarBlank as PhCalendar } from '@phosphor-icons/react/dist/icons/CalendarBlank';
import { ChartBar as PhChartBar } from '@phosphor-icons/react/dist/icons/ChartBar';
import { ChatCircleText as PhMessage } from '@phosphor-icons/react/dist/icons/ChatCircleText';
import { CheckCircle as PhCheckCircle } from '@phosphor-icons/react/dist/icons/CheckCircle';
import { DownloadSimple as PhDownload } from '@phosphor-icons/react/dist/icons/DownloadSimple';
import { FileText as PhFileText } from '@phosphor-icons/react/dist/icons/FileText';
import { GearSix as PhSettings } from '@phosphor-icons/react/dist/icons/GearSix';
import { Heart as PhHeart } from '@phosphor-icons/react/dist/icons/Heart';
import { House as PhHome } from '@phosphor-icons/react/dist/icons/House';
import { Image as PhImage } from '@phosphor-icons/react/dist/icons/Image';
import { Info as PhInfo } from '@phosphor-icons/react/dist/icons/Info';
import { Lightning as PhBolt } from '@phosphor-icons/react/dist/icons/Lightning';
import { Lock as PhLock } from '@phosphor-icons/react/dist/icons/Lock';
import { MagnifyingGlass as PhSearch } from '@phosphor-icons/react/dist/icons/MagnifyingGlass';
import { Plus as PhPlus } from '@phosphor-icons/react/dist/icons/Plus';
import { ShareNetwork as PhShare } from '@phosphor-icons/react/dist/icons/ShareNetwork';
import { ShoppingBag as PhShoppingBag } from '@phosphor-icons/react/dist/icons/ShoppingBag';
import { SlidersHorizontal as PhFilter } from '@phosphor-icons/react/dist/icons/SlidersHorizontal';
import { SquaresFour as PhLayoutGrid } from '@phosphor-icons/react/dist/icons/SquaresFour';
import { Star as PhStar } from '@phosphor-icons/react/dist/icons/Star';
import { User as PhUser } from '@phosphor-icons/react/dist/icons/User';
import { Wallet as PhWallet } from '@phosphor-icons/react/dist/icons/Wallet';

import IconAdjustmentsHorizontal from '@tabler/icons-react/icons/IconAdjustmentsHorizontal';
import IconArrowLeft from '@tabler/icons-react/icons/IconArrowLeft';
import IconBell from '@tabler/icons-react/icons/IconBell';
import IconBolt from '@tabler/icons-react/icons/IconBolt';
import IconCalendar from '@tabler/icons-react/icons/IconCalendar';
import IconChartBar from '@tabler/icons-react/icons/IconChartBar';
import IconCircleCheck from '@tabler/icons-react/icons/IconCircleCheck';
import IconDownload from '@tabler/icons-react/icons/IconDownload';
import IconFileText from '@tabler/icons-react/icons/IconFileText';
import IconHeart from '@tabler/icons-react/icons/IconHeart';
import IconHome from '@tabler/icons-react/icons/IconHome';
import IconInfoCircle from '@tabler/icons-react/icons/IconInfoCircle';
import IconLayoutGrid from '@tabler/icons-react/icons/IconLayoutGrid';
import IconLock from '@tabler/icons-react/icons/IconLock';
import IconMessage from '@tabler/icons-react/icons/IconMessage';
import IconPhoto from '@tabler/icons-react/icons/IconPhoto';
import IconPlus from '@tabler/icons-react/icons/IconPlus';
import IconSearch from '@tabler/icons-react/icons/IconSearch';
import IconSettings from '@tabler/icons-react/icons/IconSettings';
import IconShare from '@tabler/icons-react/icons/IconShare';
import IconShoppingBag from '@tabler/icons-react/icons/IconShoppingBag';
import IconStar from '@tabler/icons-react/icons/IconStar';
import IconUser from '@tabler/icons-react/icons/IconUser';
import IconWallet from '@tabler/icons-react/icons/IconWallet';

export const DAFTAR_SET_IKON = [
  { id: 'heroicons', label: 'Heroicons', keterangan: 'Garis halus 24px' },
  { id: 'lucide', label: 'Lucide', keterangan: 'Geometris ringan' },
  { id: 'phosphor', label: 'Phosphor', keterangan: 'Tegas fleksibel' },
  { id: 'tabler', label: 'Tabler Icons', keterangan: 'Rapi presisi' },
];

export const DAFTAR_IKON = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'cari', label: 'Cari' },
  { id: 'pengaturan', label: 'Pengaturan' },
  { id: 'pengguna', label: 'Pengguna' },
  { id: 'lonceng', label: 'Lonceng' },
  { id: 'tambah', label: 'Tambah' },
  { id: 'kembali', label: 'Kembali' },
  { id: 'bintang', label: 'Bintang' },
  { id: 'hati', label: 'Suka' },
  { id: 'dompet', label: 'Dompet' },
  { id: 'keranjang', label: 'Belanja' },
  { id: 'grafik', label: 'Grafik' },
  { id: 'kalender', label: 'Kalender' },
  { id: 'pesan', label: 'Pesan' },
  { id: 'dokumen', label: 'Dokumen' },
  { id: 'gambar', label: 'Gambar' },
  { id: 'kunci', label: 'Keamanan' },
  { id: 'ceklis', label: 'Selesai' },
  { id: 'info', label: 'Info' },
  { id: 'filter', label: 'Filter' },
  { id: 'bagikan', label: 'Bagikan' },
  { id: 'unduh', label: 'Unduh' },
  { id: 'kilat', label: 'Cepat' },
  { id: 'daftar', label: 'Menu Grid' },
];

const PETA_IKON = {
  heroicons: {
    beranda: HomeIcon,
    cari: MagnifyingGlassIcon,
    pengaturan: Cog6ToothIcon,
    pengguna: UserIcon,
    lonceng: BellIcon,
    tambah: PlusIcon,
    kembali: ArrowLeftIcon,
    bintang: StarIcon,
    hati: HeartIcon,
    dompet: WalletIcon,
    keranjang: ShoppingBagIcon,
    grafik: ChartBarIcon,
    kalender: CalendarDaysIcon,
    pesan: ChatBubbleLeftRightIcon,
    dokumen: DocumentTextIcon,
    gambar: PhotoIcon,
    kunci: LockClosedIcon,
    ceklis: CheckCircleIcon,
    info: InformationCircleIcon,
    filter: FunnelIcon,
    bagikan: ShareIcon,
    unduh: ArrowDownTrayIcon,
    kilat: BoltIcon,
    daftar: Squares2X2Icon,
  },
  lucide: {
    beranda: LucideHome,
    cari: LucideSearch,
    pengaturan: LucideSettings,
    pengguna: LucideUser,
    lonceng: LucideBell,
    tambah: LucidePlus,
    kembali: LucideArrowLeft,
    bintang: LucideStar,
    hati: LucideHeart,
    dompet: LucideWallet,
    keranjang: LucideShoppingBag,
    grafik: LucideChartBar,
    kalender: LucideCalendar,
    pesan: LucideMessage,
    dokumen: LucideFileText,
    gambar: LucideImage,
    kunci: LucideLock,
    ceklis: LucideCheckCircle,
    info: LucideInfo,
    filter: LucideFilter,
    bagikan: LucideShare,
    unduh: LucideDownload,
    kilat: LucideBolt,
    daftar: LucideLayoutGrid,
  },
  phosphor: {
    beranda: PhHome,
    cari: PhSearch,
    pengaturan: PhSettings,
    pengguna: PhUser,
    lonceng: PhBell,
    tambah: PhPlus,
    kembali: PhArrowLeft,
    bintang: PhStar,
    hati: PhHeart,
    dompet: PhWallet,
    keranjang: PhShoppingBag,
    grafik: PhChartBar,
    kalender: PhCalendar,
    pesan: PhMessage,
    dokumen: PhFileText,
    gambar: PhImage,
    kunci: PhLock,
    ceklis: PhCheckCircle,
    info: PhInfo,
    filter: PhFilter,
    bagikan: PhShare,
    unduh: PhDownload,
    kilat: PhBolt,
    daftar: PhLayoutGrid,
  },
  tabler: {
    beranda: IconHome,
    cari: IconSearch,
    pengaturan: IconSettings,
    pengguna: IconUser,
    lonceng: IconBell,
    tambah: IconPlus,
    kembali: IconArrowLeft,
    bintang: IconStar,
    hati: IconHeart,
    dompet: IconWallet,
    keranjang: IconShoppingBag,
    grafik: IconChartBar,
    kalender: IconCalendar,
    pesan: IconMessage,
    dokumen: IconFileText,
    gambar: IconPhoto,
    kunci: IconLock,
    ceklis: IconCircleCheck,
    info: IconInfoCircle,
    filter: IconAdjustmentsHorizontal,
    bagikan: IconShare,
    unduh: IconDownload,
    kilat: IconBolt,
    daftar: IconLayoutGrid,
  },
};

export function IkonKanvas({ nama = 'bintang', setIkon = 'heroicons', ukuran = 22, kelas = '' }) {
  const grup = PETA_IKON[setIkon] || PETA_IKON.heroicons;
  const Komponen = grup[nama] || grup.bintang || StarIcon;

  if (setIkon === 'phosphor') {
    return <Komponen size={ukuran} weight="regular" className={kelas} aria-hidden="true" />;
  }
  if (setIkon === 'tabler') {
    return <Komponen size={ukuran} stroke={1.8} className={kelas} aria-hidden="true" />;
  }
  if (setIkon === 'lucide') {
    return <Komponen size={ukuran} strokeWidth={1.8} className={kelas} aria-hidden="true" />;
  }
  return <Komponen width={ukuran} height={ukuran} className={kelas} aria-hidden="true" />;
}
