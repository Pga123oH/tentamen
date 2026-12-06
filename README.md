# Catatan Anggota Gelap Asisten · Anatomi (Blok I.3)

Situs statis yang merangkum praktikum anatomi per sesi: struktur yang terlihat di preparat, sinyal tentamen, dan catatan asisten. Dirangkum dari rekaman praktikum dan PPT Ajar Atrium.

Bukan kunci resmi.

## Struktur

- `data/sesi1.js`, `data/sesi2.js`, `data/sesi3.js`: isi tiap sesi. Koreksi isi di sini.
- `app.js`: logika halaman (pilih sesi, tab bagian, mode gelap, pencarian, filter, centang).
- `flashcards.js`: mode kartu di bagian Struktur (Daftar | Kartu). Tipe kartu lain didaftarkan di `CARD_TYPES`.
- `project.md`: selera desain situs ini, untuk disalin ke bagian lain.
- `style.css`: tampilan terang dan gelap.
- Link langsung ke sesi tertentu: `?sesi=1`, `?sesi=2`, `?sesi=3`.
- Link langsung ke bagian tertentu: tambahkan `#struktur`, `#kata-asisten`, `#klinis`, `#cek`, atau `#tidak-dibahas`.

## Menambah sesi baru

1. Salin `data/sesi3.js` menjadi `data/sesi4.js`, ganti `id`, `storageKey`, dan isinya.
2. Tambahkan `<script src="data/sesi4.js"></script>` di `index.html` sebelum `app.js`.
