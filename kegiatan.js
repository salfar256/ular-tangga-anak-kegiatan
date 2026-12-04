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
