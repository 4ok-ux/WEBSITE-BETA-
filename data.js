/* =====================================================================
   DATA.JS — FILE DATA WEBSITE HIMATA UBB
   ---------------------------------------------------------------------
   Kamu cukup edit file ini kalau mau mengganti:
   - Periode Kepengurusan
   - Daftar Pengurus Inti (BPH) & Departemen
   - Daftar Program Kerja Besar
   - Galeri Dokumentasi & Berita Kegiatan

   Tips:
   - Kalau belum punya foto, biarkan `foto: ""` (nanti otomatis tampil
     inisial atau kotak placeholder yang rapi).
   - Kalau sudah punya foto, simpan di folder `assets/` lalu isi
     misalnya: `foto: "assets/ketua.jpg"`
   ===================================================================== */

const INFO_KEPENGURUSAN = {
  nama: "Kepengurusan",
  periode: "2026/2027",
  deskripsi:
    "Susunan Badan Pengurus Harian (BPH) dan Departemen HIMATA UBB periode aktif.",
};

/* --- 1. BADAN PENGURUS HARIAN (BPH) --- */
const DATA_BPH = [
  {
    jabatan: "Ketua Himpunan",
    nama: "Dihon Gabriel Sidabutar",
    angkatan: "Angkatan 2024",
    inisial: "KH",
    foto: "assets/Kahim.jpg", // Contoh jika sudah ada foto: "assets/ketua.jpg"
  },
  {
    jabatan: "Wakil Ketua",
    nama: "Naufal Hafidz Pratama",
    angkatan: "Angkatan 2024",
    inisial: "WK",
    foto: "assets/Wakahim.jpg",
  },
  {
    jabatan: "Sekretaris Umum",
    nama: "[Nama Sekretaris]",
    angkatan: "Angkatan 20XX",
    inisial: "SK",
    foto: "",
  },
  {
    jabatan: "Bendahara Umum",
    nama: "[Nama Bendahara]",
    angkatan: "Angkatan 20XX",
    inisial: "BD",
    foto: "",
  },
];

/* --- 2. DEPARTEMEN / DIVISI ---
   Berisi 7 departemen resmi HIMATA UBB lengkap dengan kepala, bidang, dan anggota.
   Klik kartu departemen di website untuk melihat struktur lengkapnya. */
const DATA_DEPARTEMEN = [
  {
    kode: "SC PERHAPI",
    nama: "SC PERHAPI UBB",
    subjudul: "Student Chapter Perhimpunan Ahli Pertambangan Indonesia UBB",
    deskripsi:
      "Student Chapter Perhimpunan Ahli Pertambangan Indonesia Universitas Bangka Belitung disingkat SC PERHAPI UBB merupakan suatu departemen yang bernaung langsung dalam Himpunan Mahasiswa Teknik Pertambangan yang disingkat HIMATA. SC PERHAPI UBB merupakan jembatan penghubung antara PERHAPI PUSAT dan HIMATA UBB serta sebagai wadah mahasiswa Teknik Pertambangan UBB untuk mengembangkan kemampuan di bidang pertambangan umum, mineral, dan batubara.",
    ketua: "Fahri Irawan",
    ketuaNim: "1032411035",
    labelKetua: "Kepala Departemen SC PERHAPI",
    bidang: [
      {
        nama: "Eksternal",
        labelKepala: "Kepala Bidang Eksternal",
        kepala: { nama: "Joan Olipi Siregar", nim: "1032411042" },
        anggota: [
          { nama: "Muhamad Rifki Pratama Putra", nim: "1032411013" },
          { nama: "Yoga Dwi Pranata Putra", nim: "1332511026" },
          { nama: "Dian Kesuma Teras", nim: "1332511003" },
        ],
      },
      {
        nama: "Pelatihan, Pendidikan, dan Sertifikasi",
        labelKepala: "Kepala Bidang Pelatihan, Pendidikan dan Sertifikasi",
        kepala: { nama: "Salsabila Rahmadini", nim: "1032411054" },
        anggota: [
          { nama: "Keysha Anjani", nim: "1332511011" },
          { nama: "Selvi Sovia Marlin", nim: "1332511020" },
        ],
      },
      {
        nama: "Infokom",
        labelKepala: "Kepala Bidang Infokom",
        kepala: { nama: "Beby Rahma Emilia", nim: "1032411003" },
        anggota: [
          { nama: "Muhammad Dio Saputra", nim: "1332511013" },
          { nama: "Muhamad Fatir Alfath", nim: "1032411046" },
        ],
      },
    ],
  },
  {
    kode: "ADSOS",
    nama: "Departemen Agama dan Sosial",
    deskripsi:
      "Departemen Adsos merupakan departemen yang menaungi segala kegiatan mahasiswa di bidang keagamaan dan hubungan sosial antar mahasiswa di lingkup keluarga Mahasiswa Pertambangan. Dibentuk dalam upaya penyaluran aspirasi mahasiswa dalam bidang agama dan sosial kemanusiaan di lingkup Keluarga Mahasiswa Himpunan Mahasiswa Pertambangan (KM HIMATA).",
    ketua: "M. Angga Tirta",
    ketuaNim: "1032411014",
    labelKetua: "Kepala Departemen ADSOS",
    bidang: [
      {
        nama: "Agama",
        labelKepala: "Kepala Bidang Agama",
        kepala: { nama: "Johnly Verganta", nim: "1032411010" },
        anggota: [
          { nama: "Amelia Andriyani", nim: "1332511058" },
          { nama: "Juliana Siregar", nim: "1332511008" },
          { nama: "Anjas Silalahi", nim: "1332511029" },
          { nama: "Matias Hutabarat", nim: "1332511043" },
        ],
      },
      {
        nama: "Sosial",
        labelKepala: "Kepala Bidang Sosial",
        kepala: { nama: "Hanif Mubarokah", nim: "1032411040" },
        anggota: [
          { nama: "Kesya Setia Mahardika", nim: "1332511010" },
          { nama: "Fathin Atallah", nim: "1332511005" },
          { nama: "Gesit Sigit Islami Fasha", nim: "1032411005" },
          { nama: "Misela", nim: "1032411012" },
          { nama: "Hafiz Nauvaldry", nim: "1032411006" },
        ],
      },
    ],
  },
  {
    kode: "PSDM",
    nama: "Departemen Pengembangan Sumber Daya Mahasiswa",
    deskripsi:
      "Departemen Pengembangan Sumber Daya Mahasiswa (PSDM) hadir sebagai wadah untuk mengasah potensi mahasiswa, membentuk karakter, serta mengembangkan kemampuan dan jiwa kepemimpinan. Melalui sinergi Pusdiklat, Danus, dan Satam ID, kami berkomitmen menciptakan kader yang berkualitas, berintegritas, dan bertanggung jawab demi kemajuan HIMATA. Bersama PSDM, mari tumbuh, berkembang, dan berkarya untuk masa depan yang lebih baik!",
    ketua: "Christian Simanjuntak",
    ketuaNim: "1032411031",
    labelKetua: "Kepala Departemen PSDM",
    bidang: [
      {
        nama: "Pusdiklat",
        labelKepala: "Kepala Bidang Pusdiklat",
        kepala: { nama: "Dwi Aditya Maulana", nim: "1032411033" },
        anggota: [
          { nama: "Josua Smith Nadeak", nim: "1032411043" },
          { nama: "Bima Naufaridho", nim: "1332511002" },
          { nama: "M. Faqiih Bryanwijaya", nim: "1332511065" },
          { nama: "Naila Khairun", nim: "1332511067" },
          { nama: "Pyriel Yohansen Nainggolan", nim: "1332511016" },
          { nama: "Timothy Siahaan", nim: "1332511054" },
          { nama: "Vania Elysia", nim: "1332511055" },
        ],
      },
      {
        nama: "Danus",
        labelKepala: "Kepala Bidang Danus",
        kepala: { nama: "Aliya Sucianty", nim: "1032411028" },
        anggota: [
          { nama: "Dimaz Pramono", nim: "1332511035" },
          { nama: "Karista Nasywa Afifah", nim: "1332511009" },
        ],
      },
      {
        nama: "Satam ID",
        judul: "Satam ID",
        labelKepala: "Manajer Satam",
        kepala: { nama: "Rasyah Al Hafiz", nim: "1332511069" },
        anggota: [],
      },
    ],
  },
  {
    kode: "3DPT",
    nama: "Departemen Tri Dharma Perguruan Tinggi",
    deskripsi:
      "Tri Dharma hadir sebagai akar, batang, dan naungan bagi himpunan. Melalui pendidikan, penelitian, dan pengabdian, kami berkomitmen menumbuhkan ilmu, mengembangkan gagasan, dan menghadirkan manfaat nyata bagi masyarakat dan lingkungan. Karena setiap ilmu adalah bekal, dan setiap bekal layak untuk dibagikan!",
    ketua: "Putra Handika Samosir",
    ketuaNim: "1032411020",
    labelKetua: "Kepala Departemen 3DPT",
    bidang: [
      {
        nama: "Pendidikan",
        labelKepala: "Kepala Bidang Pendidikan",
        kepala: { nama: "M. Rama Rizky", nim: "1032411016" },
        anggota: [
          { nama: "Sanny F. Tarihoran", nim: "1332511052" },
          { nama: "Zahrina Afrianti", nim: "1332511027" },
          { nama: "Jos M.P. Perangin Angin", nim: "1332511042" },
        ],
      },
      {
        nama: "Penelitian",
        labelKepala: "Kepala Bidang Penelitian",
        kepala: { nama: "Maulana Muludan", nim: "1032411067" },
        anggota: [
          { nama: "M. Fachri Azis", nim: "1032411061" },
          { nama: "William Ifolala Gulo", nim: "1332511023" },
          { nama: "Salwa Al Waqiyah", nim: "1332511073" },
        ],
      },
    ],
  },
  {
    kode: "PMB",
    nama: "Departemen Pengembangan Minat dan Bakat",
    deskripsi:
      "Departemen Pengembangan Minat dan Bakat (PMB) merupakan salah satu departemen dalam Himpunan Mahasiswa Pertambangan (HIMATA) yang dibentuk sebagai wadah untuk menampung, menyalurkan, serta mengembangkan minat dan bakat seluruh mahasiswa dan mahasiswi yang tergabung dalam HIMATA. Departemen PMB hadir bukan hanya untuk mewadahi individu yang telah memiliki bakat atau kemampuan, tetapi juga memberikan kesempatan bagi mahasiswa yang memiliki ketertarikan, keinginan, dan semangat untuk belajar serta berkembang dalam berbagai bidang, khususnya olahraga, seni, dan kreativitas.",
    ketua: "Irfandi Situmeang",
    ketuaNim: "1032411008",
    labelKetua: "Kepala Departemen PMB",
    bidang: [
      {
        nama: "Olahraga",
        labelKepala: "Kepala Bidang Olahraga",
        kepala: { nama: "Nouval Ardya Pastika", nim: "1032411049" },
        anggota: [
          { nama: "Jhon Prima Barutu", nim: "1032411009" },
          { nama: "Nova Ronika", nim: "1032411050" },
          { nama: "Wayan Shindu", nim: "1032411025" },
          { nama: "Rizki Pratama", nim: "1332511019" },
          { nama: "Goklas P. Sihombing", nim: "1332511006" },
          { nama: "Teopilus Tarigan", nim: "1332511021" },
          { nama: "Syifa Rahmadini", nim: "1332511074" },
        ],
      },
      {
        nama: "Seni dan Sastra",
        labelKepala: "Kepala Bidang Seni dan Sastra",
        kepala: { nama: "Nabila Adelia", nim: "1032411064" },
        anggota: [
          { nama: "Gizza Kirana", nim: "1332511040" },
          { nama: "Chrisy R. Simarmata", nim: "1332511032" },
          { nama: "Moses S. Novanto", nim: "1332511044" },
        ],
      },
    ],
  },
  {
    kode: "HUMAS",
    nama: "Departemen Hubungan Mahasiswa",
    deskripsi:
      "Departemen Hubungan Mahasiswa (HUMAS) hadir sebagai jembatan yang menghubungkan berbagai pihak melalui komunikasi, kepercayaan, dan keterbukaan. Tidak hanya menjadi penyampai informasi, HUMAS juga berperan sebagai pendengar aspirasi, pembangun relasi, serta penghubung yang menyatukan perbedaan. Melalui sinergi eksternal, internal, dan kajian, kami berkomitmen menciptakan hubungan yang harmonis, memperluas jaringan kolaborasi, serta membangun komunikasi yang berkelanjutan. Karena hubungan yang kuat berawal dari komunikasi yang baik, dan kolaborasi yang hebat tumbuh dari kepercayaan!",
    ketua: "Heri Raja Lottung Siregar",
    ketuaNim: "1032411007",
    labelKetua: "Kepala Departemen HUMAS",
    bidang: [
      {
        nama: "Eksternal",
        labelKepala: "Kepala Divisi Bidang Eksternal",
        kepala: { nama: "Muhammad Axel Barokah", nim: "1032411062" },
        anggota: [
          { nama: "Kesha Eravarezi", nim: "1332511064" },
          { nama: "Natashya Joanna", nim: "1332511047" },
          { nama: "Naestro Vallentino", nim: "1032411048" },
        ],
      },
      {
        nama: "Internal",
        labelKepala: "Kepala Divisi Bidang Internal",
        kepala: { nama: "Muhammad Abimanyu", nim: "1032411047" },
        anggota: [
          { nama: "Reiya Alfasih", nim: "1032411052" },
          { nama: "Togi Silaban", nim: "1332511022" },
          { nama: "Barruna Syaputra", nim: "1332511030" },
        ],
      },
      {
        nama: "Kajian",
        labelKepala: "Kepala Bidang Kajian",
        kepala: { nama: "Althaf Hafizh Abrar", nim: "1032411059" },
        anggota: [
          { nama: "Faris Algifahri", nim: "1332511004" },
        ],
      },
    ],
  },
  {
    kode: "MEDKOMINFO",
    nama: "Departemen Media Komunikasi dan Informasi",
    deskripsi:
      "Medkominfo hadir sebagai pusat gravitasi dan jembatan informasi. Medkominfo menciptakan daya tarik engagement yang kuat melalui visual, kreativitas, teknologi dan narasi, sehingga membangun citra positif yang dapat membuat publik merasa terikat, peduli, dan ingin bergerak bersama visi organisasi. Beyond Words, Beyond Visuals!",
    ketua: "Fransesco Ciang Burju",
    ketuaNim: "1032411037",
    labelKetua: "Kepala Departemen MEDKOM",
    bidang: [
      {
        nama: "Media",
        labelKepala: "Kepala Bidang Media",
        kepala: { nama: "Novran Aqilah", nim: "1032411018" },
        anggota: [
          { nama: "Fahriel Akbar", nim: "1332511036" },
          { nama: "Daffina Manurung", nim: "1332511034" },
          { nama: "Rhido Arya Putra", nim: "1332511071" },
          { nama: "Rhido Agung Sapta Putra", nim: "1332511072" },
          { nama: "M. Naufal Arasyid", nim: "1032411011" },
        ],
      },
      {
        nama: "Informasi",
        labelKepala: "Kepala Bidang Informasi",
        kepala: { nama: "Echa Maharani", nim: "1032411034" },
        anggota: [
          { nama: "Fauzia Chaeruna", nim: "1332511038" },
          { nama: "Ibnu Alwaafi", nim: "1332511041" },
        ],
      },
    ],
  },
];

/* --- 3. PROGRAM KERJA BESAR (selain Spotlight DAMC di index.html) --- */
const DATA_PROKER = [
  {
    kategori: "Kompetisi & Event",
    judul: "Pekan Ilmiah Pertambangan (PIP)",
    deskripsi:
      "Rangkaian kompetisi dan festival pertambangan tahunan (tercatat 2017 & 2019), meliputi Lomba Cerdas Cermat, Essay & Video Pendek SMA/SMK, Mural, Maket, Seminar, Bazaar, hingga cabang HSMC (Sluice Box, Bangka Drill, Swede Sawing, Hand Steel, Hand Mucking, dan Rock & Mineral Identification).",
    jadwal: "Arsip Blog: 2017 & 2019",
  },
  {
    kategori: "Teknis & Digitalisasi",
    judul: "Pelatihan Pengoperasian Drone & Pemetaan",
    deskripsi:
      "Pelatihan yang diinisiasi Bidang Pusdiklat Departemen PSDM bersama narasumber alumni untuk membahas teori dan praktik pengambilan data udara menggunakan drone serta pengolahan peta dengan Agisoft dan ArcGIS.",
    jadwal: "Tercatat: 14–15 Februari 2026",
  },
  {
    kategori: "Industri & Keilmuan",
    judul: "Field Trip Industri Pertambangan",
    deskripsi:
      "Kunjungan lapangan HIMATA SC – PERHAPI UBB dan Departemen PSDM ke industri pertambangan, termasuk Unit Penambangan Laut Bangka (UPLB) Dermaga Teluk Uber PT TIMAH Tbk untuk meninjau operasional Kapal Keruk 21 Singkep 1.",
    jadwal: "Tercatat: Mei 2023 & Maret 2018",
  },
  {
    kategori: "Pengabdian Masyarakat",
    judul: "HIMATA Mengabdi & Bina Desa",
    deskripsi:
      "Program sosial dan literasi masyarakat seperti Pojok Baca Kreatif di Desa Pagarawan (Kec. Merawang), kunjungan edukasi PAUD Alfariga Desa Mangkol, HIMATA UBB Bersolek, serta tradisi Pengabdian Angkatan pasca-PDH.",
    jadwal: "Rutin • Terbaru: Februari 2026",
  },
  {
    kategori: "Akademik & Kebijakan",
    judul: "Seminar Nasional, Kuliah Umum & Webinar Series",
    deskripsi:
      "Forum diskusi isu regulasi dan karier pertambangan bersama ESDM, PERHAPI, IKA Teknik Pertambangan UBB, dan praktisi industri (termasuk Seminar Omnibus Law 2020, Kuliah Umum Reklamasi & Pascatambang 2022, dan Webinar Series).",
    jadwal: "Rutin lintas periode",
  },
  {
    kategori: "Prestasi & Delegasi",
    judul: "Tim Kompetisi SATAM ID",
    deskripsi:
      "Ksatria Tambang Indonesia (SATAM ID) sebagai tim delegasi kompetisi pertambangan HIMATA UBB yang menorehkan prestasi nasional: Juara Umum 2 SMEN 2019, Juara Umum II DAMC II 2020, dan Juara Umum III SMC I 2023.",
    jadwal: "Aktif berkompetisi",
  },
];

/* --- 4. GALERI DOKUMENTASI ---
   kategori yang tersedia: "event", "akademik", atau "sosial"
   tone dipakai selama `foto` masih kosong: "navy", "gold", atau "slate" */
const DATA_GALERI = [
  {
    judul: "Depati Amir Mining Competition (DAMC)",
    kategori: "event",
    tanggal: "Arsip Event Nasional",
    deskripsi:
      "Dokumentasi kemeriahan rangkaian acara dan malam puncak Depati Amir Mining Competition (DAMC), ajang kompetisi pertambangan tingkat nasional yang digelar HIMATA UBB.",
    foto: "assets/Damc konser.jpg",
    tone: "navy",
  },
  {
    judul: "Pelatihan Drone & Pemetaan Digital",
    kategori: "akademik",
    tanggal: "Februari 2026",
    deskripsi:
      "Kegiatan Bidang Pusdiklat PSDM bersama alumni membahas pengambilan data udara dengan drone serta pengolahan peta menggunakan Agisoft dan ArcGIS.",
    foto: "",
    tone: "gold",
  },
  {
    judul: "Pojok Baca Kreatif — Bina Desa Pagarawan",
    kategori: "sosial",
    tanggal: "Februari 2026",
    deskripsi:
      "Pembangunan pojok baca ramah anak, sosialisasi literasi, dan pelatihan pengelolaan limbah rumah tangga di Desa Pagarawan, Kecamatan Merawang.",
    foto: "",
    tone: "slate",
  },
  {
    judul: "Field Trip HIMATA SC – PERHAPI (PT TIMAH Tbk)",
    kategori: "akademik",
    tanggal: "Mei 2023",
    deskripsi:
      "Kunjungan industri bertema 'Goes to Mining Industry' di Unit Penambangan Laut Bangka (UPLB) Dermaga Teluk Uber untuk meninjau Kapal Keruk 21 Singkep 1.",
    foto: "",
    tone: "navy",
  },
  {
    judul: "Juara Umum III SMC I 2023 — SATAM ID",
    kategori: "event",
    tanggal: "Mei 2023",
    deskripsi:
      "Tim SATAM ID meraih 1 emas, 3 perak, dan 1 perunggu pada ajang Singinjai Mining Competition I (SMC I) 2023 di Universitas Jambi.",
    foto: "",
    tone: "gold",
  },
  {
    judul: "HIMATA Mengabdi & Pengabdian Angkatan",
    kategori: "sosial",
    tanggal: "Arsip Pengabdian",
    deskripsi:
      "Rangkaian pengabdian masyarakat, edukasi anak (PAUD Alfariga), dan aksi HIMATA Bersolek di lingkungan kampus serta Bangka Tengah/Merawang.",
    foto: "",
    tone: "slate",
  },
];

/* --- 5. BERITA & PENGUMUMAN KEGIATAN ---
   Diambil langsung dari arsip blog resmi himatambangubb.blogspot.com */
const DATA_BERITA = [
  {
    kategori: "Esai",
    tanggal: "1 Apr 2026",
    judul: "Dari Luar Keliatan Keras, Ternyata Ini Dunia Teknik Pertambangan",
    ringkasan:
      "Tulisan reflektif mahasiswa Teknik Pertambangan UBB (Gizza Kirana) mengenai realitas perkuliahan yang memadukan ilmu kebumian, analisis strategis, dan kerja tim.",
    url: "https://himatambangubb.blogspot.com/2026/04/dari-luar-keliatan-keras-ternyata-ini.html",
    isi: [
      "Artikel opini mahasiswa yang ditulis oleh Gizza Kirana (NIM: 1332511040) ini mengangkat sisi lain dunia perkuliahan Teknik Pertambangan yang kerap dianggap keras dari luar.",
      "Di balik citra lapangan yang menantang, mahasiswa Teknik Pertambangan belajar memadukan teori mineral, batuan, dan kondisi bumi dengan kemampuan analisis strategis, kerja tim, serta adaptasi.",
    ],
  },
  {
    kategori: "Akademik",
    tanggal: "16 Feb 2026",
    judul: "Tingkatkan Kompetensi Digital, HIMATA UBB Gelar Pelatihan Drone & Pemetaan",
    ringkasan:
      "Bidang Pusdiklat PSDM menggelar pelatihan pengoperasian drone dan pemetaan berbasis Agisoft serta ArcGIS bersama alumni Dayu Anggara.",
    url: "https://himatambangubb.blogspot.com/2026/04/tingkatkan-kompetensi-digital-himata.html",
    isi: [
      "Pada 14–15 Februari 2026, Bidang Pusdiklat Departemen PSDM HIMATA UBB menyelenggarakan pelatihan pengoperasian drone dan pemetaan digital dengan penanggung jawab Dwi Aditya Maulana.",
      "Bersama narasumber alumni Dayu Anggara (Drone Pilot, GIS Analyst, Mine Engineer), peserta mempelajari teori dan praktik pengambilan data udara serta pengolahan data menggunakan Agisoft dan ArcGIS.",
      "Kegiatan ini tercatat dalam artikel blog dengan Ketua Himpunan Hafizh Afifullah dan Kepala Departemen PSDM Trio Pandu Winata.",
    ],
  },
  {
    kategori: "Sosial",
    tanggal: "16 Feb 2026",
    judul: "Membangun Desa Lewat Kata: Inisiatif Pojok Baca Kreatif dari HIMATA UBB",
    ringkasan:
      "Program Bina Desa HIMATA UBB di Desa Pagarawan, Merawang, menghadirkan pojok baca ramah anak, sosialisasi literasi, dan pelatihan pengelolaan limbah.",
    url: "https://himatambangubb.blogspot.com/2026/02/membangun-desa-lewat-kata-inisiatif.html",
    isi: [
      "HIMATA UBB melaksanakan program Bina Desa berupa pembangunan Pojok Baca Kreatif di Desa Pagarawan, Kecamatan Merawang, Kabupaten Bangka.",
      "Selain menghadirkan ruang baca ramah anak, kegiatan ini mencakup sosialisasi literasi, pendampingan membaca, mentoring kreativitas, serta pelatihan pengelolaan limbah rumah tangga.",
    ],
  },
  {
    kategori: "Prestasi",
    tanggal: "28 Mei 2023",
    judul: "SATAM ID Raih Juara Umum III pada Singinjai Mining Competition I (SMC I) 2023",
    ringkasan:
      "Tim delegasi SATAM ID sukses memboyong 1 emas, 3 perak, dan 1 perunggu di ajang SMC I 2023 Universitas Jambi.",
    url: "https://himatambangubb.blogspot.com/2023/05/satam-id-meraih-juara-umum-iii-pada.html",
    isi: [
      "Pada 22–27 Mei 2023, tim SATAM ID (Rikardo Manalu, Ade Fitra Ramadhan, Asa Ronald Nababan, Ditha Dernauli Simanjuntak, Madhito Cahary, dan Willyson Saputra) berkompetisi di Singinjai Mining Competition I (SMC I) HMTP Universitas Jambi.",
      "Delegasi HIMATA UBB meraih Juara Umum III dengan torehan 1 emas (Hand Mucking), 3 perak (Mine Plan, Written Test, Bench Blasting), dan 1 perunggu (Tie In).",
    ],
  },
  {
    kategori: "Akademik",
    tanggal: "28 Mei 2023",
    judul: "Field Trip HIMATA SC – PERHAPI ke Unit Penambangan Laut Bangka PT TIMAH Tbk",
    ringkasan:
      "Program 'Goes to Mining Industry' mengajak mahasiswa meninjau langsung operasional Kapal Keruk 21 Singkep 1 di Dermaga Teluk Uber.",
    url: "https://himatambangubb.blogspot.com/2023/05/field-trip-himata-sc-perhapi.html",
    isi: [
      "Pada 17 Mei 2023, Departemen PSDM bersama HIMATA SC PERHAPI UBB menyelenggarakan field trip bertema 'Goes to Mining Industry'.",
      "Peserta berkunjung ke Unit Penambangan Laut Bangka (UPLB) Dermaga Teluk Uber PT TIMAH Tbk untuk mempelajari operasional Kapal Keruk 21 Singkep 1 secara langsung.",
    ],
  },
  {
    kategori: "Event",
    tanggal: "5 Nov 2020",
    judul: "Meski Pandemi, HIMATA UBB Sukses Gelar DAMC II Secara Online",
    ringkasan:
      "Kompetisi dwi tahunan Depati Amir Mining Competition II diikuti 5 perguruan tinggi dengan 7 cabang lomba; SATAM ID meraih Juara Umum II.",
    url: "https://himatambangubb.blogspot.com/2020/11/meski-pandemi-himata-ubb-sukes-gelar.html",
    isi: [
      "Pada 2–5 November 2020, HIMATA UBB sukses menggelar Depati Amir Mining Competition (DAMC) II secara daring bersama 5 perguruan tinggi (UBB, ITB, Unja, ITNY, dan USN Kolaka).",
      "Tujuh cabang lomba yang dipertandingkan mencakup Written Test, Rock Identification, Bench Blasting, Joint Measuring, Risk Management, Topography Mapping, dan Mine Plan Design. Tim Satam ID (UBB) berhasil meraih Juara Umum 2.",
    ],
  },
];

/* --- 6. GALERI KETUA HIMPUNAN (2007 – SEKARANG) ---
   Tinggal isi nama, angkatan, dan foto tiap periode kepengurusan!
   - Simpan foto di folder `assets/`, contoh: `assets/kahim-2007.jpg`
   - Tambahkan `aktif: true` hanya pada ketua periode yang sedang menjabat.
   - Kalau ada tahun yang berbeda/digabung, tinggal hapus atau copy satu blok { ... }. */
const DATA_KETUA_SEJARAH = [
  {
    periode: "2007/2008",
    nama: "Eko Yulianto",
    angkatan: "Angkatan 200X",
    inisial: "07",
    foto: "",
    catatan: "Tercantum pula dalam arsip blog sebagai Ketua IKA Teknik Pertambangan UBB (2018) dan pembicara HIMATA Webinar Series (2022).",
  },
  {
    periode: "2008/2009",
    nama: "[Nama Ketua 2008/2009]",
    angkatan: "Angkatan 200X",
    inisial: "08",
    foto: "",
    catatan: "",
  },
  {
    periode: "2009/2010",
    nama: "[Nama Ketua 2009/2010]",
    angkatan: "Angkatan 200X",
    inisial: "09",
    foto: "",
    catatan: "",
  },
  {
    periode: "2010/2011",
    nama: "[Nama Ketua 2010/2011]",
    angkatan: "Angkatan 200X",
    inisial: "10",
    foto: "",
    catatan: "",
  },
  {
    periode: "2011/2012",
    nama: "[Nama Ketua 2011/2012]",
    angkatan: "Angkatan 20XX",
    inisial: "11",
    foto: "",
    catatan: "",
  },
  {
    periode: "2012/2013",
    nama: "[Nama Ketua 2012/2013]",
    angkatan: "Angkatan 20XX",
    inisial: "12",
    foto: "",
    catatan: "",
  },
  {
    periode: "2013/2014",
    nama: "[Nama Ketua 2013/2014]",
    angkatan: "Angkatan 20XX",
    inisial: "13",
    foto: "",
    catatan: "",
  },
  {
    periode: "2014/2015",
    nama: "[Nama Ketua 2014/2015]",
    angkatan: "Angkatan 20XX",
    inisial: "14",
    foto: "",
    catatan: "",
  },
  {
    periode: "2015/2016",
    nama: "[Nama Ketua 2015/2016]",
    angkatan: "Angkatan 20XX",
    inisial: "15",
    foto: "",
    catatan: "",
  },
  {
    periode: "2016/2017",
    nama: "[Nama Ketua 2016/2017]",
    angkatan: "Angkatan 20XX",
    inisial: "16",
    foto: "",
    catatan: "",
  },
  {
    periode: "2017/2018",
    nama: "[Nama Ketua 2017/2018]",
    angkatan: "Angkatan 20XX",
    inisial: "17",
    foto: "",
    catatan: "",
  },
  {
    periode: "2018/2019",
    nama: "[Nama Ketua 2018/2019]",
    angkatan: "Angkatan 20XX",
    inisial: "18",
    foto: "",
    catatan: "",
  },
  {
    periode: "2019/2020",
    nama: "[Nama Ketua 2019/2020]",
    angkatan: "Angkatan 20XX",
    inisial: "19",
    foto: "",
    catatan: "",
  },
  {
    periode: "2020/2021",
    nama: "Dayu Kamdani",
    angkatan: "Tercatat di Arsip 2020",
    inisial: "20",
    foto: "",
    catatan: "Tercatat sebagai Ketua Himpunan pada artikel Seminar Omnibus Law bersama ESDM & PERHAPI (Mei 2020) dan DAMC II Online (November 2020).",
  },
  {
    periode: "2021/2022",
    nama: "[Nama Ketua 2021/2022]",
    angkatan: "Angkatan 20XX",
    inisial: "21",
    foto: "",
    catatan: "",
  },
  {
    periode: "2022/2023",
    nama: "Johanes Pauji Sihombing",
    angkatan: "Tercatat di Arsip 2023",
    inisial: "22",
    foto: "",
    catatan: "Tercatat sebagai Ketua Himpunan pada artikel prestasi SATAM ID di Singinjai Mining Competition I / SMC I (Mei 2023).",
  },
  {
    periode: "2023/2024",
    nama: "[Nama Ketua 2023/2024]",
    angkatan: "Angkatan 20XX",
    inisial: "23",
    foto: "",
    catatan: "",
  },
  {
    periode: "2024/2025",
    nama: "[Nama Ketua 2024/2025]",
    angkatan: "Angkatan 20XX",
    inisial: "24",
    foto: "",
    catatan: "",
  },
  {
    periode: "2025/2026",
    nama: "Hafizh Afifullah",
    angkatan: "Tercatat di Arsip Feb 2026",
    inisial: "25",
    foto: "",
    catatan: "Tercatat sebagai Ketua Himpunan pada artikel Pelatihan Pengoperasian Drone dan Pemetaan (16 Februari 2026).",
  },
  {
    periode: "2026/2027",
    nama: "Dihon Gabriel Sidabutar",
    angkatan: "Angkatan 2024",
    inisial: "26",
    foto: "assets/Kahim.jpg",
    aktif: true,
    catatan: "Ketua Himpunan HIMATA UBB periode aktif.",
  },
];
