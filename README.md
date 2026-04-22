# Portfolio Safril

Portfolio modern dengan animasi JavaScript, responsive layout, dan integrasi otomatis ke GitHub `fril08`.

## Fitur
- Hero section modern dengan animasi orb + glow cursor
- Scroll reveal animation untuk setiap section
- Navbar sticky + active section highlight
- Integrasi GitHub API (`fril08`) untuk menampilkan repo terbaru
- Statistik GitHub (total repo, stars, update terakhir)
- Ringkasan bahasa pemrograman berdasarkan repository
- Layout responsive untuk desktop dan mobile

## Struktur File
- `index.html` -> struktur halaman
- `assets/css/style.css` -> styling dan keyframe animasi
- `assets/js/main.js` -> nav, form, active section
- `assets/js/animations.js` -> reveal, cursor glow, parallax
- `assets/js/github-projects.js` -> fetch data GitHub + render projects

## Cara Menjalankan
### Opsi cepat
Buka langsung file `index.html` di browser.

### Opsi dengan local server (disarankan)
Gunakan salah satu command berikut dari root project:

```powershell
php -S localhost:5500
```

```powershell
python -m http.server 5500
```

Lalu buka: `http://localhost:5500`

## Kustomisasi Cepat
- Ganti email di `index.html` bagian kontak.
- Ganti link sosial di hero section.
- Jika mau ganti akun GitHub, ubah konstanta `USERNAME` di `assets/js/github-projects.js`.

## Catatan
- GitHub API punya rate limit untuk request tanpa token.
- Jika rate limit habis, portfolio tetap menampilkan fallback card dan link ke GitHub.

## 📞 Contact & Links

- 📧 Email: [safrilyusupmaulana27@gmail.com](mailto:safrilyusupmaulana27@gmail.com)
- 🐙 GitHub: [@fril08](https://github.com/fril08)
- 💼 LinkedIn: [Safril Yusup Maulana](https://www.linkedin.com/in/safril-yusup-maulana-456197280/)
- 📸 Instagram: [@fril08_](https://instagram.com/fril08_)
- 💬 WhatsApp: [+62 815 6369 7423](https://wa.me/6281563697423)

---

**Last Updated**: April 22, 2026  
**Author**: Safril Yusup Maulana
