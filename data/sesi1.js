/* Sesi 1 — Saluran cerna atas (cavum oris sampai duodenum).
   Dirangkum dari rekaman praktikum + PPT Ajar Atrium "I.3 Sesi 1 Upper GIT".
   Diperbarui dengan teks lengkap PPT (60 slide, termasuk label gambar dan tabel otot) hasil ekstraksi Gemini. */
(window.SESSIONS = window.SESSIONS || []).push((() => {

const SIGNALS = [
  { t: "Fokus ke organ baru", d: "Struktur tulang (palatum, mandibula) masih bisa keluar, tetapi kemungkinan besar soal fokus ke organ-organ yang baru. Asisten bilang \"catat\".", s: "kuat", sl: "3–7", w: "00:00", top: true },
  { t: "Bagian luar mulut", d: "Struktur eksternal (philtrum, vermilion border, commissura, angulus oris) jarang keluar. Asisten bilang \"catat\".", s: "kuat", sl: "8–9", w: "05:00" },
  { t: "Fungsi otot palatum molle", d: "\"Buat fungsinya semua harusnya keluar.\" Tabel slide 21: tensor veli palatini menegangkan palatum molle dan membuka ostium tuba (CN V3); levator veli palatini mengangkat palatum molle; palatoglossus mengangkat lidah posterior; palatopharyngeus menegangkan palatum dan mengangkat dinding faring; uvulae memendekkan uvula. Selain tensor, semuanya lewat rr. pharyngei n. vagus.", s: "kuat", sl: "21", w: "20:00", top: true },
  { t: "Inervasi cavum oris", d: "Kurang lebih tidak keluar. Cukup tahu konsepnya: atap (palatum, gigi atas) oleh CN V2, lantai (gigi bawah) oleh CN V3. Cabang-cabangnya tidak perlu.", s: "kira", sl: "22", w: "25:00" },
  { t: "Isthmus faucium", d: "Kalau ditanya, jawabannya \"batas\", bukan lubang. Asisten bilang \"catat\".", s: "jelas", sl: "39", w: "45:00", top: true },
  { t: "Cekungan di laryngopharynx", d: "Kalau ditanya cekungan di daerah laring, jawabannya pasti recessus piriformis. Di laryngopharynx cukup ingat dua: recessus piriformis dan plica n. laryngei superioris.", s: "jelas", sl: "40", w: "45:00", top: true },
  { t: "Constrictio esofagus", d: "Yang penting tahu tempat tiap penyempitan (m. cricopharyngeus, arcus aorta + bronchus principalis sinistra di VT3, hiatus esophagealis).", s: "kuat", sl: "44", w: "50:00", top: true },
  { t: "Vaskularisasi esofagus", d: "\"Insyaallah enggak keluar.\" Ada nada tidak yakin, jadi tetap baca sekilas.", s: "kira", sl: "45–46", w: "55:00" },
  { t: "Limfatik esofagus", d: "Tidak keluar karena tidak dibahas.", s: "kuat", sl: "47", w: "55:00" },
  { t: "Papilla duodeni: muara vs saluran", d: "Ditanya muara atau tonjolan → papilla duodeni major/minor. Ditanya saluran → ductus pancreaticus. Asisten bilang \"catat\".", s: "jelas", sl: "57–58", w: "01:15", top: true },
  { t: "M. transversus linguae", d: "Menurut asisten tidak akan keluar karena seratnya bercampur dan tidak bisa dikenali. Kalau ragu, \"pegang di verticalis\".", s: "kira", sl: "29", w: "37:30" },
  { t: "Papilla vallata", d: "Papilla yang besar-besar; \"kalau keluar pasti benar\" (mudah dikenali).", s: "kuat", sl: "26", w: "30:00" },
  { t: "Menggambar lidah", d: "Ada yang bertanya apakah akan disuruh menggambar; jawabannya tidak perlu.", s: "jelas", sl: "24", w: "25:00" },
  { t: "Struktur histologi gigi", d: "Enamel, dentin, pulpa, cementum masuk histologi. Preparat hanya menampakkan corona.", s: "kira", sl: "31", w: "40:00" },
  { t: "Slide bertanda \"baca notes\"", d: "Slide 3, 4, 9, 11, 12 ditandai \"Cek/Baca notes\" dan slide 14 \"NOTESSS!!\". Teks PPT yang tersedia tidak memuat speaker notes, jadi isinya belum terbaca di sini. Buka PPT aslinya dan lihat bagian notes.", s: "jelas", sl: "3–4, 9, 11–12, 14", w: "PPT", top: true },
  { t: "Fungsi otot mastikasi", d: "Slide 14 diberi tanda \"NOTESSS!!\": semua otot mastikasi mengangkat mandibula (menutup mulut), kecuali m. pterygoideus lateralis yang menurunkannya (membuka mulut).", s: "kira", sl: "14", w: "PPT" },
  { t: "Slide \"Nice to know\"", d: "Slide 3 (isi canalis incisivus), 48 (hiatal hernia), dan 54 (bedah bariatrik) berlabel tambahan, bukan inti. Meski begitu, asisten sempat menyarankan hiatal hernia dibaca.", s: "kira", sl: "3, 48, 54", w: "PPT" }
];

const GROUPS = [
  { id: "tulang", t: "Kerangka cavum oris", sl: "slide 3–7", items: [
    ["Processus palatinus maxillae dan lamina horizontalis ossis palatini", "terlihat", "Keduanya menyusun palatum durum.", "3, 20", "00:00"],
    ["Foramen palatinum majus dan foramina palatina minora", "terlihat", "Majus kanan-kiri; minora lebih kecil dan di belakangnya.", "3", "00:00"],
    ["Processus pyramidalis", "terlihat", "Dicari di tengkorak lain; tidak ada di tengkorak pertama.", "3", "00:00"],
    ["Canalis dan foramen incisivum", "terlihat", "Salurannya canalis, lubangnya foramen. Dilalui n. nasopalatinus dan anastomosis a. palatina major–a. sphenopalatina (berlabel \"Nice to know\" di PPT).", "3", "00:00"],
    ["Sutura palatina mediana dan transversa", "sulit", "Mediana membagi dua palatum; transversa di antara maxilla dan os palatinum. Kurang jelas di tulang tiruan.", "4", "00:00"],
    ["Lamina lateralis/medialis proc. pterygoidei dan fossa pterygoidea", "terlihat", "Fossa adalah cekungan di antara kedua lamina.", "4", "00:00"],
    ["Choanae", "terlihat", "Pembukaan posterior cavum nasi.", "4", "00:00"],
    ["Processus styloideus (os temporale)", "belum", "Ikut dilabeli di slide 4 bersama processus pterygoideus.", "4", "—"],
    ["Mandibula", "belum", "Dianggap review dari blok sebelumnya; dipersilakan belajar sendiri. Di slide 6–7 struktur penting ditandai kotak merah (tidak terbaca di teks, lihat gambarnya).", "5–7", "00:00"]
  ]},
  { id: "wajah", t: "Bibir dan otot wajah", sl: "slide 8–14", items: [
    ["Philtrum, sulcus nasolabialis", "terlihat", "Philtrum: cekungan di tengah bibir atas. Sulcus nasolabialis: alur dari hidung ke bibir.", "8", "00:00"],
    ["Vermilion border", "terlihat", "Batas kulit dengan zona transisional (area lipstik).", "8", "00:00–05:00"],
    ["Commissura labiorum vs angulus oris", "terlihat", "Commissura = persambungan lateral bibir atas dan bawah. Angulus oris = sudutnya, di medial commissura; melebar saat mulut membuka dan mengecil saat menutup.", "8–9", "05:00"],
    ["Sulcus mentolabialis, tuberculum labii superioris, rima oris", "terlihat", "Sulcus di antara bibir bawah dan dagu; tuberculum tonjolan kecil di bibir atas; rima oris = celah mulut.", "8–9", "05:00"],
    ["M. orbicularis oris", "terlihat", "Melingkari bibir. Fungsi (slide 12): menutup, menekan, dan memonyongkan bibir.", "11–12", "07:30"],
    ["M. depressor labii inferioris", "terlihat", "Serat dari medial ke lateral bawah. Fungsi: menurunkan dan mengeversi bibir bawah.", "11–12", "07:30"],
    ["M. depressor anguli oris", "terlihat", "Serat dari lateral ke medial. Fungsi: menarik sudut mulut ke bawah.", "11–12", "07:30"],
    ["M. levator labii superioris dan levator anguli oris", "sulit", "Kurang kelihatan; tergantung kadaver. Fungsi: mengangkat bibir atas / mengangkat sudut mulut.", "11–12", "07:30"],
    ["M. masseter", "terlihat", "Besar di sisi wajah, paling superfisial. Otot mastikasi: mengangkat mandibula.", "13", "10:00, 01:27"],
    ["M. buccinator", "terlihat", "Lebih dalam dari masseter; baru tampak setelah masseter diangkat. Serat horizontal. Fungsi: menekan pipi ke gigi.", "12", "10:00, 01:27"],
    ["M. temporalis", "terlihat", "Ditunjuk saat keliling kadaver. Otot mastikasi: mengangkat mandibula.", "13", "01:27"],
    ["M. pterygoideus medialis", "sulit", "Serat vertikal, dari mandibula ke atas, letaknya lebih dalam. Mengangkat mandibula.", "14", "10:00, 01:27–01:30"],
    ["M. pterygoideus lateralis", "sulit", "Serat lebih horizontal. Satu-satunya otot mastikasi yang membuka mulut (menurunkan mandibula).", "14", "10:00, 01:27"]
  ]},
  { id: "oris", t: "Cavum oris dan palatum", sl: "slide 16–22", items: [
    ["Vestibulum oris vs cavitas oris propria", "terlihat", "Dipisahkan arcus dentalis: vestibulum di depan gigi, cavitas oris propria di belakangnya.", "16", "10:00"],
    ["Frenulum labii superioris dan inferioris", "terlihat", "Lipatan di garis tengah yang melekatkan bibir ke gingiva. Coba lihat di bibirmu sendiri.", "17", "15:00"],
    ["Frenulum linguae dan plica fimbriata", "belum", "Slide 17 (berjudul Vestibulum Oris) juga memuat struktur di bawah lidah: frenulum linguae, plica fimbriata, plica dan caruncula sublingualis, glandula sublingualis, glandulae linguales.", "17", "—"],
    ["Batas cavitas oris propria", "belum", "Anterolateral arcus dentalis, atap palatum durum/molle, lantai diaphragma oris, posterior isthmus faucium.", "18", "15:00"],
    ["Diaphragma oris", "sulit", "Otot lantai mulut; di kadaver pertama tidak tampak. Menurut PPT tersusun dari m. digastricus venter anterior, m. mylohyoideus, dan m. geniohyoideus. Cek daftar ototnya di bagian Perlu dicek.", "19", "15:00"],
    ["M. digastricus venter anterior", "terlihat", "Ciri khas: tendon putih panjang. Inervasi (slide 19): n. mylohyoideus, cabang CN V3. Sama dengan m. mylohyoideus. M. geniohyoideus oleh n. hypoglossus (CN XII).", "19", "01:25–01:30"],
    ["Plicae palatinae transversae", "terlihat", "Lipatan melintang di palatum durum.", "20", "15:00–20:00"],
    ["Papilla incisiva dan raphe palati", "sulit", "Di garis tengah, jadi pada preparat yang dibelah hanya tampak setengah.", "20", "20:00"],
    ["M. palatoglossus dan palatopharyngeus", "terlihat", "Berada di arcus yang namanya sama. Ditunjuk di arcus → jawab otot sesuai arcusnya. Palatoglossus: mengangkat lidah posterior. Palatopharyngeus: menegangkan palatum molle dan mengangkat dinding faring saat menelan. Keduanya oleh rr. pharyngei n. vagus.", "21", "20:00"],
    ["M. tensor dan levator veli palatini", "sulit", "Hanya tampak sebagai titik. Tensor di atas, levator di bawah (torus levatorius). Tensor: menegangkan palatum molle, membuka ostium pharyngeum tubae auditivae (n. pterygoideus medialis, CN V3). Levator: mengangkat palatum molle (rr. pharyngei n. vagus).", "21", "20:00"],
    ["M. uvulae", "terlihat", "Mudah dikenali di tengah palatum molle. Memendekkan uvula (rr. pharyngei n. vagus).", "21", "20:00"],
    ["Inervasi cavum oris", "belum", "Atap (palatum dan gigi atas) oleh CN V2: n. infraorbitalis, nn. alveolares superiores. Lantai (gigi bawah) oleh CN V3: n. lingualis, n. alveolaris inferior (cabang mentalis, incisivus), n. buccalis. Menurut asisten cabangnya tidak perlu.", "22", "25:00"]
  ]},
  { id: "lingua", t: "Lingua dan dentes", sl: "slide 24–34", items: [
    ["Apex, corpus, radix linguae", "terlihat", "Puncak, badan, akar lidah.", "24", "25:00"],
    ["Sulcus terminalis", "terlihat", "Batas 2/3 anterior dan 1/3 posterior, di depan papilla vallata.", "24", "25:00"],
    ["Foramen caecum", "terlihat", "Lubang di tengah; sisa jalur migrasi ductus thyroglossus.", "24", "25:00"],
    ["Tonsilla lingualis", "terlihat", "Jaringan limfoid di bagian posterior lidah.", "24", "25:00"],
    ["Plica dan caruncula sublingualis", "sulit", "Plica sublingualis = muara ductus sublingualis (gl. sublingualis). Caruncula sublingualis = muara ductus submandibularis / Wharton (gl. submandibularis). Plica biasanya tidak tampak.", "25", "30:00"],
    ["Sulcus medianus, vallecula epiglottica, plica glossoepiglottica", "belum", "Slide 24 juga melabeli sulcus medianus, vallecula epiglottica, plica glossoepiglottica mediana dan lateralis, serta epiglottis.", "24", "25:00"],
    ["Papilla vallata", "terlihat", "Besar-besar, berjajar di depan sulcus terminalis.", "26", "30:00"],
    ["Papilla foliata", "sulit", "Hanya di posterolateral lidah.", "26", "30:00"],
    ["Papilla filiformis dan fungiformis", "belum", "Dua dari empat papilla lingualis di slide 26 (vallata, foliata, filiformis, fungiformis).", "26", "30:00"],
    ["Otot ekstrinsik lidah", "sulit", "Menggerakkan lidah. Salah satu otot -glossus \"enggak kelihatan sama sekali\". Tabel slide 28: palatoglossus (CN X) elevasi lidah posterior; styloglossus elevasi dan retraksi; genioglossus depresi dan protrusi; hyoglossus depresi dan retraksi (ketiganya CN XII).", "27–28", "35:00"],
    ["M. longitudinalis superior dan verticalis linguae", "terlihat", "Longitudinal di atas, vertikal di tengah. Semua otot intrinsik lidah oleh CN XII.", "29", "37:30"],
    ["M. longitudinalis inferior", "sulit", "Di bawah, lebih dalam.", "29", "37:30–40:00"],
    ["M. transversus linguae", "tidak", "Bercampur dengan verticalis; tidak bisa dikenali. Fungsi lengkap ada di slide 29 (lihat Perlu dicek).", "29", "37:30"],
    ["Corona, cervix, radix dentis", "sulit", "Preparat hanya menampakkan corona. Lapisan gigi (slide 31): enamelum, dentinum, pulpa dentis, cementum.", "31", "40:00"],
    ["Jenis gigi", "terlihat", "Per rahang: incisivus 4, caninus 2, premolar 4, molar 6. Molar 3 = gigi bungsu (wisdom tooth).", "32–34", "40:00"]
  ]},
  { id: "pharynx", t: "Pharynx dan esophagus", sl: "slide 36–47", items: [
    ["Pembagian pharynx", "belum", "Nasopharynx basis cranii–VC2 (CN V2), oropharynx VC2–VC3 (CN IX), laryngopharynx VC3–VC6 (CN X).", "36", "40:00"],
    ["Tonsilla pharyngea dan torus levatorius", "terlihat", "Di sudut posterosuperior nasopharynx. Struktur lain di slide 37–38: ostium pharyngeum tubae auditivae, torus tubarius (berisi tonsilla tubaria), plica salpingopalatina, plica salpingopharyngea.", "37–38", "20:00"],
    ["Arcus palatoglossus dan palatopharyngeus", "terlihat", "Tonsilla palatina terletak di antara keduanya.", "39", "45:00"],
    ["Isthmus faucium", "terlihat", "Batas antara cavitas oris propria dan oropharynx: palatum molle, arcus palatoglossus, dorsum linguae.", "39", "45:00"],
    ["Recessus piriformis", "terlihat", "Cekungan di laryngopharynx.", "40", "45:00"],
    ["Plica n. laryngei superioris", "sulit", "Lipatan di recessus piriformis; di dalamnya berjalan r. internus n. laryngei superioris.", "40", "45:00"],
    ["Esophagus pars cervicalis, thoracica, abdominalis", "terlihat", "Cervicalis VC6–VT1 (5–8 cm), thoracica VT1–VT10 (16 cm), abdominalis VT10–VT11 (1–4 cm, sangat pendek, di bawah diafragma). Cervicalis/thoracica dibatasi apertura thoracica superior; thoracica/abdominalis dibatasi hiatus esophagealis.", "43", "45:00–50:00"],
    ["Constrictio pharyngoesophagea", "belum", "Akibat m. cricopharyngeus, peralihan laryngopharynx ke esophagus.", "44", "50:00"],
    ["Constrictio bronchoaortica", "belum", "Persilangan arcus aorta dengan bronchus principalis sinistra (VT3).", "44", "50:00"],
    ["Constrictio diaphragmatica", "belum", "Di hiatus esophagealis (VT10).", "44", "50:00"],
    ["Arteri esophagus", "belum", "Menurut slide 45: a. thyroidea inferior, aorta pars thoracica (rr. esophagei), a. gastrica sinistra, rr. esophagei a. bronchiales. Asisten: \"insyaallah enggak keluar\".", "45", "55:00"],
    ["Vena esophagus", "belum", "Menurut slide 46: v. thyroidea inferior, v. azygos, v. hemiazygos accessoria, v. hemiazygos, v. gastrica sinistra.", "46", "55:00"],
    ["Persarafan esophagus", "belum", "Plexus esophageus dibentuk n. vagus dan truncus sympathicus.", "47", "55:00"]
  ]},
  { id: "gaster", t: "Gaster dan duodenum", sl: "slide 50–59", items: [
    ["Cardia, fundus, corpus, pars pylorica", "terlihat", "Fundus lebih tinggi dari tempat masuk esophagus. Diagram slide 50 juga melabeli antrum pyloricum, canalis pyloricus, dan fornix gastricus.", "50", "55:00–01:00"],
    ["Curvatura major dan minor", "terlihat", "Lengkungan besar dan kecil.", "50", "01:00"],
    ["Incisura angularis dan incisura cardiaca", "sulit", "Sudut-sudut tajam pada gaster.", "50", "01:00"],
    ["M. sphincter pylori vs ostium pyloricum", "sulit", "Ditanya otot → m. sphincter pylori. Ditanya lubang → ostium pyloricum.", "50", "01:00"],
    ["Rugae gastricae", "terlihat", "Lipatan mukosa yang memungkinkan lambung membesar saat terisi.", "51", "01:00"],
    ["Plica longitudinalis gastricae", "sulit", "Plica longitudinalis gastricae = Magenstrasse. Di sepanjang curvatura minor; jalur cepat air minum.", "51", "01:05"],
    ["Pars duodeni", "terlihat", "Superior (VL1–VL2), descendens (VL1–VL3 dextra), horizontalis (VL3 dextra), ascendens (VL3 dextra–VL2 sinistra). Menurut PPT, superior dan ascendens intraperitoneal; descendens dan horizontalis retroperitoneal (lihat Perlu dicek).", "56", "01:05–01:10"],
    ["Flexura duodeni superior, inferior, duodenojejunalis", "sulit", "Belokan di antara pars duodeni. Superior VL1 dextra, inferior VL3 dextra, duodenojejunalis VL2 sinistra.", "57", "01:10"],
    ["Plicae circulares duodeni", "terlihat", "Memperluas permukaan penyerapan. Ampulla (bulbus) duodeni di pars superior tidak punya plicae circulares.", "57", "01:10"],
    ["Plica longitudinalis duodeni", "sulit", "Di pars descendens, proksimal dari papilla duodeni major.", "57", "01:10"],
    ["Papilla duodeni major dan minor", "sulit", "Major (Vateri): muara ampulla hepatopancreatica. Minor: muara ductus pancreaticus accessorius (Santorini), tidak konstan. Ductus pancreaticus utama = Wirsung. Keduanya kecil.", "57–58", "01:15–01:20"],
    ["Lig. Treitz", "tidak", "Batas GIT atas dan bawah, karena itu jadi penutup Sesi 1. Membentang dari crus dextrum diaphragmatis ke flexura duodenojejunalis (m. suspensorius duodeni). Tidak akan terlihat di preparat.", "59", "01:10"]
  ]}
];

const REMARKS = [
  { t: "Penting atau perlu dicatat", items: [
    ["Ini tolong dicatat ya", "Pembagian vestibulum oris dan cavitas oris propria oleh arcus dentalis.", "16", "10:00"],
    ["Isthmus faucium itu batas, catat", "Jangan jawab sebagai lubang atau lingkaran.", "39", "45:00"],
    ["Pasti nanti bakal recessus piriformis, catat", "Kalau ditanya cekungan di laring.", "40", "45:00"],
    ["Kalau misalkan saluran, baru ductus pancreaticus. Catat", "Muara atau tonjolan = papilla; saluran = ductus.", "57–58", "01:15"],
    ["Buccinator baru ada kalau habis ada masseter, catat", "Buccinator lebih dalam dari masseter.", "12–13", "10:00"],
    ["Ini patokan penting", "Lig. Treitz sebagai batas GIT atas dan bawah.", "59", "01:10"]
  ]},
  { t: "Penanda dari PPT", items: [
    ["Ditandai kotak MERAH = struktur penting", "Keterangan di slide mandibula (6–7). Posisi kotaknya hanya ada di gambar, jadi lihat slide aslinya.", "6–7", "PPT"],
    ["Cek notes / Baca notes", "Slide 3, 4, 9, 11, 12 dan 14 (\"NOTESSS!!\"). Isi notes belum terbaca di sini.", "3–14", "PPT"],
    ["Nice to know", "Canalis incisivus (3), hiatal hernia (48), bedah bariatrik (54): tambahan, bukan inti.", "3, 48, 54", "PPT"]
  ]},
  { t: "Kata kunci untuk membedakan", soft: true, items: [
    ["Lihat arah seratnya", "Depressor labii inferioris medial→lateral bawah; depressor anguli oris lateral→medial.", "11", "07:30"],
    ["Yang vertikal itu yang medial", "M. pterygoideus medialis vertikal dan lebih dalam.", "14", "01:30"],
    ["Ciri-cirinya tendon", "Digastricus punya tendon putih yang panjang.", "19", "01:30"],
    ["Pegang di verticalis", "Untuk otot intrinsik lidah, karena transversus tidak bisa dikenali.", "29", "37:30"]
  ]}
];

const CLINIC = [
  ["Benda asing di esofagus", "Makanan yang tersangkut cenderung berhenti di salah satu dari tiga constrictio, jadi lokasinya bisa ditebak di X-ray atau CT.", "44", "50:00"],
  ["Hiatal hernia", "Lemahnya hiatus diafragma dan membrana phrenoesophagealis membuat gaster naik ke mediastinum. Tipe I (sliding, tersering): GEJ dan kardia bergeser ke kranial, sering tanpa gejala atau GERD. Tipe II–IV (paraesofageal, 5–10%): II fundus, III campuran, IV organ lain seperti kolon, lien, pankreas. Komplikasi: inkarserata, volvulus, iskemia, gangren. Berlabel \"Nice to know\" di PPT, tapi asisten menyarankan dibaca.", "48", "55:00"],
  ["Bedah bariatrik", "Empat jenis di slide 54: RYGB, gastric band (LAGB), sleeve gastrectomy (LSG), BPD-DS. LSG membuang sekitar 80% lambung (fundus dan curvatura major), menyisakan sleeve di curvatura minor, sehingga cepat kenyang. RYGB membuat kantong kecil dari cardia lalu disambung ke jejunum (Roux limb). Berlabel \"Nice to know\".", "54", "01:05"]
];

const CHECKS = [
  ["Otot diaphragma oris", "Disebut geniohyoideus lalu \"styloglossus\".", "Slide 19: m. digastricus venter anterior, m. mylohyoideus, m. geniohyoideus.", "Pakai versi PPT; styloglossus adalah otot ekstrinsik lidah.", "15:00"],
  ["Ductus atau ampulla hepatopancreatica", "Asisten sendiri tidak yakin dan bilang akan mencarinya.", "Slide 58: ampulla hepatopancreatica (gabungan ductus choledochus dan ductus pancreaticus) dengan sphincter of Oddi.", "Pakai \"ampulla hepatopancreatica\".", "01:15–01:20"],
  ["Nama constrictio pertama", "Disebut penyempitan karena m. cricopharyngeus.", "Slide 44: constrictio pharyngoesophagea.", "Hafalkan nama di PPT.", "50:00"],
  ["Inervasi oropharynx", "Sempat disebut CN XII, lalu dikoreksi.", "Slide 36: CN IX.", "Pakai CN IX.", "40:00"],
  ["Level pars abdominalis esophagus", "Terdengar \"T12, 10 sampai 11\".", "Slide 43: VT10–VT11.", "Pakai VT10–VT11.", "50:00"],
  ["Pterygoideus lateral vs medial", "Di kadaver sempat tertukar beberapa kali.", "Kesimpulan akhir: medialis vertikal dan lebih dalam.", "Cek ulang di atlas.", "01:27–01:30"],
  ["Isi \"notes\" di slide 3, 4, 9, 11, 12, 14", "Asisten tidak membahasnya lisan, tetapi slide ditandai \"baca notes\".", "Teks PPT yang dipakai tidak memuat speaker notes.", "Buka PPT asli dan baca bagian notes untuk slide-slide itu.", "—"],
  ["Fungsi m. palatoglossus", "Tidak dibahas rinci.", "Slide 21: mengangkat bagian posterior lidah. Slide 28: elevasi lingua posterior dan depresi palatum.", "Hafalkan \"elevasi lidah posterior\"; \"depresi palatum\" hanya di slide 28.", "20:00"],
  ["Fungsi otot intrinsik lidah", "Transversus dianggap tidak keluar.", "Teks slide 29: longitudinalis superior elevasi apex dan memendekkan; inferior menyempitkan dan memanjangkan; verticalis meluruskan dan memendekkan; transversus depresi apex dan melebarkan.", "Sebagian fungsi tampak bergeser dari buku teks (transversus umumnya menyempitkan dan memanjangkan). Teks ini hasil ekstraksi, jadi lihat langsung slide 29 sebelum menghafal.", "37:30"],
  ["Lokasi peritoneal pars duodeni", "Tidak dibahas di rekaman.", "Slide 56: superior dan ascendens intraperitoneal; descendens dan horizontalis retroperitoneal. Slide 33 PPT Sesi 2: pars ascendens retroperitoneal, pars superior hanya 2 cm proksimal yang intraperitoneal.", "PPT Sesi 1 dan Sesi 2 saling berbeda. Versi Sesi 2 sejalan dengan buku teks, jadi pakai itu dan tanyakan bila ada soal.", "01:05"]
];

const SKIPPED = [
  ["Detail os mandibulae", "5–7"],
  ["Inervasi otot diaphragma oris: n. mylohyoideus (CN V3) untuk digastricus venter anterior dan mylohyoideus; n. hypoglossus untuk geniohyoideus", "19"],
  ["Otot ekstrinsik lidah satu per satu (fungsi, inervasi): ada di Perlu dicek dan grup Lingua", "27–28"],
  ["Ostium pharyngeum tubae, torus tubarius, plica salpingopalatina dan salpingopharyngea", "37–38"],
  ["Waldeyer's ring: 6 tonsil (pharyngea 1, tubaria 2, palatina 2, lingualis 1)", "41"],
  ["Drainase vena dan plexus esophageus (hanya sekilas); limfatik: nodi paratracheales, mediastinales posteriores, coeliaci, gastrici sinistri", "46–47"],
  ["Lapisan tunica muscularis gaster: stratum longitudinale, circulare, fibrae obliquae (luar ke dalam)", "51"],
  ["Omentum majus (curvatura major ke colon transversum; lig. gastrophrenicum, gastrosplenicum, gastrocolicum) dan omentum minus (hepar ke curvatura minor; lig. hepatoduodenale, hepatogastricum), bursa omentalis di belakangnya", "52–53"],
  ["Sphincter of Oddi: m. sphincter ductus choledochi, ductus pancreatici, dan ampullae hepatopancreaticae", "58"]
];

return {
  id: "1",
  tab: "Sesi 1",
  tabSub: "GIT atas",
  kicker: "Blok I.3 · Praktikum Anatomi · Sesi 1",
  title: "Saluran Cerna Atas",
  lede: "Dari cavum oris sampai duodenum. Hasil mencocokkan rekaman praktikum dengan teks lengkap PPT Ajar Atrium (termasuk label gambar dan tabel otot): apa yang terlihat di preparat, apa yang kemungkinan keluar saat tentamen, dan apa saja yang ditekankan asisten.",
  storageKey: "tentamen-i3s1-done",
  ledes: {
    sinyal: "Sinyal paling jelas: fokus soal ke organ baru, fungsi otot palatum molle kemungkinan keluar, dan limfatik esofagus tidak keluar.",
    remarks: "Asisten paling sering bilang \"catat\" untuk pembagian ruang mulut, isthmus faucium, recessus piriformis, dan papilla duodeni. Kutipan diambil dari transkrip, jadi cocokkan dengan audio bila perlu.",
    cek: "Beberapa ucapan di rekaman berbeda dengan PPT atau tidak pasti. Untuk tentamen, utamakan istilah di PPT."
  },
  skippedNote: 'Rekaman paling rusak di sekitar <span class="mono">25:00–35:00</span> (lidah), <span class="mono">01:00–01:10</span> (gaster dan duodenum), dan <span class="mono">01:27–01:30</span> (keliling kadaver). Kalau punya audionya, putar ulang bagian itu.',
  pptName: "I.3 Sesi 1 Upper GIT",
  SIGNALS, GROUPS, REMARKS, CLINIC, CHECKS, SKIPPED
};
})());
