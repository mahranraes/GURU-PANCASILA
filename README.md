# MHRN PENDIDIKAN PANCASILA

Aplikasi offline perangkat pembelajaran Pendidikan Pancasila SMP/MTs Fase D kelas VII–IX. Identitas pengembang: **MHRN_KI**.

## Isi versi Tahap 2
- 26 TP/ATP dari master (kelas VII: 9, VIII: 9, IX: 8).
- Konten modul inti untuk seluruh 26 unit: tujuan, konsep esensial, strategi, diferensiasi, remedial/pengayaan, refleksi, dan catatan guru sesuai dokumen sumber.
- 52 tabel skenario pembelajaran sumber (dua pertemuan untuk masing-masing modul).
- Tampilan detail materi per TP, tabel modul, dan skenario pertemuan.
- Generator modul ajar yang menggabungkan rancangan editabel dengan konten sumber.
- Bank soal terintegrasi untuk 26 TP (260 butir draf): 5 pilihan ganda, 3 uraian, dan 2 studi kasus per TP; dilengkapi kunci/pedoman jawaban, alasan untuk pilihan ganda, tingkat kognitif, dan skor maksimal.
- Bank soal dapat difilter per kelas, TP, dan jenis soal; kunci dapat ditampilkan/disembunyikan; hasil dapat disimpan sebagai draf dan dicetak.
- Generator kisi-kisi dan rubrik asesmen kini menyertakan bank soal TP yang dipilih.
- Referensi kisi-kisi dan instrumen asesmen dari master dimasukkan ke keluaran asesmen.
- Prota/Promes rancangan, LKPD, proyek kewarganegaraan, simpan draf lokal, cetak/PDF, backup/restore JSON.
- PWA cache offline dan konfigurasi Capacitor Android + GitHub Actions.

## Tahap 3 — Bank Soal
Bank soal dibangkitkan dari 26 TP pada `master-pancasila.js` oleh `bank-soal.js`, sehingga perubahan master TP tetap menjadi sumber pilihan kelas dan tujuan pembelajaran. Butir merupakan draf awal generik-kontekstual; guru perlu menelaah substansi, bukti, konteks lokal, dan tingkat kesulitan sebelum digunakan sebagai asesmen resmi.

## Menjalankan lokal
Buka `www/index.html` melalui server statis lokal atau hosting HTTPS. Untuk Android: `npm install`, `npx cap add android`, `npx cap sync android`.

## Membuat APK melalui GitHub Actions
Push seluruh isi repositori ke GitHub, buka tab **Actions**, jalankan workflow **Build Android APK**. APK debug tersedia sebagai artifact setelah workflow selesai.

## Catatan akademik
Konten inti dan skenario ditranskripsikan dari `referensi/MASTER_PENDIDIKAN_PANCASILA_SMP_FASE_D_VII_IX_LENGKAP.docx`. Alokasi semester/JP tetap contoh operasional; guru perlu menyesuaikan KOSP, kalender pendidikan, kebutuhan murid, serta memeriksa sumber hukum dan regulasi resmi terbaru. Dokumen belum otomatis menjadi perangkat final yang disahkan sekolah.


## Tahap 4 — Administrasi Guru & Dokumen (fondasi)

Fitur yang ditambahkan pada versi 1.1.0:
- Identitas pengguna: foto profil, nama satuan pendidikan, alamat, kontak, kabupaten/kota, kepala sekolah, dan NIP.
- Unggah logo sekolah dan logo kabupaten/kota untuk kop dokumen; gambar diperkecil otomatis dan disimpan di perangkat.
- Beranda menampilkan sapaan personal dan foto profil jika telah diisi.
- Manajemen rombongan belajar kelas VII–IX, tambah siswa satu per satu, dan impor daftar siswa berbasis baris `Nama,NIS/NISN`.
- Presensi harian dengan status hadir, izin, sakit, dan alpa serta keluaran cetak.
- Daftar nilai per komponen asesmen dengan penyimpanan skor dan rekap cetak.
- Catatan wali kelas dan administrasi pembina/pelatih ekstrakurikuler beserta daftar anggota.
- Pusat dokumen umum: jurnal mengajar, tindak lanjut, undangan, berita acara, notula, surat tugas, program wali kelas, program ekstrakurikuler, dan dokumen kosong.
- Draf pada Pusat Dokumen dapat dibuka, diperbaiki, dipratinjau, diperbesar/diperkecil, dan dicetak pada ukuran A4. Draf lama dari generator utama juga memiliki aksi **Perbaiki / Edit**.
- Kop yang telah disimpan diterapkan ke pratinjau dokumen yang dibuat oleh generator utama ketika halaman memuat dokumen.
- Cadangan JSON aplikasi kini menyertakan data administrasi tambahan. Data tetap lokal pada browser/perangkat; tidak ada sinkronisasi cloud atau akun multi-perangkat.

## Batasan dan status pengujian
- Tahap 4 ini merupakan fondasi administrasi yang dapat digunakan untuk uji coba, bukan sistem informasi sekolah lengkap. Belum ada multi-user, sinkronisasi server, impor Excel/CSV terstruktur, rekap presensi bulanan otomatis, rapor resmi, tanda tangan digital, atau ekspor Word/Excel.
- Bank soal tetap berupa draf awal yang harus ditelaah guru; jumlah butir otomatis tidak berarti seluruh butir telah divalidasi.
- Pengujian sintaks JavaScript dan struktur paket dilakukan. Pengujian interaksi browser otomatis pada lingkungan pembuat terhalang kebijakan lingkungan yang memblokir akses halaman lokal; karena itu alur browser belum dinyatakan lulus QA. APK Android belum dibangun atau diuji pada perangkat.
- Untuk Android, unggah proyek ke GitHub dan jalankan workflow **Build Android APK** pada tab Actions. Periksa hasil build dan uji APK pada perangkat sebelum digunakan secara luas.
