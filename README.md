# Catatan Anggota Gelap Asisten · Anatomi (Blok I.3)

Situs statis yang merangkum praktikum anatomi per sesi: struktur yang terlihat di preparat, sinyal tentamen, dan catatan asisten. Dirangkum dari rekaman praktikum dan PPT Ajar Atrium.

Bukan kunci resmi.

## Struktur

- `data/sesi1.js`, `data/sesi2.js`, `data/sesi3.js`: isi tiap sesi. Koreksi isi di sini.
- `app.js`: logika halaman (pilih sesi, tab bagian, mode gelap, pencarian, filter, centang).
- `flashcards.js`: mode kartu di bagian Struktur (Daftar | Kartu). Tipe kartu lain didaftarkan di `CARD_TYPES`.
- `project.md`: selera desain situs ini, untuk disalin ke bagian lain.
- `style.css`: tampilan terang dan gelap.
- Link langsung ke sesi tertentu: `?sesi=1`, `?sesi=2`, `?sesi=3`, `?sesi=4`.
- Link langsung ke bagian tertentu: tambahkan `#struktur`, `#kata-asisten`, `#klinis`, `#cek`, atau `#tidak-dibahas`.

## Sumber: lecture, tentir, atau keduanya

- Tiap struktur dan sinyal punya tanda sumber. Default `lecture`. Catatan dari rekaman tentir ada di `TENTIR` pada file sesi: `"idGrup|Nama item": ["b" atau "t", "catatan"]` (`b` = ada di lecture dan tentir, `t` = hanya tentir). Item baru yang hanya ada di tentir tetap ditambahkan ke `GROUPS`.
- Sinyal memakai `src` (`"b"` atau `"t"`) dan `tn` (catatan tentir). Grup di `REMARKS` memakai `src: "t"`.
- Filter Sumber (Semua, Hanya lecture, Hanya tentir, Keduanya) ada di Sinyal, Struktur, dan Kata asisten.

## Menambah sesi baru

1. Salin `data/sesi4.js` menjadi `data/sesi5.js`, ganti `id`, `storageKey`, dan isinya.
2. Tambahkan `<script src="data/sesi5.js"></script>` di `index.html` sebelum `app.js`.
