SELUBUNG - Penyamaran Data Pribadi
Final Project Keamanan Sistem Informasi, Kelompok 4 (Topik 7)

Fungsi
Aplikasi web satu halaman yang mendeteksi nama (berlabel), NIM/NPM, dan nomor telepon
dalam teks, lalu menyamarkannya dengan tanda * sebelum disalin atau dibagikan.
Seluruh pemrosesan berjalan di browser. Tidak ada server, database, atau pengiriman data.

Cara menjalankan
1. Ekstrak file zip.
2. Buka index.html di Chrome atau Edge versi terbaru (Safari 16.4 ke atas juga bisa).
3. Tekan "Pakai contoh", lalu "SAMARKAN".
4. Buka uji.html untuk melihat hasil seluruh kasus uji secara otomatis.

Struktur folder
index.html     halaman utama
tentang.html   alur sistem, pola regex, aturan penyamaran, keterbatasan
uji.html       halaman hasil uji otomatis (kasus ada di js/uji.js)
js/masking.js  pola regex, validasi isian, dan fungsi penyamaran
js/app.js      penghubung tampilan dan tombol
js/uji.js      kasus uji
css/style.css  tampilan
img/logo.png   logo

Keamanan
- Content Security Policy melarang halaman mengirim data ke jaringan.
- Isian berlabel yang formatnya tidak sesuai ditolak agar data asli tidak ikut tersalin.
- Angka panjang yang tidak dikenali diberi peringatan setelah penyamaran.

Catatan penggunaan
- Gunakan data buatan saja. Jangan memasukkan data pribadi yang sebenarnya.
- Penyamaran bukan enkripsi: data asli tetap ada di sumbernya.
- Keterbatasan lengkap ada di halaman "Cara kerja".

Anggota kelompok dan pembagian tugas
- Ibrahim Nabil M (24082010181): perancangan, pengembangan aplikasi, laporan, dan repositori; menjelaskan tujuan dan cara kerja sistem
- Devano Varel Mareno (24082010264): pengujian dan pencatatan hasil; menjelaskan aturan deteksi dan memandu pengujian saat demo

Penggunaan AI
- Alat: Claude (Anthropic).
- Bagian yang dibantu: Kelompok menentukan topik, memilih platform web (Selubung), menetapkan fitur dan batasan, serta menyusun latar belakang dan sumbernya sendiri. Claude digunakan sebagai asisten untuk menyusun draf kode penyamaran (`js/masking.js`), antarmuka (`index.html`, `js/app.js`, `css/style.css`),serta memberikan saran perbaikan terhadap prototipe.
- Cara memeriksa: Setiap versi prototipe dijalankan dan diuji langsung di peramban. Hasil serta kekurangannya dilaporkan kembali kepada Claude untuk diperbaiki melalui beberapa putaran revisi. Kelompok memilih versi final, menjalankan 16 kasus uji di `uji.html`, membuka sendiri sumber latar belakang (Detik, Katadata, dan UU PDP), serta mencocokkan isinya.
- Link prompt: https://claude.ai/share/39508546-24cc-4e53-8290-cc399b931222

Link GitHub: https://github.com/roborobocop/selubung-ksi-kelompok4
