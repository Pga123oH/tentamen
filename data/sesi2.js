/* Sesi 2 — Abdominal wall & saluran cerna bawah.
   Dirangkum dari rekaman praktikum + PPT Ajar Atrium "I.3 Sesi 2".
   Diperbarui dengan teks lengkap PPT (74 slide, termasuk label gambar dan tabel) hasil ekstraksi Gemini. */
(window.SESSIONS = window.SESSIONS || []).push((() => {
const SIGNALS = [
  { t: "Limfatik", d: "Sesi 2 tidak akan keluar; sesi lain mungkin. Diucapkan dengan \"kayaknya\", lalu diulang \"catat\".", s: "kuat", sl: "67–73", w: "01:45", top: true },
  { t: "Anomali", d: "Jarang ditanya, paling banyak satu nomor.", s: "kira", sl: "—", w: "01:45" },
  { t: "Nama arteri arcade", d: "Boleh menjawab dengan istilah Latin saja (arcus arteriosus).", s: "jelas", sl: "48, 51", w: "05:00" },
  { t: "Jejunum vs ileum", d: "Pembeda paling jelas: plicae circulares. Jejunum rapat, ileum jarang. Ini jawaban saat ditanya tips tentamen.", s: "jelas", sl: "51", w: "05:00", top: true },
  { t: "Taenia coli", d: "Angkatan sebelumnya cukup menjawab \"taenia coli\". Untuk tahun ini belum pasti, jadi tetap hafalkan ketiganya.", s: "belum", sl: "59–61", w: "15:00" },
  { t: "Taenia di perlekatan mesocolon transversum", d: "Kalau ditunjuk di sana, jawabannya taenia mesocolica.", s: "jelas", sl: "59–60", w: "15:00" },
  { t: "Mesocolon sigmoideum", d: "Penunjuk pasti diletakkan dekat colon sigmoideum.", s: "jelas", sl: "39", w: "20:00" },
  { t: "Divertikulum (true/false)", d: "Belum kompetensi kalian, lupakan saja.", s: "jelas", sl: "—", w: "15:00" },
  { t: "Fascia Camper vs Scarpa", d: "Menyebut salah satunya dianggap benar. Lapisan lemak kuning: sebut Camper.", s: "jelas", sl: "9", w: "45:00" },
  { t: "Vagina m. recti", d: "Cukup sebut lamina anterior atau posterior, tidak perlu merinci aponeurosis penyusunnya. Disebut \"yang paling ditanya\".", s: "jelas", sl: "19–20", w: "45:00–50:00", top: true },
  { t: "Aponeurosis", d: "Kemungkinan tidak ditanya sendiri karena ada di mana-mana.", s: "kira", sl: "12", w: "50:00" },
  { t: "M. psoas minor", d: "Kalau ditunjuk, kemungkinan di tendonnya yang putih dan panjang.", s: "kuat", sl: "24", w: "01:00" },
  { t: "Tiga saraf dinding posterior", d: "Preparat ujian dipilih yang menampakkan ketiganya (subcostalis, iliohypogastricus, ilioinguinalis), jadi bisa dikenali dari urutannya.", s: "kuat", sl: "26", w: "01:10" },
  { t: "Batas canalis inguinalis", d: "Tampaknya disebut jarang ditanyakan, tetapi teorinya tetap dijelaskan. Audio di bagian ini tidak jelas.", s: "belum", sl: "28", w: "01:15" },
  { t: "Sinonim istilah", d: "Banyak sinonim; rujuk TA2 (Terminologia Anatomica). Referensi bisa membantu membela jawaban.", s: "kuat", sl: "semua", w: "01:40" },
  { t: "Slide \"Nice to know\"", d: "Hanya slide 56 (intususepsi) yang berlabel tambahan di PPT Sesi 2; bukan inti. Pembagian regio versi 2 (planum transpiloricum dan interspinosum) diberi catatan \"lebih banyak digunakan\" di slide 7.", s: "kira", sl: "7, 56", w: "PPT" }
];


const GROUPS = [
  { id: "usus-halus", t: "Jejunum, ileum, caecum, appendix", sl: "slide 46–56", items: [
    ["Arterial arcade dan vasa recta", "terlihat", "Jejunum: arcade 1–2 tingkat, vasa recta panjang. Ileum: lebih kompleks, vasa recta pendek. Keduanya cabang a. mesenterica superior.", "48, 51", "05:00"],
    ["Plicae circulares", "terlihat", "Jejunum rapat, ileum jarang. Pembeda paling jelas di preparat.", "51", "05:00"],
    ["Pembeda lain jejunum vs ileum", "belum", "Tabel slide 51. Jejunum: lebih superior, lebih gelap saat hidup, dinding lebih tebal, lemak mesenterium sedikit (lebih transparan), Peyer's patches sedikit. Ileum: lebih inferior, lebih terang, dinding lebih tipis, lemak mesenterium lebih banyak, Peyer's patches banyak. Panjang keduanya 6–7 m, tanpa batas tegas.", "46, 51", "05:00"],
    ["Peyer's patches", "sulit", "Dilihat di histologi. Banyak di ileum sebagai pertahanan terhadap refluks bakteri dari caecum.", "51", "05:00"],
    ["Appendix vermiformis", "terlihat", "Penanda bahwa sudah masuk caecum. Lumennya sempit dan buntu, mudah tersumbat feses.", "54", "05:00–10:00"],
    ["Valvula ileocaecalis", "terlihat", "Post mortem berbentuk katup: labrum superius (ileocolicum), labrum inferius (ileocaecale), dan frenulum. Saat hidup tampak seperti donat (papilla ilealis). Lubangnya disebut ostium ileale.", "55", "10:00"],
    ["Ostium appendicis vermiformis", "terlihat", "Lubang di bawah valvula ileocaecalis, menuju appendix.", "55", "10:00"],
    ["Mesoappendix", "terlihat", "Lipatan peritoneum yang menggantung appendix.", "54", "10:00"],
    ["A. appendicularis", "tidak", "Secara teori berjalan di dalam mesoappendix.", "54", "10:00"]
  ]},
  { id: "colon", t: "Colon", sl: "slide 57–61", items: [
    ["Haustra coli", "tidak", "Preparat sudah lurus. Haustra terbentuk karena taenia lebih pendek dari ususnya, sehingga dinding tertarik menggelembung.", "59", "10:00"],
    ["Taenia coli (umum)", "sulit", "Penebalan lapisan otot longitudinal yang memisah jadi tiga. Ketiganya bertemu di pangkal appendix. Sebagian preparat terpotong tepat di taenia.", "60–61", "15:00"],
    ["Posisi taenia per bagian colon", "belum", "Slide 60 (omentalis | libera | mesocolica). Ascendens dan descendens: lateral | ventral | medial. Transversum: ventral | caudal | dorsal.", "60", "15:00"],
    ["Taenia mesocolica", "terlihat", "Tempat menempelnya mesocolon transversum.", "59–60", "15:00, 20:00"],
    ["Taenia omentalis", "sulit", "Dikenali dari appendices epiploicae yang menempel di sepanjang garisnya.", "59–60", "15:00"],
    ["Taenia libera", "sulit", "Tidak ditempeli apa pun. Paling jelas dekat junctio rectosigmoid.", "59–61", "15:00, 20:00"],
    ["Flexura coli dextra dan sinistra", "terlihat", "Dextra letaknya lebih rendah (L2) daripada sinistra (L1).", "57", "15:00"],
    ["Plicae semilunares", "terlihat", "Lipatan mukosa di usus besar.", "59", "20:00"],
    ["Junctio rectosigmoid", "terlihat", "Batasnya saat ketiga taenia menyebar dan tidak lagi berupa pita.", "61", "20:00"],
    ["Arteri colon dan rectum", "belum", "Slide 58. A. mesenterica superior: a. ileocolica, a. colica dextra, a. colica media. A. mesenterica inferior: a. colica sinistra, aa. sigmoideae, a. rectalis superior. Juga a. rectalis media, inferior, dan a. marginalis coli.", "58", "—"]
  ]},
  { id: "peritoneum", t: "Peritoneum dan rongganya", sl: "slide 31–44", items: [
    ["Recessus intersigmoideus", "terlihat", "Di antara lengkung colon sigmoideum, di sisi belakangnya.", "41", "15:00–20:00"],
    ["Recessus ileocaecalis sup./inf. dan retrocaecalis", "belum", "Namai sesuai posisinya terhadap ileocaecal junction; disebut \"cukup kalian pahami\".", "40–41", "20:00"],
    ["Plica caecalis", "terlihat", "Lipatan dekat caecum. Tidak ada di teks slide.", "—", "20:00"],
    ["Mesenterium dan omentum", "belum", "Omentum minus dan mesenterium: 2 lapis. Omentum majus: 4 lapis. Semuanya lipatan peritoneum viseral. Radix mesenterii melekat dari VL2 sampai fossa iliaca dextra dan berisi a. dan v. mesenterica superior.", "34, 39, 50", "20:00"],
    ["Peritoneum parietale vs viscerale", "belum", "Parietale: persarafan somatik, nyeri karena tekanan, suhu, laserasi, terlokalisasi baik. Viscerale: persarafan viseral, nyeri karena peregangan dan iritasi kimia, terlokalisasi buruk (nyeri alih).", "31", "—"],
    ["Kompartemen supracolica dan infracolica", "belum", "Dipisahkan mesocolon transversum. Supracolica: recessus hepatorenalis, subphrenici, subhepatici. Infracolica: mesenterium, sulci paracolici dextra dan sinistra, mesoappendix, recessus-recessus ileocaecal, retrocaecal, dan intersigmoideus. Cavitas peritonealis minor = bursa omentalis.", "37–39", "—"],
    ["Excavatio vs spatium", "terlihat", "Excavatio masih di dalam peritoneum; spatium (retropubicum, retroperitoneale) di luarnya. Tiga excavatio (slide 43): rectovesicalis, vesicouterina, rectouterina (cavum Douglas).", "43–44", "40:00"],
    ["Bursa omentalis dan foramen omentale", "belum", "Kalau ditanya ruangannya, jawaban \"bursa omentalis\" tampaknya sudah cukup. Foramen omentale (epiploicum) = tempat memasukkan jari, di posterior dan lateral lig. hepatoduodenale, menghubungkan cavitas peritonealis major dan minor. Di Sesi 3 asisten bilang foramen ini \"sering muncul\".", "42", "01:35"]
  ]},
  { id: "rectum", t: "Rectum dan anus", sl: "slide 63–66", items: [
    ["Flexura sacralis", "terlihat", "Rectum mengikuti lengkung sacrum.", "64", "20:00"],
    ["Columna dan sinus analis", "sulit", "Sinus yang menjorok ke dalam, columna di sebelahnya.", "66", "25:00–35:00"],
    ["Linea dentata / pectinata", "sulit", "Di bawah columna dan sinus. Beda warna mukosa (hindgut lebih merah, proctodeum lebih pucat) harus dibayangkan.", "66", "30:00–35:00"],
    ["Linea anocutanea (white line of Hilton)", "sulit", "Hanya diperkirakan letaknya; peralihan mukosa ke kutis.", "66", "30:00"],
    ["M. sphincter ani internus dan externus", "sulit", "Internus mengikuti dinding rectum, externus di luarnya. Menurut slide 66: internus di 2/3 proksimal canalis analis, externus di 1/3 distal.", "66", "35:00"],
    ["Pecten analis dan valvula analis", "belum", "Ikut dilabeli di slide 66. Linea dentata = linea pectinata = linea mucocutanea; pembeda asal hindgut dan proctodeum serta vaskularisasinya.", "66", "—"]
  ]},
  { id: "dinding", t: "Dinding abdomen", sl: "slide 7–24", items: [
    ["Regio dan kuadran abdomen", "belum", "9 regio (2 bidang vertikal, 2 horizontal): hypochondrium, lumbal/flank, inguinal di kanan-kiri, serta epigastrica, umbilical, pubic di tengah. 4 kuadran (1 vertikal, 1 horizontal). Isi: RUQ pylorus, duodenum pars descendens dan horizontalis, lobus hepar dextra, vesica biliaris, ren dan gl. suprarenalis dextra. LUQ gaster, jejunum, ileum proksimal, lien, ren dan gl. suprarenalis sinistra. RLQ caecum, appendix, colon ascendens. LLQ colon descendens dan sigmoideum.", "4–8", "—"],
    ["Planum transpyloricum", "terlihat", "Garis imajiner di tengah antara tepi atas manubrium sterni dan symphysis pubis. Pembagian regio versi 2 (transpiloricum dan interspinosum) paling banyak dipakai; versi 1 memakai planum subcostale dan intertuberculare.", "7", "40:00"],
    ["Urutan 11 lapisan dinding anterolateral", "belum", "Cutis, subcutis, fascia investiens superficialis, MOEA, fascia investiens intermedia, MOIA, fascia investiens profunda, m. transversus, fascia transversalis, lemak ekstraperitoneal, peritoneum parietale.", "9", "45:00"],
    ["M. obliquus externus (MOEA)", "terlihat", "Serabut berbentuk \"V\", arah inferomedial. Lapisan otot paling luar. Origo cartilago costae V–XII; insertio linea alba, tuberculum pubicum, setengah anterior crista iliaca. Fungsi: menekan dan menyokong viscera, fleksi dan rotasi batang badan. Inervasi: T7–T11 dan n. subcostalis.", "13", "45:00"],
    ["M. obliquus internus (MOIA)", "terlihat", "Serabut berbentuk \"A\", arah superomedial. Origo fascia thoracolumbalis, 2/3 anterior crista iliaca, setengah lateral lig. inguinale; insertio linea alba, tepi bawah costa X–XII, pubis. Fungsi seperti MOEA. Inervasi: T6–T12 dan L1.", "14", "45:00"],
    ["Fascia Camper", "terlihat", "Lapisan lemak kuning di bawah umbilicus. Di atas umbilicus subcutis hanya berisi lemak biasa.", "9", "45:00"],
    ["Fascia Scarpa", "sulit", "Sulit dibedakan dari Camper. Lapisan membranosa dalam, juga hanya di bawah umbilicus.", "9", "45:00"],
    ["Fascia investiens superficialis dan intermedia", "terlihat", "Lapisan putih di luar MOEA, dan di antara MOEA dan MOIA.", "9–10", "45:00"],
    ["Fascia investiens profunda", "tidak", "Pada preparat ini MOIA dan m. transversus menyatu.", "9–10", "45:00"],
    ["M. transversus abdominis", "terlihat", "Serabut horizontal. Origo cartilago costae VII–XII, fascia thoracolumbalis, crista iliaca, 1/3 lateral lig. inguinale; insertio linea alba dan pecten ossis pubis. Menekan viscera. Inervasi T6–T12 dan L1.", "15", "45:00"],
    ["Fascia transversalis, lemak ekstraperitoneal, peritoneum parietale", "terlihat", "Urutan dari luar ke dalam setelah m. transversus.", "9", "45:00–50:00"],
    ["M. rectus abdominis", "terlihat", "Otot vertikal di tengah; lateral dan anterolateral otot pipih tidak berlanjut di sini. Origo symphysis pubis dan crista pubica; insertio proc. xiphoideus dan cartilago costae V–VII. M. pyramidalis ada di bawahnya.", "16", "45:00"],
    ["Vagina m. recti lamina anterior dan posterior", "terlihat", "Lamina posterior hanya ada di 2/3 superior. Di atas linea arcuata (slide 19): anterior = aponeurosis MOEA + lamina anterior aponeurosis MOIA; posterior = lamina posterior aponeurosis MOIA + aponeurosis transversus. Di bawahnya (slide 20) ketiga aponeurosis semuanya di lamina anterior.", "19–20", "45:00–50:00"],
    ["Linea arcuata", "terlihat", "Batas bawah lamina posterior. Di bawahnya dinding lebih lemah, terkait hernia.", "17–20", "45:00"],
    ["Intersectiones tendineae", "terlihat", "Garis putih pemisah \"six pack\".", "18", "50:00"],
    ["Linea alba dan linea semilunaris", "belum", "Alba di garis tengah; semilunaris di tepi lateral m. rectus.", "17", "50:00"],
    ["Annulus umbilicalis", "terlihat", "Disebut kelihatan di preparat.", "18", "50:00"],
    ["Fossa inguinalis dan a. epigastrica inferior", "belum", "Medial dari a. epigastrica inferior: hernia direk. Lateral: indirek.", "21–22", "55:00–01:00"],
    ["Plica dan fossa di permukaan dalam dinding anterior", "belum", "Plica umbilicalis mediana = urachus yang obliterasi. Medialis = a. umbilicalis pars occlusa. Lateralis = berisi a. dan v. epigastrica inferior. Fossa supravesicalis di antara mediana dan medialis; fossa inguinalis medialis di antara medialis dan lateralis (trigonum Hesselbach, hernia direk); fossa inguinalis lateralis di lateral plica lateralis, sejajar annulus profundus (hernia indirek).", "21–22", "55:00–01:00"],
    ["M. psoas major dan minor", "sulit", "Minor dikenali dari tendonnya yang panjang; tidak semua preparat bisa dibedakan. Otot dinding posterior lain di slide 24: m. quadratus lumborum dan m. iliacus.", "24", "01:00"]
  ]},
  { id: "saraf", t: "Saraf, regio inguinalis, organ lain", sl: "slide 26–33", items: [
    ["N. subcostalis, iliohypogastricus, ilioinguinalis", "sulit", "Urutan dari atas ke bawah. Subcostalis tepat di bawah costa 12 (bisa diraba). Ilioinguinalis menuju canalis inguinalis. Slide 26: n. thoracoabdominalis (T7–T11) untuk otot dan kulit anterolateral; subcostalis (T12) untuk area di bawah umbilicus dan di atas crista iliaca; iliohypogastricus (L1) untuk kulit di atas crista iliaca, regio inguinalis atas, dan pubis; ilioinguinalis (L1) untuk kulit regio inguinalis bawah, mons pubis, scrotum anterior atau labium majus, dan sisi medial paha.", "26", "01:05–01:10"],
    ["Funiculus spermaticus dan lig. inguinale", "terlihat", "Funiculus berada di atas ligamentum.", "27", "01:10"],
    ["N. ilioinguinalis vs r. genitalis n. genitofemoralis", "belum", "Ilioinguinalis di luar funiculus; r. genitalis di dalamnya (pada wanita bersama lig. rotundum). Keduanya di dalam canalis.", "27", "01:05–01:10"],
    ["Annulus inguinalis dan crus medial/lateral", "sulit", "Profundus sekitar pertengahan lig. inguinale; superficialis diperkirakan dari dua crusnya.", "27–28", "01:10"],
    ["Isi spatium subinguinale", "belum", "Lacuna musculorum: n. cutaneus femoris lateralis, m. iliopsoas, n. femoralis. Lacuna vasorum: a. femoralis, v. femoralis, nodi inguinales profundi proximales (di canalis femoralis).", "29", "01:20–01:25"],
    ["Batas canalis inguinalis", "belum", "Tabel slide 28 (lateral | tengah | medial). Posterior: f. transversalis | f. transversalis | falx inguinalis dan lig. reflexum. Anterior: aponeurosis MOEA crus lateral dan MOIA | aponeurosis MOEA | aponeurosis MOEA. Atap: f. transversalis | aponeurosis MOIA dan transversus | aponeurosis MOEA crus medial. Lantai: tractus iliopubicum | lig. inguinale | lig. lacunare.", "28", "01:15"],
    ["Duodenum", "belum", "Slide 32–33: pars superior 2 cm proksimal intraperitoneal, 3 cm distal retroperitoneal sekunder; pars descendens, horizontalis, dan ascendens retroperitoneal sekunder.", "32–33", "01:25"]
  ]}
];

const REMARKS = [
  { t: "Penting atau sering ditanya", items: [
    ["Yang paling signifikan secara klinis", "Linea pectinata: batas persarafan viseral (nyeri difus) dan somatik (nyeri terlokalisasi). Relevan untuk hemorrhoid interna dan eksterna.", "66", "30:00–35:00"],
    ["Yang paling ditanya", "Vagina m. recti lamina anterior dan posterior.", "19–20", "45:00"],
    ["Yang paling penting ini", "Muncul di pembahasan sekitar duodenum, tetapi objeknya tidak terdengar. Cek audionya.", "?", "01:25"],
    ["Yang jelas itu", "Plicae circulares untuk membedakan jejunum dan ileum.", "51", "05:00"]
  ]},
  { t: "Diminta dihafal atau dipahami", soft: true, items: [
    ["Ini hafalannya", "Muncul tepat sebelum bahasan bidang pembagi regio abdomen (versi 2).", "7", "40:00"],
    ["Hafalin aja", "Diucapkan di antara psoas dan inervasi; kemungkinan tabel vaskularisasi.", "25 (dugaan)", "01:00"],
    ["Cukup kalian pahami", "Penamaan recessus di sekitar ileocaecal.", "40–41", "20:00"],
    ["Intinya konsepnya gitu", "Posisi tiap taenia terhadap perlekatannya.", "59–61", "15:00"]
  ]}
];

const CLINIC = [
  ["Peyer's patches di ileum", "Ileum dekat dengan caecum yang kaya bakteri, jadi butuh pertahanan imun bila ada refluks.", "51", "05:00"],
  ["Appendicitis", "Lumen appendix sempit dan buntu. Feses yang tersangkut memicu pertumbuhan bakteri lalu peradangan.", "54", "05:00–10:00"],
  ["Nyeri viseral vs somatik", "Di atas linea pectinata nyerinya difus; di bawahnya terlokalisasi. Karena itu operasi hemorrhoid eksterna terasa sakit.", "31, 66", "30:00–35:00"],
  ["Hernia di bawah linea arcuata", "Lamina posterior vagina m. recti tidak ada di 1/3 inferior, sehingga lebih rentan saat tekanan abdomen naik.", "17, 20", "45:00"],
  ["Hernia inguinalis", "Direk (medial) muncul di medial a. epigastrica inferior, lewat trigonum Hesselbach. Indirek (lateral) di lateralnya.", "21–22", "01:00"]
];

const CHECKS = [
  ["Level flexura coli", "Dextra sekitar \"C2\", sinistra \"C1\".", "Slide 57: L2 dan L1.", "Pakai L2/L1; kemungkinan salah ucap atau salah transkrip.", "15:00"],
  ["Asal n. iliohypogastricus", "T12 dan L1.", "Slide 26: L1.", "Tanyakan kunci mana yang dipakai.", "01:05"],
  ["Saraf di atas linea pectinata", "\"N. rektalis superior\".", "Tidak disebut di slide 66. Dari pengetahuan umum (belum dicek ke buku), area ini dipersarafi saraf otonom viseral.", "Cek ke dosen atau atlas.", "30:00"],
  ["Istilah Latin arcade", "\"Arcus arterialis\".", "Gambar slide 51: \"arcus arteriosi\".", "Ikuti ejaan atlas atau slide.", "05:00"],
  ["Batas trigonum Hesselbach", "Pembicara lupa batas bawahnya.", "Slide 21–22 tidak merinci. Pengetahuan umum: inferior lig. inguinale, medial tepi lateral m. rectus, lateral a. epigastrica inferior.", "Cek ke atlas.", "55:00–01:00"],
  ["Judul PPT", "Nama file menyebut \"Upper GIT\".", "Slide 1 menyebut \"Lower Gastrointestinal Tract\".", "Pastikan ini file sesi yang benar.", "—"],
  ["Rectum: intra- atau retroperitoneal", "Tidak dibahas di rekaman.", "Slide 53: rectum retroperitoneal. Slide 63: 1/3 atas intraperitoneal, 1/3 tengah retroperitoneal, 1/3 bawah extraperitoneal.", "Pakai pembagian tiga di slide 63.", "—"],
  ["Pars ascendens duodeni", "Duodenum \"retroperitoneal kecuali bagian awalnya\".", "Slide 33 Sesi 2: pars ascendens retroperitoneal. Slide 56 Sesi 1 menulisnya intraperitoneal.", "Pakai versi Sesi 2 (sejalan dengan buku teks), tapi tanyakan bila ada soal.", "01:25"],
  ["Batas canalis inguinalis", "Audio tidak jelas.", "Tabel slide 28 hasil ekstraksi; pembagian kolom lateral, tengah, medial bisa meleset.", "Lihat gambar slide 28 sebelum menghafal.", "01:15"]
];

const SKIPPED = [
  ["Fungsi otot dinding abdomen: MOEA dan MOIA menekan viscera serta fleksi dan rotasi batang badan; transversus dan rectus menekan viscera (origo dan insertio ada di grup Dinding abdomen)", "13–16"],
  ["Plica vesicalis transversa", "23"],
  ["Arteri per regio: hypochondrium a. musculophrenica; epigastrica a. epigastrica superior; flank a. subcostalis dan intercostalis posterior 10–11; umbilical dan pubic a. epigastrica superficialis dan inferior; inguinal a. circumflexa iliaca profunda dan superficialis", "25"],
  ["Klasifikasi organ. Intraperitoneal: gaster, jejunum, ileum, hepar, lien, vesica fellea, cauda pancreatis, appendix, colon transversum dan sigmoideum. Retroperitoneal primer: colon ascendens dan descendens, ren, gl. suprarenalis. Sekunder: pancreas dan duodenum (kecuali awal pars superior)", "32–33"],
  ["Ligamen penyusun omentum: majus (gastrophrenicum, gastrosplenicum, gastrocolicum) dan minus (hepatogastricum, hepatoduodenale)", "35–36"],
  ["Recessus supracolica (hepatorenalis, subphrenici, subhepatici) dan bare area hepar", "38"],
  ["Lig. Treitz memfiksasi flexura duodenojejunalis ke dinding posterior abdomen; batas GIT atas dan bawah", "47"],
  ["Variasi posisi appendix: retrocaecal (64%, tersering), preileal, retroileal, pelvic, subcaecal. Intususepsi (Nice to know): target sign di USG, 80–90% di ileocaecal junction", "54, 56"],
  ["Rectum: 1/3 atas intraperitoneal, tengah retroperitoneal, bawah extraperitoneal; plica = lipatan mukosa (dalam), flexura = belokan (luar), ampulla recti = pelebaran", "63–64"],
  ["Limfatik: gaster dan duodenum atas ke nodi coeliaci; duodenum bawah, jejunum, ileum, caecum, appendix, colon ascendens dan 2/3 proksimal transversum ke nodi mesenterici superiores; sisa colon ke mesenterici inferiores; rectum dan canalis analis atas ke iliaci interni, canalis analis di bawah linea pectinata ke inguinales superficiales (sesuai teks PPT)", "67–73"]
];

return {
  id: "2",
  tab: "Sesi 2",
  tabSub: "Abdomen & GIT bawah",
  kicker: "Blok I.3 · Praktikum Anatomi · Sesi 2",
  title: "Dinding Abdomen & Saluran Cerna Bawah",
  lede: "Hasil mencocokkan rekaman praktikum dengan teks lengkap PPT Ajar Atrium (termasuk label gambar dan tabel). Isinya: apa yang terlihat di preparat, apa yang kemungkinan keluar saat tentamen, dan apa saja yang ditekankan asisten.",
  storageKey: "tentamen-i3s2-done",
  ledes: {
    sinyal: "Sinyal paling jelas: limfatik sesi ini kemungkinan tidak keluar, dan anomali paling banyak satu nomor.",
    remarks: "Penekanan terkuat ada pada linea pectinata, vagina m. recti, dan bagian yang diminta dihafal. Kutipan diambil dari transkrip, jadi cocokkan dengan audio bila perlu.",
    cek: "Ada yang berbeda antara rekaman dan PPT. Tanyakan ke asisten atau cek atlas sebelum menghafal."
  },
  skippedNote: 'Rekaman paling rusak di sekitar <span class="mono">00:00</span>, <span class="mono">55:00</span>, dan <span class="mono">01:15–01:40</span>. Kalau punya audionya, putar ulang bagian itu, terutama "yang paling penting ini" di blok <span class="mono">01:25</span>.',
  pptName: "I.3 Sesi 2 Abdominal Wall and GIT",
  SIGNALS, GROUPS, REMARKS, CLINIC, CHECKS, SKIPPED
};
})());
