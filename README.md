# Wedding Hills

Clone Fresco bernuansa Lembang, Bandung: ilustrasi impasto, hydrangea pink, kebun teh, pinus, dan langit biru. Struktur, font, spacing, urutan section, serta animasi scroll Fresco dipertahankan. Dress code menampilkan batik, kebaya, dan hijab.

## Jalankan

```sh
node scripts/dev.mjs
```

Buka http://127.0.0.1:5184. Bisa juga `bun run dev` atau `npm run dev`. Runtime React dan Motion sudah termasuk di source hasil clone, sehingga tidak perlu menginstal dependensi untuk preview. Gunakan server; jangan membuka index.html langsung sebagai file://.

## Build

```sh
node scripts/build.mjs
```

Hasil di dist/, siap untuk static hosting. Hosting perlu fallback rute SPA ke index.html bila rute tambahan digunakan.

## Berkas utama

- src/main.js: runtime Fresco beserta perubahan aset, konten, kalender WIB, dan bahasa.
- src/wedding-hills.js: hero Lembang dan pembukaan amplop dengan gerakan berlapis.
- src/wedding-hills.css: palet dusty pink, responsive, animasi dekoratif.
- src/locale-id.js: konten Bahasa Indonesia.
- public/assets/: aset lokal, termasuk delapan ilustrasi baru.
- docs/ASSET-PROMPTS.json: prompt lengkap dengan built-in ImageGen.
- docs/ART-DIRECTION.md: asal aset dan koreografi gerak.

Diana & Richard dan tanggal 27 Juli 2027 adalah contoh dari template. Wedding Hills adalah nama konsep; Maps mengarah ke area Lembang. Isi alamat venue, penginapan, dan rekening sebelum dipakai untuk acara nyata.

RSVP mengikuti mode demo lokal proyek sumber: jawaban disimpan di localStorage dengan key wedding_hills_rsvp_v1, bukan dikirim ke server atau dibagikan antarperangkat. Perlu backend untuk pengumpulan RSVP acara nyata. Font mengikuti Google Fonts dan Adobe Fonts pada sumber asli, sehingga membutuhkan internet.

Pembukaan amplop dan hero dibuat ulang dengan CSS/Motion agar menggunakan aset Lembang. Gerakan section, countdown, kelopak, daun, musik, hadiah, dan alur RSVP tetap memakai runtime asli. Video dan aset Fresco lama tetap disertakan sebagai referensi.
