# OSCE KFR

Aplikasi belajar OSCE KFR (PWA): bisa dipasang di HP atau komputer dan dibuka offline.

Alamat: https://irawanadis.github.io/osce-kfr/

## Cara memasang

- **Android (Chrome):** menu ⋮ → Tambahkan ke layar utama → Instal.
- **iPhone/iPad (Safari):** Bagikan → Tambahkan ke Layar Utama.
- **Komputer (Chrome/Edge):** ikon Instal di bilah alamat.

Buka sekali saat online sampai selesai dimuat (sekitar 10 MB) sebelum dipakai offline.

## Mengubah animasi 3D

`scene.js` dibuat dari `src/scene.src.js`:

```
npm i three@0.188.0 esbuild
npx esbuild src/scene.src.js --bundle --minify --format=iife --global-name=OSCEScene --legal-comments=eof --outfile=scene.js
```
