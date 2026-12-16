// levels.js — the three scenes and where their seven differences hide.
// Coordinates are panel-local: each picture is PANEL_W x PANEL_H, and the
// scene painters in scene-*.js draw the right panel altered at exactly
// these spots. `label` is announced when a difference is found.

export const PANEL_W = 600;
export const PANEL_H = 560;
export const DIFFS_PER_LEVEL = 7;
export const LEVEL_SECONDS = 180;
export const HINTS_PER_LEVEL = 3;

export const LEVELS = [
  {
    id: 'pasar-malam',
    name: 'Pasar Malam',
    subtitle: 'Lentera, sate, dan kucing penjaga lapak',
    accent: '#ffb84d',
    differences: [
      { x: 462, y: 50, r: 30, label: 'Bintang ekstra di dekat bulan' },
      { x: 300, y: 214, r: 42, label: 'Lentera tengah berganti warna' },
      { x: 248, y: 148, r: 34, label: 'Balon ungu menghilang' },
      { x: 90, y: 364, r: 28, label: 'Jeruk berubah jadi apel hijau' },
      { x: 463, y: 274, r: 34, label: 'Satu garis tenda terbalik warnanya' },
      { x: 300, y: 328, r: 48, label: 'Papan menu berganti tulisan' },
      { x: 300, y: 484, r: 28, label: 'Lonceng kalung kucing hilang' },
    ],
  },
  {
    id: 'dapur-kue',
    name: 'Dapur Kue Pagi',
    subtitle: 'Kue baru matang, teh masih mengepul',
    accent: '#ff8fab',
    differences: [
      { x: 300, y: 92, r: 50, label: 'Jarum jam menunjukkan waktu lain' },
      { x: 478, y: 116, r: 30, label: 'Selai di stoples berganti warna' },
      { x: 64, y: 186, r: 32, label: 'Tambalan hati di gorden hilang' },
      { x: 150, y: 332, r: 32, label: 'Sarung tangan oven berganti warna' },
      { x: 84, y: 354, r: 30, label: 'Bunga di pot berganti warna' },
      { x: 356, y: 370, r: 28, label: 'Ceri di atas cupcake hilang' },
      { x: 442, y: 314, r: 32, label: 'Uap teko membentuk hati' },
    ],
  },
  {
    id: 'observatorium',
    name: 'Taman Observatorium',
    subtitle: 'Teleskop, burung hantu, dan komet lewat',
    accent: '#7fe7dc',
    differences: [
      { x: 104, y: 96, r: 52, label: 'Cincin planet Saturnus hilang' },
      { x: 268, y: 84, r: 32, label: 'Satu bintang rasi menghilang' },
      { x: 486, y: 72, r: 40, label: 'Komet hanya lewat di satu gambar' },
      { x: 118, y: 286, r: 36, label: 'Burung hantu tertidur' },
      { x: 394, y: 220, r: 38, label: 'Garis teleskop berganti warna' },
      { x: 470, y: 302, r: 30, label: 'Jendela kubah padam lampunya' },
      { x: 486, y: 398, r: 34, label: 'Lampu taman tidak menyala' },
    ],
  },
];
