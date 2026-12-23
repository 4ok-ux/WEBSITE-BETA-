# Folder `assets/` — Logo & Foto HIMATA UBB

Taruh semua gambar asli (logo & foto dokumentasi) di dalam folder ini.

## Daftar nama file yang disarankan

| Nama File | Dipakai Untuk | Ukuran Disarankan |
|---|---|---|
| `logo-himata.png` | Logo di navbar atas | 256×256 px (PNG transparan) |
| `hero-himata.jpg` | Foto utama di bagian Beranda | 1200×750 px (landscape 16:10) |
| `proker-damc.jpg` | Poster / foto spotlight DAMC | 1000×700 px |
| `ketua.jpg`, `wakil.jpg`, dll. | Foto profil BPH | 400×400 px (rasio 1:1) |
| `kahim-2007.jpg` s.d. `kahim-2026.jpg` | Foto Galeri Ketua Himpunan | 500×550 px (potret) |
| `galeri-damc.jpg`, dll. | Foto dokumentasi di bagian Galeri | 1200×750 px (landscape 16:10) |

## Cara mengaktifkan gambar

1. **Untuk Logo & Hero & DAMC**: buka `index.html`, cari komentar `<!-- GANTI: ... -->`, lalu hapus tanda komentar pada baris `<img ...>` dan hapus elemen placeholder di bawahnya.
2. **Untuk Foto BPH & Galeri**: buka `data.js`, lalu isi field `foto: "assets/nama-file.jpg"`.

Tips: Usahakan ukuran tiap foto di bawah **300 KB** agar website cepat dibuka di HP!
