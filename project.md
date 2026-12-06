# Selera desain

Catatan ini menjelaskan cara situs Anatomi dirancang, supaya bagian baru (oklusi gambar, kartu isian kosong, atau yang lain) terlihat seperti satu produk dengan bagian yang sudah ada. Salin prinsip dan nilainya, bukan tampilannya: sesuaikan ukuran dan susunan dengan isi yang ada.

## Karakter

Tenang, teliti, sedikit hangat. Situs ini dipakai berjam-jam untuk belajar, jadi bahan tampilannya kertas dan tinta, bukan layar yang berkilau. Isinya yang berwarna, tampilannya tidak.

Yang tidak boleh ada: gradien, cahaya (glow), emoji, lencana ramai, huruf kapital berjarak lebar, tanda seru, teks miring untuk penekanan.

## Warna

Semua warna diambil dari variabel di bagian atas `style.css`. Jangan menulis warna baru; pakai variabelnya, maka mode gelap ikut otomatis.

| Peran | Variabel | Terang | Gelap |
|---|---|---|---|
| Latar halaman | `--paper` | #f7f4ee | #161513 |
| Permukaan kartu | `--card` | #fdfbf7 | #1e1c19 |
| Permukaan terangkat, kontrol | `--raised` | #efe9df | #2a2723 |
| Teks utama | `--ink` | #1f1b16 | #efe9de |
| Teks kedua | `--ink-2` | #4d453b | #c9c2b7 |
| Teks redup | `--ink-3` | #6e655a | #a19a8f |
| Garis tipis | `--rule` | teks 12% | teks 12% |
| Aksen | `--accent` | #7d2a2a (marun) | #e8a195 |
| Latar aksen | `--accent-soft` | #f3e5df | #38241f |

- Satu aksen saja, marun. Dipakai untuk pilihan aktif, tautan, dan satu hal terpenting di layar. Bukan untuk latar besar.
- Status struktur punya warna sendiri (`--st-*` untuk teks, `--bg-*` untuk latar): terlihat hijau, sulit kuning tua, tidak dibahas abu, belum biru. Warna ini hanya membawa arti status, jangan dipakai untuk hiasan.
- Teks di atas aksen atau status harus lolos kontras 4,5 banding 1. Tersedia versi gelapnya, jadi tidak perlu menghitung ulang.
- Permukaan dan teks tetap netral hangat. Warna kaya hanya boleh muncul di isi yang memang membawa arti (gambar, bagan).

## Tipografi

- Judul dan kalimat yang ingin diingat: serif (`--serif`, Iowan Old Style atau Palatino), berat 400.
- Antarmuka dan paragraf: sans sistem (`--sans`).
- Angka, penghitung, nomor slide: mono (`--mono`) dengan `tabular-nums`.
- Skala ukuran: 12, 13, 14, 15, 17, 24 atau 26, 32. Berat hanya 400 dan 600 (600 untuk tombol dan pilihan aktif).
- Hierarki dari ukuran dan warna teks, bukan dari tebal.
- Huruf kecil biasa (sentence case). Label dan judul tidak diakhiri titik; paragraf berkalimat banyak tetap memakai titik.
- Teks isi nyaman dibaca di 17px dengan jarak baris 1,6. Teks tidak boleh di bawah 12px.

## Jarak dan bentuk

- Semua jarak kelipatan 4px: 4, 8, 12, 16, 20, 24, 32.
- Jarak di dalam kelompok lebih kecil daripada jarak antarkelompok.
- Sudut membulat bertingkat: kartu 16, kontrol 10 sampai 12, pil 8, detail kecil 4. Sudut dalam = sudut luar dikurangi padding.
- Batas selalu garis tipis `1px solid var(--rule)`. Tidak ada garis tebal berwarna.
- Bayangan hanya di mode terang, netral dan kecil (`0 1px 2px` ditambah `0 8px 24px` pada opasitas 5 sampai 6%). Mode gelap memakai langkah permukaan (`--paper` ke `--card` ke `--raised`) dan garis tipis, tanpa bayangan.

## Komponen yang sudah ada

Pakai ulang, jangan membuat padanan baru.

- Tombol utama `.btn.primary`: latar `--ink`, teks `--paper`, tinggi 48. Tombol biasa `.btn`: permukaan kartu dengan garis tipis. Satu tombol utama per layar.
- Tombol ikon `.icon-btn`: 40x40, sudut 10.
- Tombol teks `.text-btn`.
- Pilihan dua arah `.view-switch`: kontrol segmen, yang aktif naik ke permukaan kartu dengan garis tipis dan teks aksen.
- Pil status `.pill.terlihat|sulit|tidak|belum`.
- Meta slide dan waktu `.meta`, mono dan redup.
- Keadaan kosong `.empty`: satu kalimat, tanpa gambar.
- Ikon: garis (gaya lucide), 18px, goresan 1,6, ikut warna teksnya. Tidak ada emoji.

## Kartu

- `.fcard` adalah kartu belajar: permukaan `--card`, garis tipis, sudut 16, padding 24 (20 di ponsel). Baris atas berisi kelompok (redup) dan status. Sisi depan memuat pertanyaan dalam serif 26 (24 di ponsel). Jawaban muncul di bawah garis tipis dan tidak menggeser pertanyaan.
- `.card-stage` memberi kesan tumpukan lewat dua tepi di belakang kartu, banyaknya mengikuti sisa kartu. Ini satu-satunya hiasan; tidak ada kartu yang berputar atau membalik.
- Tombol jawaban ada di bawah kartu, di ponsel menempel di atas bilah tab supaya terjangkau ibu jari.
- Tipe kartu baru mengisi `CARD_TYPES` di `flashcards.js` dan mengikuti keadaan `.fcard[data-state="front|back"]`; jangan membuat bingkai kartu kedua.

## Gerak

- Kurva umum: `--ease` (`cubic-bezier(.22, 1, .36, 1)`). Satu animasi masuk: `@keyframes enter` (naik sedikit dan memudar masuk, 200 sampai 240ms).
- Kartu yang berpindah memakai `--ease-in-out` (`cubic-bezier(.45, 0, .2, 1)`), 220 sampai 320ms, supaya geraknya mulai pelan dan berhenti halus. "Sudah kuasai" menggeser kartu ke kanan; "masih ragu" dan tombol maju ke kiri; kartu berikutnya naik dari tumpukan. Mundur: kartu turun ke tumpukan dan kartu sebelumnya masuk dari kiri.
- Gerak hanya untuk memberi tahu apa yang berubah, misalnya kartu baru atau jawaban yang muncul. Tidak ada getar, denyut, atau animasi yang berulang.
- `prefers-reduced-motion` mematikan semuanya.

## Responsif dan cetak

- Ponsel (di bawah 900px): satu kolom, bilah tab di bawah, tombol utama mudah dijangkau. Desktop: menu samping lengket di kiri.
- Sasaran sentuh minimal 40px, tombol utama 48px.
- Isi mengisi lebar kolom dan tidak pernah memaksa gulir ke samping.
- Cetak memakai daftar penuh; kontrol dan mode kartu disembunyikan.

## Aksesibilitas

- Semua tombol punya nama yang terbaca. Tombol ikon memakai `aria-label`.
- Pilihan aktif memakai `aria-pressed` atau `aria-current`, bukan hanya warna.
- Fokus keyboard selalu terlihat dan memakai warna aksen.
- Mode kartu bisa dijalankan dengan keyboard: Spasi atau Enter untuk menampilkan jawaban, panah kiri dan kanan untuk pindah kartu, 1 untuk masih ragu, 2 untuk sudah kuasai.

## Slot untuk bagian yang belum dikerjakan

Dua tipe kartu sengaja dikosongkan di `flashcards.js` (komentar `// SLOT:`):

- Oklusi gambar: `type: "occlusion"`.
- Isian kosong: `type: "cloze"`.

Cara menyambungkannya:

1. Tambahkan elemen ke-6 pada baris struktur di `data/sesiN.js`, mis. `{ type: "occlusion", image: "...", masks: [...] }`. Elemen ini sampai ke fungsi kartu sebagai `card.extra`.
2. Daftarkan tipe di `CARD_TYPES`: `front(card)` dan `back(card)` mengembalikan HTML, dan `mount(root, card, revealed)` (opsional) menyambung perilaku setelah kartu digambar.
3. Pakai bingkai `.fcard`, tombol jawaban, status, dan penghitung yang sudah ada. Yang dirancang hanya isi di dalam `.fcard-front` dan `.fcard-back`.
4. Jawaban "sudah kuasai" dan "masih ragu" otomatis tersimpan lewat centang yang sama dengan daftar.
5. Gambar mengisi lebar kartu dan tidak pernah lebih lebar dari kolom; beri tinggi maksimum supaya tombol jawaban tetap terlihat tanpa menggulir di ponsel.
