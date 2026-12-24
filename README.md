# iPhone Clone

![3D masa sahnesi / 3D desk scene](docs/screenshots/scene.png)

<p align="center">
  <img src="docs/screenshots/lock.png" width="200" alt="Kilit ekranı / Lock screen">
  <img src="docs/screenshots/home.png" width="200" alt="Ana ekran / Home screen">
  <img src="docs/screenshots/control.png" width="200" alt="Kontrol Merkezi / Control Center">
  <img src="docs/screenshots/weather.png" width="200" alt="Hava Durumu / Weather">
</p>

**🇹🇷 [Türkçe](#türkçe) · 🇬🇧 [English](#english)**

---

## Türkçe

Tarayıcıda çalışan bir iPhone. Three.js ile çizilmiş bir gece masasında, manyetik standın üstünde bir iPhone 15 Pro Max duruyor; ekranında React ile yazılmış, iOS 26 "Liquid Glass" görünümlü bir arayüz ve 18 çalışan uygulama var (Haritalar, Mail ve Cüzdan dahil). Yan tuşlar, el feneri, Dynamic Island, Her Zaman Açık Ekran ve canlı önizlemeli uygulama değiştirici de çalışıyor.

### Çalıştır

```bash
bun install
bun dev
```

Sonra `http://localhost:3000` adresini aç.

Docker ile: `docker compose up -d --build` (`proxy-network` harici ağında, kod bölünmüş ve brotli/gzip ile önceden sıkıştırılmış derlemeyi sunar; ağ yoksa önce `docker network create proxy-network` çalıştırın)

### Geliştirme

- `bun run check`: typecheck, Biome (lint + format) ve testler. CI her PR'da bunu, build'i ve `bun audit` güvenlik taramasını çalıştırır.
- `bun run format`: Biome ile biçimlendirir ve otomatik düzeltilebilen lint bulgularını düzeltir.
- `bun run build && bun run compress && bun start`: üretim derlemesini yerelde sıkıştırılmış olarak sunar.

### Kontroller

- **Fare:** sürükle = kamerayı döndür, çift tık = ekrana yakınlaş, telefonun yan tuşlarına tıkla = ses, eylem ve güç
- **Telefonda:** alttan yukarı kaydır = ana ekran, yavaşça kaydırıp bekle = uygulama değiştirici, sağ üstten aşağı = Kontrol Merkezi, sol üstten aşağı = bildirimler
- **Klavye:** `F` düz mod (3D'siz) · `L` kilitle · `+`/`-` ses · `M` Eylem düğmesi · `K` kamera · `C` Kontrol Merkezi · `N` bildirimler · `S` uygulama değiştirici · `Esc` geri (yazı alanındaysa önce alandan çıkar) · Haritalar'da ok tuşları kaydırır, `+`/`−` yakınlaştırır

### Kullanılanlar

React 19 · Three.js (React Three Fiber) · Zustand · Motion · Bun · Biome

Harita karoları ve yer araması: © [OpenStreetMap](https://www.openstreetmap.org/copyright) katkıcıları (ODbL).

---

## English

An iPhone that runs in your browser. An iPhone 15 Pro Max sits on a magnetic stand on a night-time desk rendered with Three.js; its screen is a React UI in the iOS 26 "Liquid Glass" style with 18 working apps (including Maps, Mail and Wallet). The side buttons, flashlight, Dynamic Island, Always-On Display and an App Switcher with live previews work too.

### Run

```bash
bun install
bun dev
```

Then open `http://localhost:3000`.

With Docker: `docker compose up -d --build` (runs on the external `proxy-network` network and serves the code-split build, precompressed with brotli/gzip; run `docker network create proxy-network` first if it does not exist)

### Development

- `bun run check`: typecheck, Biome (lint + format) and tests. CI runs this, the build and a `bun audit` security scan on every PR.
- `bun run format`: formats with Biome and applies auto-fixable lint fixes.
- `bun run build && bun run compress && bun start`: serves the production build locally, compressed.

### Controls

- **Mouse:** drag = rotate the camera, double-click = zoom to the screen, click the phone's side buttons = volume, action and power
- **On the phone:** swipe up from the bottom = home, swipe up slowly and pause = App Switcher, swipe down from the top right = Control Center, from the top left = notifications
- **Keyboard:** `F` flat mode (no 3D) · `L` lock · `+`/`-` volume · `M` Action button · `K` camera · `C` Control Center · `N` notifications · `S` App Switcher · `Esc` back (leaves a text field first) · in Maps, arrow keys pan and `+`/`−` zoom

### Built with

React 19 · Three.js (React Three Fiber) · Zustand · Motion · Bun · Biome

Map tiles and place search: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors (ODbL).

---

## Atıflar / Credits

- **iPhone modeli / model:** ["Apple iPhone 15 Pro Max Black"](https://sketchfab.com/3d-models/apple-iphone-15-pro-max-black-df17520841214c1792fb8a44c6783ee7), [polyman](https://sketchfab.com/Polyman_3D), [CC BY 4.0](http://creativecommons.org/licenses/by/4.0/), değiştirildi / modified (via [adrianhajdin/iphone](https://github.com/adrianhajdin/iphone))
- **MacBook modeli / model:** ["macbook pro M3 16 inch 2024"](https://sketchfab.com/3d-models/macbook-pro-m3-16-inch-2024-8e34fc2b303144f78490007d91ff57c4), [jackbaeten](https://sketchfab.com/jackbaeten), [CC BY 4.0](http://creativecommons.org/licenses/by/4.0/), değiştirildi / modified (via [ashi-s1/macbook-pro-3d](https://github.com/ashi-s1/macbook-pro-3d))
- **Oda yansımaları / Room reflections (HDRI):** ["Hotel Room"](https://polyhaven.com/a/hotel_room), Greg Zaal, Poly Haven, [CC0](https://polyhaven.com/license)
- **Diğer modeller ve dokular / Other models and textures:** [Poly Haven](https://polyhaven.com), [CC0](https://polyhaven.com/license)
