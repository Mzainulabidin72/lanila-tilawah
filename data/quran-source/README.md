# Berkas sumber data Al-Qur'an

Lihat **docs/QURAN_DATA.md** (riset sumber, lisensi, langkah lengkap) dan **SOURCES.json** (catatan versi/tanggal/status).

Struktur:
- `original/`: berkas asli hasil unduhan. **Jangan diedit atau ditimpa.** Isinya tidak di-commit; hanya `MANIFEST.json` (SHA-256) yang boleh.
- `processed/`: keluaran transformasi (saat ini tidak ada transformasi).

Status berkas pada worktree 2 Desember 2026:

| Berkas | Status | Sumber/format |
| --- | --- | --- |
| `original/quran-uthmani.txt` | Ada; SHA-256 `aa0bf9278a177a12e6d9bef621ce37a1d24fa35168b5ae9c13ebcbe01e3686cf` | [Tanzil download](http://tanzil.net/download/) → Uthmani, Text (with aya numbers), UTF-8 `surah|ayah|text` |
| `original/quran-data.xml` | Ada; SHA-256 `8867c1d88191472adec9db694b3cd9f135b1a2ef580574d32cf888dcb22c5c7a` | [Tanzil Quran Metadata](http://tanzil.net/res/text/metadata/quran-data.xml), XML |
| `original/quran-uthmani-pure.txt` | Ada; bukan input importer (tidak ada nomor ayat) | Tanzil Uthmani, teks tanpa nomor |
| `original/quranenc-indonesian_affairs/1.json` hingga `114.json` | **Belum ada; izin penggunaan produk belum dikonfirmasi** | QuranEnc JSON per surah; lihat instruksi browser dan lisensi di `docs/QURAN_DATA.md` |
| `original/id.indonesian.txt` | Tidak ada; jangan gunakan untuk produk komersial tanpa izin tertulis | Alternatif Tanzil dengan batasan non-komersial |

File Arab dan metadata yang ada lolos `npm run quran:validate`: 114 surah, 6.236 ayat, 30 juz, 604 halaman. Satu peringatan basmalah muncul untuk 95:1 dan 97:1; lihat laporan di `data/quran-build/validation-report.json`. Source files tetap lokal/di-ignore Git.

Untuk unduhan manual, lisensi, dan impor: ikuti **docs/QURAN_DATA.md**. Setelah unduh file baru, jalankan `npm run quran:record` lalu `npm run quran:validate`; isi hanya versi/tanggal yang dapat diverifikasi ke `SOURCES.json`.

Database saat ini memiliki baris Arab (114/6.236/30), tetapi `quran_dataset_info.validated` masih `false`: importer akhir memerlukan migrasi `20260103000000_translation_provenance.sql` yang belum diterapkan.
