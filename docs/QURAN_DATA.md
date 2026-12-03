# Data Al-Qur'an: riset sumber, lisensi, validasi, impor

Terakhir diperbarui: 3 Desember 2026. Ini bukan nasihat hukum.

Legenda bukti: **[V]** = dibaca langsung di halaman sumber · **[S]** = dari salinan sekunder (mis. repositori yang mengutip berkas lisensi) · **[A]** = asumsi / tidak diketahui.
Label status: VERIFIED · DOWNLOADED · VALIDATED · IMPORTED · MANUAL REVIEW REQUIRED · PERMISSION REQUIRED · BLOCKED.

## 0. Ringkasan status

| Item | Status |
| --- | --- |
| Teks Arab Tanzil Uthmani dan metadata lokal | **DOWNLOADED**; checksum cocok dengan manifes; format lolos validator |
| Verifikasi ulang sumber/lisensi Tanzil dari situs resmi | **BLOCKED** di lingkungan ini (DNS tidak dapat menemukan `tanzil.net`); bukti lisensi yang tersedia masih **[S]** |
| Sumber terjemahan Indonesia QuranEnc | Halaman dan API resmi terverifikasi; publikasi aplikasi komersial masih **PERMISSION REQUIRED**; belum ada berkas asli lokal |
| Terjemahan Tanzil `id.indonesian` | **PERMISSION REQUIRED** untuk penggunaan komersial |
| Berkas Arab + metadata | **DOWNLOADED** di worktree: `quran-uthmani.txt`, `quran-uthmani-pure.txt`, `quran-data.xml` |
| Berkas terjemahan QuranEnc | **BLOCKED**: 114 berkas JSON belum ada; jangan unduh/impor sebelum izin penggunaan yang sesuai dikonfirmasi tertulis |
| Validasi data sebenarnya | **VALIDATED**: 114 surah, 6.236 ayat, 30 juz, 604 halaman; 0 error; 1 peringatan basmalah untuk 95:1 dan 97:1 |
| Impor ke database | **PARTIAL / BLOCKED**: 114 surah, 6.236 ayat, 30 juz sudah terunggah dan jumlahnya diverifikasi; `quran_dataset_info.validated=false` karena migration 03B belum diterapkan |
| Terjemahan di database | **NOT IMPORTED** (0 baris); UI menampilkan status "terjemahan belum tersedia" |
| Verifikasi manual terhadap Mushaf cetak | **MANUAL REVIEW REQUIRED** |
| Uji pembaca dan navigasi setelah impor | **NOT RUN**; reader tetap menampilkan empty state karena dataset belum ditandai valid |

Tabel acuan jumlah ayat per surah (`scripts/quran/expected-counts.json`) **dicocokkan 114/114 dan total 6.236** dengan indeks surah QuranEnc **[V]**.

## 1. Perbandingan sumber teks Arab

| Kriteria | A. Tanzil (rekomendasi) | B. AlQuran.Cloud (Islamic Network) | C. Quran Foundation API (quran.com) |
| --- | --- | --- | --- |
| Penyedia | Tanzil Project, sejak 2007 **[V]** | Islamic Network **[V]** | Quran Foundation **[V]** |
| Qur'an lengkap | Ya (114 surah) **[V]** | Ya **[V]**, daftar sumber di halaman Credits (tidak dibaca) | Ya **[A]**, lewat API |
| Aksara | Uthmani (menurut Mushaf Madinah), Imlaei/simple, dll. **[V]** | Beragam **[A]** | Beragam **[A]** |
| Riwayat | Mengacu pada Mushaf Madinah (Hafs) **[V]**, dinyatakan "diperiksa manual terhadap Mushaf Madinah" **[V]** | **[A]** | **[A]** |
| Metadata | Surah, juz, hizb, manzil, ruku, halaman Madinah, sajda (`quran-data.xml`, ver 1.0) **[V]** | Ada (juz/halaman) **[A]** | Ada **[A]** |
| Lisensi | CC BY 3.0; salinan verbatim, **mengubah dilarang** **[S]** | Teks boleh dipakai/disimpan/ditampilkan; **harus persis**; sebut sumber **[V]** | Terms of Service developer; **bukan** dataset yang boleh disalin **[V]** |
| Penggunaan komersial | Tidak ada klausul non-komersial pada teks lisensi yang dikutip; "dapat dipakai di situs/aplikasi apa pun" dengan atribusi **[S]**. Simpulan sementara: diizinkan; tetap konfirmasi di halaman resmi dan syarat unduhan | Tidak ada pembatasan pada teks Qur'an **[V]** (terjemahan/qari beda) | Boleh berbayar/langganan/iklan tanpa lisensi komersial terpisah, dengan syarat; **redistribusi data butuh lisensi komersial tertulis** **[V]** |
| Atribusi | Sebut Tanzil.net + tautan ke http://tanzil.net + pemberitahuan hak cipta **[S]** | Cantumkan sumber **[V]** | Sesuai ToS **[V]** |
| Format unduhan | txt, txt-2 (dengan nomor ayat), xml, sql **[S]** | REST API tanpa kunci **[V]** | API + kredensial dari Developer Console **[V]** |
| Cocok dengan pipeline impor ke DB sendiri | **Ya** | Bergantung sumber asli (tidak dibaca) | **Tidak disarankan**: aturan penyimpanan/redistribusi belum dibaca penuh, butuh kredensial, larangan scraping **[V]** |
| Rekomendasi | **Dipakai** | Cadangan/pembanding (setelah baca halaman Credits) | Tidak dipakai untuk impor |

Tautan: https://tanzil.net/docs/tanzil_project · http://tanzil.net/download/ · https://tanzil.net/docs/Quran_Metadata · https://alquran.cloud/terms-and-conditions · https://api-docs.quran.foundation/legal/developer-terms/

Catatan penting Tanzil: teks hanya boleh disalin **apa adanya**. Pipeline ini tidak pernah menormalisasi, memperbaiki, atau mengubah teks; hanya `\r` akhir baris dan BOM berkas yang dibuang (artefak berkas, bukan isi).

## 2. Perbandingan terjemahan Indonesia

| Kriteria | A. Kemenag via QuranEnc (rekomendasi, bersyarat) | B. Tanzil `id.indonesian` | C. Kemenag langsung (quran.kemenag.go.id) |
| --- | --- | --- | --- |
| Pemegang hak/penerjemah | Kementerian Agama RI (LPMQ) **[V]** | Kementerian Agama RI **[V]** | Kementerian Agama RI, LPMQ (Al-Qur'an dan Terjemahnya, edisi penyempurnaan 2019) **[V]** |
| Penerbit/distributor | QuranEnc.com (Encyclopedia of the Noble Quran) **[V]** | Tanzil.net **[V]** | LPMQ **[V]** |
| Lengkap 114 surah | Ya; indeks 114 surah, 6.236 ayat **[V]** | Ya **[A]** | Ya **[A]** |
| Format | JSON per surah via API resmi; CSV/XLS/XML **[V]** (struktur CSV/XML belum dilihat) | txt `sura\|aya\|teks` **[A]** | Tidak ada unduhan data terdokumentasi yang ditemukan |
| Identifier | `sura`, `aya` (+ `translation`, `footnotes`) **[V]** | sura/aya **[A]** | - |
| Syarat penggunaan | 7 syarat re-publish (di bawah) **[V]** | **Hanya non-komersial**; selain itu perlu izin penerjemah/penerbit; tanpa jaminan akurasi **[V]** | Tidak ditemukan syarat tertulis untuk penggunaan data; **[A]** |
| Penggunaan komersial | Tidak dinyatakan eksplisit; tidak ada klausul "non-komersial" pada syarat yang dibaca → **MANUAL REVIEW REQUIRED** | **PERMISSION REQUIRED** | **PERMISSION REQUIRED** (tidak ada prosedur resmi yang ditemukan; kontak LPMQ di bawah) |
| Atribusi | Sebut penerbit dan sumber (QuranEnc.com); sebut versi; pertahankan informasi transkrip **[V]** | Sebut penerjemah/sumber **[A]** | - |

**Syarat QuranEnc [V]** (https://quranenc.com/en/browse/indonesian_affairs): (1) tidak mengubah/menambah/menghapus isi; (2) menyebut penerbit dan sumber (QuranEnc.com); (3) menyebut nomor versi saat re-publish; (4) mempertahankan informasi transkrip; (5) memberi tahu sumber bila ada catatan; (6) memperbarui sesuai versi terbaru; (7) tanpa iklan yang tidak pantas di dekat terjemahan.

Implikasi untuk proyek ini:
- **Catatan kaki**: syarat (1) berarti catatan kaki tidak boleh dibuang. Pipeline menyimpannya (`quran_translations.footnotes`), tetapi **UI belum menampilkannya**. Putuskan: tampilkan, atau minta konfirmasi bahwa menyembunyikan di UI tidak melanggar.
- **Versi**: isi `--translation-version` saat impor (ambil dari halaman sumber); atribusi di UI menampilkannya.
- **Iklan**: bila nanti ada iklan, jangan tempatkan di dekat terjemahan.
- **Pembaruan**: jadwalkan pengecekan versi terbaru berkala.

Keputusan lisensi (rekomendasi, bukan nasihat hukum):
1. Rilis dengan **teks Arab saja** bila konfirmasi belum ada. Pipeline mendukungnya.
2. Kirim permintaan konfirmasi tertulis (templat: `docs/PERMISSION_REQUEST_TEMPLATE.md`) ke QuranEnc (formulir "Contact Us" di situsnya) dan LPMQ Kemenag (alamat resmi di jurnal Suhuf LPMQ: lajnah@kemenag.go.id; situs lajnah.kemenag.go.id). Tanyakan juga apakah aplikasi Qur'an digital memerlukan proses pentashihan (tashih.kemenag.go.id); saya tidak menemukan aturan itu secara pasti, jadi jangan dianggap ada atau tidak ada.
3. Jangan pakai terjemahan Tanzil `id.indonesian` untuk produk komersial tanpa izin.

## 3. Konvensi penomoran

Hafs/Kufi: 114 surah, 6.236 ayat; basmalah di awal surah (selain Al-Fatihah dan At-Taubah) tampil terpisah dan diambil dari data ayat 1:1, bukan ayat bernomor. Validator memberi error bila ayat 1 surah lain diawali basmalah (agar tidak tampil ganda).

## 4. Struktur berkas

```
data/quran-source/
  original/      berkas asli hasil unduhan (JANGAN diedit/ditimpa; tidak di-commit; MANIFEST.json berisi SHA-256)
  processed/     keluaran transformasi bila diperlukan (saat ini tidak ada transformasi)
  SOURCES.json   catatan sumber, versi, tanggal, lisensi, status
  README.md
data/quran-build/   laporan validasi (validation-report.json, cross-dataset-report.json)
```

## 5. Unduh manual, validasi, dan impor

Simpan semua berkas asli di `data/quran-source/original/`. Jangan mengedit atau mengonversi teks setelah unduh. Bila situs Tanzil tidak dapat diakses dari mesin pengembang, buka URL berikut di browser pada komputer lokal, lalu salin/unduh berkas ke nama dan lokasi persis yang dicantumkan.

| Dataset/berkas yang diperlukan | URL resmi dan pilihan | Nama + lokasi persis | Format dan verifikasi |
| --- | --- | --- | --- |
| Teks Arab Uthmani | [Tanzil download](http://tanzil.net/download/): Quran type **Uthmani**, output **Text (with aya numbers)** / `txt-2` | `data/quran-source/original/quran-uthmani.txt` | UTF-8, satu baris `surah|ayah|teks` per ayat. Jangan pilih `quran-uthmani-pure.txt` untuk importer ini: varian itu tidak memuat nomor ayat. Catat pilihan pause marks, sajdah, dan rub-el-hizb aktual di `SOURCES.json`. Cocokkan SHA-256 setelah unduh dengan manifes yang dicatat; validator memeriksa nomor, urutan, teks Arab, dan jumlah. |
| Metadata surah/juz/halaman | [Tanzil Quran Metadata XML](http://tanzil.net/res/text/metadata/quran-data.xml) | `data/quran-source/original/quran-data.xml` | XML UTF-8 Tanzil dengan elemen `<sura>`, `<juz>`, dan `<page>`. Cocokkan SHA-256 dan jalankan validator; validator menolak elemen/atribut yang tidak cocok. |
| Terjemahan Indonesia Kemenag, hanya setelah izin sesuai produk dikonfirmasi | [Halaman terjemahan QuranEnc](https://quranenc.com/en/browse/indonesian_affairs). Endpoint API resmi yang dipakai fetcher: `https://quranenc.com/api/v1/translation/sura/indonesian_affairs/{nomor-surah}` | Simpan setiap respons JSON sebagai `data/quran-source/original/quranenc-indonesian_affairs/{nomor-surah}.json` (1.json hingga 114.json). | JSON per surah; entri memiliki `sura`, `aya`, `translation`, dan dapat memuat `footnotes`. Di browser, buka endpoint setiap surah dan simpan respons mentah sebagai nama numeriknya. Pastikan isinya JSON, bukan halaman HTML. `npm run quran:record`, lalu validator memeriksa 114 surah, kelengkapan, duplikat, ayat kosong, serta kecocokan setiap pasangan `surah:ayah`. Simpan catatan kaki apa adanya. |

Lisensi/keputusan terjemahan:
- QuranEnc mensyaratkan teks tidak diubah, atribusi penerbit/sumber dan versi, pemeliharaan informasi transkrip, pelaporan catatan, pembaruan versi, dan tidak menaruh iklan tidak pantas di dekatnya. Izin penggunaan komersial tidak dinyatakan eksplisit pada bukti yang tersedia. **Jangan unduh atau impor terjemahan sebelum konfirmasi tertulis mencakup model penggunaan produk.** Gunakan [templat permintaan izin](./PERMISSION_REQUEST_TEMPLATE.md).
- Jangan gunakan `id.indonesian.txt` dari Tanzil untuk produk komersial tanpa izin tertulis; lisensinya non-komersial.
- Importer menyimpan atribusi penerjemah/sumber dan catatan kaki, tetapi UI saat ini belum menampilkan catatan kaki. Selesaikan persyaratan tampilan catatan kaki sebelum mengimpor terjemahan.

Setelah file asli siap:

```powershell
npm run quran:record
npm run quran:validate
# Hanya setelah izin terjemahan dikonfirmasi:
npm run quran:validate -- --accept-translation-terms --translation-format quranenc --translation-version <versi-resmi>
```

Jangan isi versi/tanggal yang tidak diketahui. Versi teks Arab saat ini tidak tercatat; `downloaded_at` tetap kosong sampai tanggal unduh sumber dapat dibuktikan. Laporan validator berada di `data/quran-build/validation-report.json`; pencocokan terjemahan (bila diizinkan) di `data/quran-build/cross-dataset-report.json`.

### Database dan impor

1. Pastikan migrasi dasar `supabase/migrations/20260101000000_init_profiles_preferences.sql` dan `20260102000000_quran_reader.sql` sudah diterapkan. Jalankan juga **`20260103000000_translation_provenance.sql` sebelum import**; Part 03B menulis kolom `text_downloaded_at` dan `translation_*` dari migrasi ini.
2. Buat `.env` di root (diabaikan Git) dengan `SUPABASE_URL` (atau `VITE_SUPABASE_URL`) dan `SUPABASE_SERVICE_ROLE_KEY`. Pakai hanya service-role/secret key dari Project Settings → API Keys; jangan gunakan prefix `VITE_` untuk key rahasia, jangan commit, dan jangan salin ke Vercel. Script package memuat `.env` (bukan `.env.local`).
3. Pada Node 20 yang belum menyediakan WebSocket global secara default, jalankan importer dengan flag:

```powershell
node --experimental-websocket --env-file=.env scripts/quran/import-quran.mjs --upload
```

   Pada runtime Node dengan WebSocket global yang didukung, `npm run quran:import` menjalankan pipeline yang sama. Tambahkan `--text-version` dan `--text-date` hanya jika metadata versi/tanggal benar-benar diketahui. Untuk impor Arab saja, jangan sertakan opsi terjemahan.
4. Importer memeriksa jumlah tabel setelah upsert dan hanya menandai `quran_dataset_info.validated=true` setelah semua pemeriksaan sukses. Setelah itu verifikasi 114/6.236/30, buka `/quran`, uji pembukaan surah dan tautan Juz, serta lakukan pemeriksaan manual mushaf di bagian 7. Jangan menganggap baris yang sudah terunggah berarti reader siap bila status dataset masih false.

**Status run 2 Desember 2026:** import Arab mengunggah baris dan hitungan database lolos, tetapi langkah akhir gagal karena kolom `text_downloaded_at` belum ada. Terapkan migrasi 03B lalu jalankan ulang importer. Status database sengaja tetap `validated=false`; pembaca tidak akan menampilkan ayat hingga itu berhasil.

## 6. Yang diperiksa validator

114 surah dan urutannya; 6.236 ayat; jumlah ayat per surah **tiga arah** (teks, metadata Tanzil, tabel acuan); penomoran berurutan tanpa celah; duplikat; teks kosong; huruf Latin pada teks Arab; pola basmalah pada ayat 1 (dicatat, bukan error); 30 juz dan 604 halaman (referensi ada, urutan naik, mulai 1:1); kelengkapan dan kecocokan terjemahan per `surah:ayat` (bukan kemiripan teks atau posisi). `cross-dataset-report.json` mendaftar setiap ayat yang hilang/berlebih/duplikat/kosong.

`node scripts/quran/selftest.mjs` menguji validator dengan data sintetis (bukan Al-Qur'an): 27 pengujian.

## 7. Verifikasi manual (wajib, belum dilakukan)

Lulus validasi otomatis bukan bukti teks benar. Setelah impor, bandingkan dengan Mushaf cetak (Madinah/Standar Indonesia): 1:1–7; 2:255; 36:1; 55:1; 112–114; ayat pertama dan terakhir tiap juz; ayat sajdah. Catat tanggal, pemeriksa, dan hasilnya di bawah ini.

| Tanggal | Pemeriksa | Sampel | Hasil |
| --- | --- | --- | --- |
| | | | |

## 8. Keterbatasan

- Teks Arab dan XML lokal lolos parser/validator, tetapi akses DNS dari lingkungan ini tidak dapat membuka Tanzil untuk verifikasi ulang sumber/lisensi secara langsung. Bukti lisensi Tanzil di dokumen ini masih berasal dari sumber sekunder.
- Berkas teks `txt-2` lokal tidak memuat header lisensi; verifikasi lisensi harus dilakukan pada situs/ketentuan resmi, bukan dengan mengandalkan header berkas tersebut.
- Struktur API QuranEnc diimplementasikan untuk beberapa pembungkus respons; dataset terjemahan belum diunduh/diuji karena izin belum jelas.
- Arti surah bahasa Indonesia (`meaning_indonesian`) kosong; metadata Tanzil hanya punya arti Inggris.
- Catatan kaki terjemahan disimpan tetapi belum ditampilkan oleh build lama.

## 9. Status Part 03C (3 Desember 2026)

Kandidat terjemahan utama yang diaudit adalah **QuranEnc Indonesian Affairs**, yaitu terjemahan Kementerian Agama RI yang dipublikasikan melalui QuranEnc.com.

- Halaman sumber resmi: https://quranenc.com/en/browse/indonesian_affairs
- Endpoint API yang terdokumentasi: https://quranenc.com/api/v1/translation/sura/indonesian_affairs/{surah}
- API surah 1 berhasil diperiksa dan mengembalikan 7 entri dengan pasangan `sura` dan `aya`.
- QuranEnc menyediakan syarat re-publish yang mewajibkan teks tidak diubah, atribusi penerbit/sumber dan versi, pemeliharaan informasi transkrip, pembaruan versi, dan larangan iklan tidak pantas di dekat terjemahan.
- Bukti yang tersedia tidak menyatakan izin eksplisit untuk redistribusi komersial dalam aplikasi berbayar atau beriklan.

**Status: PERMISSION REQUIRED / BLOCKED untuk impor komersial.** Berkas `quranenc-indonesian_affairs/1.json` hingga `114.json` tidak diunduh atau disimpan sebagai data produksi, dan tidak ada baris terjemahan buatan atau palsu yang ditambahkan.

UI kini:

- Melanjutkan menampilkan teks Arab bila terjemahan belum tersedia.
- Menampilkan satu indikator global bahwa terjemahan Indonesia belum tersedia.
- Menampilkan indikator per ayat jika dataset aktif tetapi satu ayat tidak memiliki terjemahan.
- Menyediakan kontrol tampil/sembunyi dan ukuran terjemahan pada pengaturan pembaca.
- Menyiapkan tampilan catatan kaki dan tautan sumber atribusi untuk impor berikutnya.
