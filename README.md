# Ular Tangga Keluarga

Game ular tangga 50 petak untuk dimainkan bersama keluarga. Setiap petak punya kegiatan yang harus dilakukan pemain yang mendarat di sana: gerak, doa, berhitung, sampai pelukan.

## Cara main
1. Isi nama pemain (2–4 orang) dan pilih warna bidak.
2. Tekan **Kocok Dadu**. Bidak berjalan sendiri.
3. Kartu kegiatan muncul. Lakukan kegiatannya, lalu tekan **Sudah!**
4. Kaki tangga (perbuatan baik) membuat bidak naik. Kepala ular (kebiasaan buruk) membuat bidak turun.
5. Dapat angka 6 = main sekali lagi.
6. Siapa pun yang mencapai petak 50 lebih dulu menang. Angka dadu yang lebih dari cukup tetap berhenti di 50.

Permainan tersimpan otomatis di browser, jadi aman kalau halaman tertutup.
Tombol 🔔 menyalakan/mematikan efek suara (dadu, langkah bidak, kartu, naik tangga, turun ular), dan tombol 🔊 untuk musik latar.

## Tangga dan ular
| Tangga | | Ular | |
|---|---|---|---|
| 4 → 15 | Rapikan sandal | 24 → 11 | Buang sampah sembarangan |
| 9 → 22 | Salim ke orang tua | 36 → 20 | Malas sikat gigi |
| 19 → 33 | Berbagi camilan | 44 → 30 | Rebutan mainan |
| 28 → 41 | Siram tanaman / bantu Ibu | 49 → 35 | Lupa berdoa |

## Mengganti gambar petak
Taruh gambar di `assets/petak/` dengan nama `01.png`, `02.png`, … `50.png` (persegi, disarankan 512×512).
Gambar diberi latar transparan agar menyatu dengan warna petak. Jika ada gambar yang belum tersedia, petak memakai ikon sementara.

## Mengubah kegiatan
Semua kegiatan, posisi tangga, dan posisi ular ada di `kegiatan.js`.

## Menjalankan
- **Online**: aktifkan GitHub Pages (Settings → Pages → Branch `main`, folder `/root`), lalu buka `https://salfar256.github.io/ular-tangga-anak-kegiatan/`.
- **Lokal**: jalankan `python3 -m http.server` di folder ini, lalu buka `http://localhost:8000`.

## Kredit
Musik latar: "Fun is Fun" oleh Aylex (freetouse.com).
