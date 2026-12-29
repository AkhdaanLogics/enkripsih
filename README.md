# Enkripsih x Cypher

> Proyek  mata kuliah **Ignition** — dihosting oleh **CyloPods**.

Masalah terbesar keamanan pesan sering kali bukan karena tidak dienkripsi, melainkan di mana kuncinya disimpan. Selama kunci berada di perangkat yang terhubung ke internet, malware selalu punya celah untuk mencurinya.

Di situlah Cypher hadir.

Cypher adalah hardware cryptographic token fisik yang dirancang 100% offline tanpa koneksi internet, Wi-Fi aktif, maupun Bluetooth. Bekerja bersama platform web ENKRIPSIH, Cypher memisahkan kunci rahasia secara fisik langsung ke genggaman pengguna sehingga jalur serangan jarak jauh tertutup rapat.

Cara kerjanya sederhana dan presisi: empat simbol masuk, dua belas simbol keluar.
1. Pengirim mengenkripsi pesan langsung di browser dengan AES-256-GCM (server hanya menyimpan ciphertext).
2. Saat penerima ingin membaca pesan, aplikasi mengeluarkan 4 simbol challenge sekali pakai.
3. Penerima membuka Cypher dengan PIN (dilindungi mekanisme cooldown anti-brute force), lalu menekan 4 tombol simbol fisik tersebut.
4. Chip Wemos D1 Mini (ESP8266) menghitung HMAC-SHA256 secara offline dan menampilkan 12 simbol response di layar OLED.
5. Masukkan 12 simbol itu ke web untuk membuka pesan lalu hapus jejaknya secara permanen lewat fitur burn message.

Dirakit dengan biaya di bawah Rp100.000 per unit dan dilengkapi hasil audit kode statis pada 4.690 baris tanpa kerentanan serta pemindaian server live tanpa celah kritikal maupun high, Cypher membuktikan bahwa keamanan tingkat tinggi tidak harus bergantung pada perangkat mahal maupun cloud.

Sekalipun jaringan berhasil ditembus, pesan tetap terkunci rapat—karena kuncinya ada di tanganmu.

Cypher x Enkripsih - Pintar mengunci, tegas menjaga.

## Informasi Layanan

| Item | Nilai |
|------|-------|
| Endpoint | https://enkripsih.ignition2026.tech |
| Runtime | JavaScript (Node.js Alpine) |
| Batas Memori | 50 MB (tanpa swap) |
| Batas CPU | 0.05 vCPU |
| Perangkat Target | Wemos D1 |
| Project Owner | Muhammad Akhdaan |

## Daftar Endpoint

> **Wajib diperbarui oleh tim.** Dokumentasikan seluruh route REST API Anda.

| Method | Path | Keterangan |
|--------|------|------------|
| GET | / | Healthcheck layanan (status) |
| GET | /health | Healthcheck eksplisit |
| GET | /sensor | Data sensor terakhir |
| POST | /sensor | Menerima data sensor (JSON) |

## Cara Build (Final Builder Lokal)

Server **tidak** melakukan proses build (zero server-side build). Jalankan Launch File di komputer Anda:

```bash
node launch.mjs
```

Perintah di atas akan mengisi direktori `build/` dengan artefak siap jalan. Kemudian:

```bash
git add build cylopod.json README.md
git commit -m "build: rilis terbaru"
git push origin main
```

## Contoh Penggunaan pada Perangkat IoT (ESP32)

```cpp
HTTPClient http;
http.begin("https://enkripsih.ignition2026.tech/sensor");
http.addHeader("Content-Type", "application/json");
http.addHeader("X-API-Key", DEVICE_TOKEN);
int code = http.POST("{\"suhu\": 27.5, \"kelembapan\": 61}");
```

## Ketentuan

- Direktori `build/` wajib ada dan tidak kosong saat `git push`.
- Dilarang menjalankan crypto mining, port scanning, atau infinite loop disengaja.
- Kontainer otomatis dihentikan dan repositori diarsipkan (read-only) saat semester berakhir.
