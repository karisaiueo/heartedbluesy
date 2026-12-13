import { PHOTO_SLOT_LABELS } from '@/lib/card-content';

const TARGET_OPTIONS = [
  { value: 'loveLetters', label: 'Love Letters' },
  { value: 'snapShoot', label: 'Snap Shoot' },
  { value: 'lastButNotLeast', label: 'Last But Not Least' },
];

const PHOTO_SLOT_OPTIONS = Object.entries(PHOTO_SLOT_LABELS).map(([value, label]) => ({
  value,
  label,
}));

/**
 * Declarative description of every editable section. The editor renders these
 * entries generically, so adding a new content field only means adding a row
 * here (plus the field in `lib/card-content.js`).
 */
export const SECTION_FIELDS = {
  opening: [
    { type: 'text', key: 'kicker', label: 'Teks kecil di atas judul', hint: 'Contoh: TODAY IS OUR' },
    { type: 'text', key: 'heading', label: 'Judul besar' },
    { type: 'text', key: 'date', label: 'Tanggal' },
    { type: 'text', key: 'names', label: 'Nama / pasangan' },
    { type: 'text', key: 'nextLabel', label: 'Label tombol Next' },
    { type: 'image', key: 'photo1', label: 'Foto atas' },
    { type: 'image', key: 'photo2', label: 'Foto bawah' },
    { type: 'checkbox', key: 'grayscale', label: 'Tampilkan foto hitam putih' },
    { type: 'color', key: 'background', label: 'Warna latar halaman' },
    { type: 'color', key: 'textColor', label: 'Warna teks' },
  ],

  favoritePerson: [
    { type: 'image', key: 'loveHero', label: 'Tulisan “Love” di belakang' },
    { type: 'image', key: 'photo1', label: 'Foto polaroid 1' },
    { type: 'image', key: 'photo2', label: 'Foto polaroid 2' },
    { type: 'image', key: 'flower', label: 'Bunga hiasan' },
    { type: 'text', key: 'heading', label: 'Judul' },
    { type: 'textarea', key: 'message', label: 'Pesan', rows: 9 },
    { type: 'text', key: 'backLabel', label: 'Label tombol Back' },
    { type: 'text', key: 'nextLabel', label: 'Label tombol Next' },
    { type: 'checkbox', key: 'grayscale', label: 'Tampilkan foto hitam putih' },
  ],

  letterhead: [
    { type: 'text', key: 'heading', label: 'Judul' },
    { type: 'text', key: 'hint', label: 'Petunjuk di bawah amplop' },
    {
      type: 'object-list',
      key: 'gifts',
      label: 'Daftar hadiah',
      itemLabel: (index) => `Hadiah ${index + 1}`,
      fields: [
        { type: 'text', key: 'label', label: 'Teks' },
        { type: 'select', key: 'target', label: 'Halaman tujuan', options: TARGET_OPTIONS },
      ],
    },
  ],

  loveLetters: [
    { type: 'image', key: 'star', label: 'Bintang hiasan' },
    { type: 'image', key: 'cupid', label: 'Cupid hiasan' },
    { type: 'image', key: 'clip', label: 'Penjepit kertas' },
    { type: 'text', key: 'introKicker', label: 'Teks kecil pembuka' },
    { type: 'text', key: 'introHeading', label: 'Judul pembuka' },
    {
      type: 'text-list',
      key: 'intro',
      label: 'Paragraf pembuka',
      itemLabel: (index) => `Paragraf ${index + 1}`,
      multiline: true,
      rows: 6,
    },
    {
      type: 'image-list',
      key: 'strip',
      label: 'Foto strip',
      itemLabel: (index) => `Foto ${index + 1}`,
    },
    { type: 'text', key: 'calendarTitle', label: 'Judul kalender' },
    {
      type: 'text-list',
      key: 'calendarLines',
      label: 'Baris keterangan kalender',
      itemLabel: (index) => `Baris ${index + 1}`,
      multiline: true,
      rows: 2,
    },
    {
      type: 'text-list',
      key: 'calendarDays',
      label: 'Tanggal di kalender',
      itemLabel: (index) => `Tanggal ${index + 1}`,
    },
    { type: 'image', key: 'polaroid1', label: 'Polaroid 1' },
    { type: 'image', key: 'polaroid2', label: 'Polaroid 2' },
    {
      type: 'text-list',
      key: 'quoteLines',
      label: 'Tulisan quote',
      itemLabel: (index) => `Baris ${index + 1}`,
    },
    {
      type: 'text-list',
      key: 'outro',
      label: 'Paragraf penutup',
      itemLabel: (index) => `Paragraf ${index + 1}`,
      multiline: true,
      rows: 6,
    },
    { type: 'text', key: 'continueLabel', label: 'Label tombol Continue' },
    { type: 'checkbox', key: 'grayscale', label: 'Tampilkan foto hitam putih' },
  ],

  snapShoot: [
    { type: 'image', key: 'star', label: 'Bintang hiasan' },
    { type: 'image', key: 'cupid', label: 'Cupid hiasan' },
    { type: 'text', key: 'heading', label: 'Judul' },
    { type: 'text', key: 'subtitle', label: 'Subjudul' },
    { type: 'text', key: 'backdropTop', label: 'Tulisan latar atas' },
    { type: 'text', key: 'backdropBottom', label: 'Tulisan latar bawah' },
    { type: 'text', key: 'closing', label: 'Kalimat penutup' },
    { type: 'text', key: 'continueLabel', label: 'Label tombol Continue' },
    {
      type: 'photo-map',
      key: 'photos',
      label: 'Foto yang tersedia',
      hint: 'Foto ini dipakai oleh polaroid di bawah.',
    },
    {
      type: 'polaroid-list',
      key: 'polaroids',
      label: 'Susunan polaroid',
      hint: 'Pilih foto dan atur kemiringannya.',
    },
    { type: 'checkbox', key: 'grayscale', label: 'Tampilkan foto hitam putih' },
  ],

  lastButNotLeast: [
    { type: 'image', key: 'loveHero', label: 'Tulisan “Love” di belakang' },
    { type: 'image', key: 'loveLeft', label: 'Tulisan “Love” kiri bawah' },
    { type: 'image', key: 'loveRight', label: 'Tulisan “Love” kanan bawah' },
    { type: 'image', key: 'star', label: 'Bintang hiasan' },
    { type: 'image', key: 'clip', label: 'Penjepit kertas' },
    { type: 'text', key: 'heading', label: 'Judul' },
    {
      type: 'text-list',
      key: 'paragraphs',
      label: 'Paragraf',
      itemLabel: (index) => `Paragraf ${index + 1}`,
      multiline: true,
      rows: 8,
    },
    {
      type: 'image-list',
      key: 'strip',
      label: 'Foto strip',
      itemLabel: (index) => `Foto ${index + 1}`,
    },
    { type: 'text', key: 'closing', label: 'Kalimat penutup' },
    { type: 'text', key: 'continueLabel', label: 'Label tombol Continue' },
    { type: 'checkbox', key: 'grayscale', label: 'Tampilkan foto hitam putih' },
  ],

  ending: [
    { type: 'text', key: 'line1', label: 'Baris pertama pada hati' },
    { type: 'text', key: 'line2', label: 'Baris kedua pada hati' },
    { type: 'color', key: 'background', label: 'Warna latar halaman' },
    { type: 'color', key: 'textColor', label: 'Warna teks' },
  ],
};

export { PHOTO_SLOT_OPTIONS };
