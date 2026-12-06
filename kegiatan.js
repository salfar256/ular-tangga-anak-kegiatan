// =============================================================
//  DATA PETAK — ubah kegiatan di sini tanpa perlu menyentuh kode game.
//  k    : kegiatan yang harus dilakukan pemain
//  ikon : ikon sementara, dipakai selama gambar assets/petak/NN.png belum ada
// =============================================================
const PETAK = [
  { k: "MULAI! Ucapkan Bismillah bersama-sama", ikon: "🏁" },
  { k: "Lompat seperti kelinci 3 kali", ikon: "🐰" },
  { k: "Sebutkan 3 warna di sekitarmu", ikon: "🖍️" },
  { k: "Bantu merapikan sandal", ikon: "🩴" },
  { k: "Peluk pemain di sebelah kananmu", ikon: "🤗" },
  { k: "Tirukan suara kucing", ikon: "🐱" },
  { k: "Hitung 1 sampai 10", ikon: "🍎" },
  { k: "Baca doa sebelum makan", ikon: "🍚" },
  { k: "Salim dan cium tangan Ayah atau Ibu", ikon: "🤝" },
  { k: "Jalan seperti bebek 5 langkah", ikon: "🦆" },
  { k: "Tarik napas panjang 3 kali", ikon: "😌" },
  { k: "Sebutkan nama 3 buah", ikon: "🍌" },
  { k: "Nyanyikan lagu anak pendek", ikon: "🎵" },
  { k: "Pasang muka paling lucu", ikon: "😜" },
  { k: "Tepuk tangan untuk diri sendiri", ikon: "👏" },
  { k: "Tirukan gaya gajah", ikon: "🐘" },
  { k: "Sebutkan nama 2 nabi", ikon: "🕌" },
  { k: "Bilang \"Aku sayang Ibu\"", ikon: "❤️" },
  { k: "Berbagi camilan dengan pemain lain", ikon: "🍪" },
  { k: "Goyang badan 5 detik", ikon: "💃" },
  { k: "Tunjuk hidung, telinga, lalu mata", ikon: "👃" },
  { k: "Pose pahlawan super!", ikon: "🦸" },
  { k: "Lafalkan surat pendek (Al-Ikhlas / An-Nas)", ikon: "📖" },
  { k: "Buang sampah sembarangan! Pungut 3 benda dan taruh di tempatnya", ikon: "🗑️" },
  { k: "Berdiri satu kaki, hitung sampai 5", ikon: "🦩" },
  { k: "Tebak bunyi hewan yang ditirukan pemain lain", ikon: "👂" },
  { k: "Ucapkan terima kasih ke semua pemain", ikon: "🙏" },
  { k: "Siram tanaman atau tawarkan bantuan ke Ibu", ikon: "🪴" },
  { k: "Tirukan gaya monyet", ikon: "🐵" },
  { k: "Minum segelas air", ikon: "🥛" },
  { k: "Sebutkan 3 benda berwarna merah", ikon: "🔴" },
  { k: "Ceritakan hal paling seru hari ini", ikon: "☀️" },
  { k: "Lompat tinggi sambil teriak \"Hore!\"", ikon: "🎉" },
  { k: "Baca doa sebelum tidur", ikon: "🌙" },
  { k: "Pijat bahu pemain di sebelahmu", ikon: "💆" },
  { k: "Malas sikat gigi! Peragakan cara sikat gigi", ikon: "🪥" },
  { k: "Merangkak seperti kura-kura", ikon: "🐢" },
  { k: "Sebutkan semua anggota keluarga", ikon: "🏠" },
  { k: "Tos dengan semua pemain", ikon: "🙌" },
  { k: "Hitung mundur 10 ke 1, lalu meluncur!", ikon: "🚀" },
  { k: "Berputar 3 kali tanpa jatuh", ikon: "🌀" },
  { k: "Sebutkan makanan favoritmu", ikon: "🍳" },
  { k: "Tirukan ayam berkokok", ikon: "🐓" },
  { k: "Rebutan mainan! Minta maaf dan peluk pemain lain", ikon: "🧸" },
  { k: "Ucapkan Subhanallah 3 kali", ikon: "📿" },
  { k: "Gambar lingkaran di udara pakai jari", ikon: "☝️" },
  { k: "Sebutkan satu hal baik tentang Ayah", ikon: "⭐" },
  { k: "Tirukan pesawat terbang", ikon: "✈️" },
  { k: "Lupa berdoa! Berdoa bersama sebelum lanjut", ikon: "🤲" },
  { k: "FINIS! Ucapkan Alhamdulillah, lalu pelukan keluarga", ikon: "🏆" },
];

// Kaki tangga → puncak tangga (perbuatan baik)
const TANGGA = { 4: 15, 9: 22, 19: 33, 28: 41 };

// Kepala ular → ekor ular (kebiasaan buruk)
const ULAR = { 24: 11, 36: 20, 44: 30, 49: 35 };

// =============================================================
//  TEMA 2 — gambar di assets/petak-v2/
// =============================================================
const PETAK2 = [
  { k: "MULAI! Ucapkan Assalamu'alaikum ke semua pemain", ikon: "👋" },
  { k: "Lompat seperti katak 3 kali", ikon: "🐸" },
  { k: "Bantu membawa piring ke dapur", ikon: "🍽️" },
  { k: "Tirukan suara sapi", ikon: "🐄" },
  { k: "Sebutkan 3 hewan di kebun binatang", ikon: "🦒" },
  { k: "Sebutkan huruf hijaiyah yang kamu tahu", ikon: "📗" },
  { k: "Peragakan gerakan wudhu", ikon: "🚰" },
  { k: "Peluk Ayah erat-erat", ikon: "🤗" },
  { k: "Sebutkan 3 bentuk (bulat, segitiga, kotak)", ikon: "🔺" },
  { k: "Jalan jinjit 5 langkah", ikon: "🩰" },
  { k: "Tirukan suara kambing", ikon: "🐐" },
  { k: "Rapikan mainan ke kotaknya", ikon: "🧸" },
  { k: "Tunjuk anggota tubuh yang disebut pemain lain", ikon: "👂" },
  { k: "Cium pipi Ibu", ikon: "😘" },
  { k: "Kepakkan tangan seperti burung terbang", ikon: "🐦" },
  { k: "Ucapkan \"tolong\" dan \"maaf\"", ikon: "🙏" },
  { k: "Tebak benda yang disembunyikan di balik punggung", ikon: "🚗" },
  { k: "Lupa cuci tangan! Peragakan cara cuci tangan", ikon: "🧼" },
  { k: "Sebutkan nama 3 sayur", ikon: "🥕" },
  { k: "Jongkok-berdiri 5 kali", ikon: "🏋️" },
  { k: "Ucapkan salam saat masuk rumah", ikon: "🏠" },
  { k: "Tirukan suara mobil \"brem-brem\"", ikon: "🚗" },
  { k: "Ucapkan Allahu Akbar 3 kali", ikon: "🕌" },
  { k: "Sebutkan warna baju semua pemain", ikon: "👕" },
  { k: "Jalan menyamping seperti kepiting", ikon: "🦀" },
  { k: "Bisikkan kata rahasia ke pemain lain", ikon: "🤫" },
  { k: "Hitung semua jari tanganmu", ikon: "🖐️" },
  { k: "Tirukan ikan berenang", ikon: "🐟" },
  { k: "Teriak-teriak di rumah! Bilang pelan \"Aku anak baik\"", ikon: "🤭" },
  { k: "Ceritakan mimpi yang kamu ingat", ikon: "💭" },
  { k: "Simpan sepatu di rak", ikon: "👟" },
  { k: "Sebutkan 3 benda berbentuk bulat", ikon: "⚽" },
  { k: "Mengaum seperti singa", ikon: "🦁" },
  { k: "Baca doa bangun tidur", ikon: "🛏️" },
  { k: "Kedipkan mata 5 kali", ikon: "😉" },
  { k: "Tirukan kereta api \"tut-tut\"", ikon: "🚂" },
  { k: "Tepuk bahu sendiri dan bilang \"Aku hebat!\"", ikon: "💪" },
  { k: "Tunjukkan senyum terlebarmu", ikon: "😁" },
  { k: "Sebutkan hewan yang bisa terbang", ikon: "🦋" },
  { k: "Joget bersama pemain di sebelahmu", ikon: "💃" },
  { k: "Bershalawat bersama", ikon: "🎶" },
  { k: "Main HP terus! Taruh HP, lalu lompat 5 kali", ikon: "📱" },
  { k: "Tirukan suara burung hantu", ikon: "🦉" },
  { k: "Sebutkan cita-citamu", ikon: "🩺" },
  { k: "Jadi patung, diam 5 detik", ikon: "🗿" },
  { k: "Tepuk tangan berirama bersama", ikon: "👏" },
  { k: "Tidak sabar antre! Berbaris rapi di belakang pemain lain", ikon: "🚶" },
  { k: "Bilang \"Aku sayang kalian\" ke semua pemain", ikon: "❤️" },
  { k: "Tirukan dinosaurus besar", ikon: "🦖" },
  { k: "FINIS! Ucapkan Alhamdulillah, lalu tos keluarga", ikon: "🏆" },
];
const TANGGA2 = { 3: 16, 12: 27, 21: 38, 31: 46 };
const ULAR2 = { 18: 7, 29: 14, 42: 25, 47: 33 };

// Daftar tema yang bisa dipilih di layar awal
const TEMA = {
  1: { nama: "TEMA 1", ket: "Gerak, doa harian, kasih sayang", petak: PETAK, tangga: TANGGA, ular: ULAR, folder: "petak" },
  2: { nama: "TEMA 2", ket: "Hewan, adab di rumah, ibadah", petak: PETAK2, tangga: TANGGA2, ular: ULAR2, folder: "petak-v2" },
};
