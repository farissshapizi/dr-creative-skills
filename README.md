# DR Creative Skills

Skill video Claude untuk team media creative Dental Republik. Satu marketplace, dua plugin:

| Plugin | Untuk apa | Contoh arahan |
|---|---|---|
| **animated-explainer** | Video explainer animasi (Remotion): reel, promo, slide video, SOP | `Buat video explainer 45 saat pasal SOP sterilisasi, gaya dr-teal, menegak untuk Reels` |
| **lemo-opuscar** | Filem pendek sinematik dalam gaya pilihan: Watercolor, Paper Pop-up Book, Ukiyo-e dan lain-lain | `Buat filem 60 saat gaya Paper Pop-up Book pasal bengkel kita, narator perempuan Bahasa Melayu` |

## 1. Sebelum mula

- **Claude Code**: app desktop Claude (tab Code) atau CLI `claude`.
- **Akses ke repo ini**: repo ini *private*. Minta admin tambah akaun GitHub anda sebagai collaborator, kemudian terima jemputan dalam e-mel.
- **Login GitHub di komputer anda** (sekali sahaja):
  ```bash
  gh auth login
  ```
- **Node.js 18+, ffmpeg dan Python 3.10+.** Kalau belum ada, minta Claude semak: *"Semak sama ada Node, ffmpeg dan Python dah dipasang."*

## 2. Pasang (sekali sahaja)

Dalam Claude Code, taip satu per satu:

```
/plugin marketplace add farissshapizi/dr-creative-skills
```
```
/plugin install animated-explainer@dr-creative
```
```
/plugin install lemo-opuscar@dr-creative
```

Atau dari terminal:

```bash
claude plugin marketplace add farissshapizi/dr-creative-skills
```
```bash
claude plugin install animated-explainer@dr-creative
```
```bash
claude plugin install lemo-opuscar@dr-creative
```

Mulakan sesi baru selepas memasang. Kali pertama guna **lemo-opuscar**, Claude akan memuat turun perpustakaan gaya (~beberapa minit).

## 3. Cara guna

Tulis permintaan biasa. Sertakan:

1. **Topik dan audiens** – contoh: "untuk BM cawangan", "untuk pesakit baru".
2. **Panjang** – 30, 45 atau 60 saat.
3. **Format** – menegak (Reels/TikTok) atau melintang (YouTube/slide).
4. **Gaya** – contoh: `dr-teal`, `Watercolor`, `Paper Pop-up Book`. Tak pasti? Tanya: *"Apa pilihan gaya yang ada?"*
5. **Suara** – contoh: "narator perempuan Bahasa Melayu", atau beri fail suara sendiri.
6. **Bahan** – dokumen, SOP atau plan yang perlu jadi isi.

Claude akan tulis skrip dan treatment, render, semak, kemudian serahkan MP4 + poster + sari kata `.srt` + `CREDITS`.

## 4. Kemas kini

```
/plugin marketplace update dr-creative
```

## 5. Penting

- Fail `CREDITS` dalam setiap projek menyenaraikan bahan pihak ketiga (fon, suara TTS, model 3D). Pengguna bertanggungjawab atas bahan yang digunakan sebelum diterbitkan.
- Nilai yang belum diluluskan (angka "Cadangan") jangan dimasukkan ke dalam video untuk tayangan luar.
- **lemo-opuscar** datang dari repo asal [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) (MIT) dan dikemas kini oleh pembuatnya.

## Untuk admin

- Tambah ahli team: GitHub → repo ini → **Settings → Collaborators → Add people** (atau `gh api -X PUT repos/farissshapizi/dr-creative-skills/collaborators/<username> -f permission=pull`).
- Ubah skill: edit `plugins/animated-explainer/skills/animated-explainer/`, naikkan `version` dalam `plugins/animated-explainer/.claude-plugin/plugin.json`, kemudian push.
