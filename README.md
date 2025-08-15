
# KnQ Electronics n Tools — Static Site

Website modern untuk toko elektronik serba ada milik **Firyal**. Termasuk:
- Slider foto dengan auto-play & kontrol
- Grid produk + pencarian
- Keranjang belanja (drawer)
- Checkout (form) dan ringkasan pesanan
- Backsound ringan, bebas hak cipta (dibuat khusus, file WAV)

## Struktur
```
/assets/
  /audio/background.wav
  /img/slide1.svg, slide2.svg, slide3.svg
index.html
styles.css
app.js
```

## Cara Pakai (GitHub Pages)
1. Ekstrak ZIP ini.
2. Buat repo baru di GitHub, lalu unggah semua file ke root repo.
3. Buka **Settings → Pages** → **Build and deployment**: pilih **Deploy from a branch** dan **Branch: main / (root)**.
4. Setelah aktif, situsmu akan online di URL GitHub Pages repo tersebut.

## Catatan Audio
- File WAV dibuat secara programatis di sini (royalty‑free, tidak meniru karya orang lain).
- Browser modern melarang autoplay audio tanpa interaksi. Gunakan tombol **"Putar Backsound"** di navigasi.

## Kustomisasi Cepat
- Ubah daftar produk di `app.js` (array `state.products`).
- Ganti gambar slider di `/assets/img/` dengan milikmu.
- Ubah warna tema di `styles.css` pada variabel `:root`.

Selamat berjualan! ✨
