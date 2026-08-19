# Ztream — Design Documentation

**Tagline:** "Elgato alternatif by @yasraffad_sensei"
**Platform:** Mobile (iPhone 16, ~390×844pt)
**Type:** Soundboard / audio trigger app

---

## 1. Overview

Ztream adalah aplikasi soundboard mobile (alternatif Elgato Stream Deck versi audio) yang memungkinkan pengguna menambahkan tombol suara custom (nama file + file MP3/MP4 + icon). Terdiri dari 2 screen utama:

1. **Home / Soundboard Grid** — menampilkan grid tombol suara yang sudah dibuat + slot kosong untuk menambah baru.
2. **Add Sound Modal (Bottom Sheet)** — form untuk menambahkan sound baru, muncul sebagai bottom sheet di atas Home screen.

---

## 2. Color Palette

| Token | Hex (approx) | Penggunaan |
|---|---|---|
| `--bg-lavender` | `#E9EEFF` | Background utama screen |
| `--bg-sky-gradient-top` | `#A0ACE8` | Gradient langit di bagian atas header |
| `--primary-blue` | `#3B51CE` | Warna solid tombol sound card, tombol CTA, modal header |
| `--badge-bg` | `#1D2F96` | Background badge "Elgato alternatif by..." |
| `--text-white` | `#FFFFFF` | Teks di atas background biru (judul tombol, badge, CTA) |
| `--input-bg` | `#FFFFFF` | Background input field di form |
| `--placeholder-gray` | `#9CA3AF` *(estimasi)* | Warna placeholder text di input |
| `--dashed-border` | `#3B51CE` *(opacity rendah)* | Border dashed untuk slot "add new" |

> Catatan: nilai hex diambil dengan color-sampling dari mockup, kemungkinan sedikit berbeda dari nilai asli di file desain (Figma/dsb).

---

## 3. Typography

| Elemen | Style | Catatan |
|---|---|---|
| Logo "Ztream" | Rounded/bubble font, bold, outline putih tebal + fill biru | Playful, mirip font "Bubblegum Sans" / "Baloo" |
| Badge text | Sans-serif, regular, kecil (~12px), putih | Di atas background badge biru tua, rounded pill |
| Card title ("Fahh!!", "hell nah") | Sans-serif, bold, ~20px, putih | Center-aligned di atas avatar |
| "add new" label | Sans-serif, medium, ~14px, biru (match primary) | Selaras dengan icon "+" di atasnya |
| Form label ("Nama file", dst.) | Sans-serif, semibold, ~14px, putih | Di dalam modal (background biru) |
| Input placeholder | Sans-serif, regular, ~14px, abu-abu | Di dalam field putih |
| CTA button text | Sans-serif, bold, ~16px, putih | "Tambahkan" |

---

## 4. Components

### 4.1 Top Header
- Logo bubble-text "Ztream" — center, dengan efek awan (cloud shapes) putih semi-transparan di kiri-kanan sebagai dekorasi background.
- Badge pill di bawah logo: icon bintang ⭐ + teks "Elgato alternatif by" + handle Instagram (`@yasraffad_sensei`) dengan avatar Instagram kecil bulat.
- Background gradient dari biru-ungu muda (atas) ke lavender terang (bawah).

### 4.2 Sound Card (filled)
- Bentuk: rounded square (~radius 20–24px), warna solid `--primary-blue`, dengan shadow/elevation halus (efek 3D "pressed button" — ada garis gelap tipis di bagian bawah card, kesan seperti tombol fisik).
- Isi:
  - Judul teks (bold, putih) di bagian atas card.
  - Avatar/gambar icon bulat kecil (~64px) di tengah bawah, dengan background putih dan border.
- Grid: 2 kolom, gap konsisten (~16px), digunakan berulang untuk tiap sound.

### 4.3 Sound Card (empty / "add new")
- Bentuk sama seperti sound card (rounded square), tapi:
  - Background transparan/mengikuti background halaman.
  - Border dashed, warna biru.
  - Isi: icon "+" dalam kotak kecil rounded (background putih/biru muda) + label "add new" di bawahnya, center-aligned vertikal.
- Berfungsi sebagai trigger untuk membuka Add Sound Modal.

### 4.4 Add Sound Modal (Bottom Sheet)
- Muncul dari bawah, menutupi ~55% tinggi layar, rounded corner di bagian atas (~24px).
- Drag handle (garis abu-abu kecil horizontal) di tengah atas modal.
- Background: solid `--primary-blue`.
- Form fields (masing-masing: label putih di atas, input putih rounded di bawah):
  1. **Nama file** — text input, placeholder "cth. fahh"
  2. **Masukkan file mp3** — file input, placeholder "hanya file mp4" *(⚠️ inkonsistensi: label bilang mp3, placeholder bilang mp4 — perlu diperjelas di implementasi)*
  3. **Pilih gambar icon** — file/image picker, placeholder "gambar png or jpg 500x500", dengan icon gambar kecil di sisi kiri field.
- CTA button "Tambahkan" — full width, rounded pill, background lebih terang dari modal (light lavender `#E6E9F9`), teks bold biru tua, posisi di luar/bawah modal card (floating di atas background utama, bukan di dalam sheet).

---

## 5. Layout & Spacing

- Grid soundboard: 2 kolom, padding horizontal konsisten (~20–24px dari edge), gap antar card (~16px) baik horizontal maupun vertikal.
- Card aspect ratio: mendekati 1:1 (square).
- Modal padding internal: ~24px kiri-kanan, spacing antar form field ~20px.
- Border radius konsisten: besar (~20–24px) untuk card & modal, kecil (~12px) untuk input field, penuh/pill untuk button & badge.

---

## 6. Interaction Notes (inferred)

- Tap pada sound card (filled) → trigger audio playback.
- Tap pada slot "add new" (dashed) → membuka Add Sound Modal sebagai bottom sheet.
- Modal dapat di-dismiss dengan drag handle (swipe down) — pola standar bottom sheet iOS.
- Tombol "Tambahkan" disabled/enabled state sebaiknya divalidasi terhadap 3 field wajib terisi (belum terlihat di mockup, rekomendasi tambahan).

---

## 7. Open Questions / Rekomendasi untuk Developer

1. Klarifikasi format file yang didukung: label "mp3" vs placeholder "mp4" perlu disamakan.
2. Perlu didefinisikan state kosong (empty state) jika user belum punya sound sama sekali — apakah semua slot jadi "add new"?
3. Perlu didefinisikan max jumlah sound per grid / pagination jika sound bertambah banyak.
4. Validasi ukuran file MP3 dan resolusi icon (500x500 disebutkan di placeholder — perlu enforce di client-side).
