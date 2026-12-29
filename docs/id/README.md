# Halaqa: panduan pengguna

🌐 [Français](../fr/README.md) · [English](../en/README.md) · **Bahasa Indonesia** · [العربية](../ar/README.md)

Halaqa (حلقة, « lingkaran belajar ») adalah integrasi Home Assistant untuk
**membaca, menghafal, dan murajaah Al-Qur'an** di rumah, masing-masing sesuai
kecepatannya.

- [1. Instalasi](#1-instalasi)
- [2. Satu perangkat per orang dan per modul](#2-satu-perangkat-per-orang-dan-per-modul)
- [3. Khatam: membaca Al-Qur'an sampai selesai](#3-khatam-membaca-al-quran-sampai-selesai)
- [4. Hifz: menghafal dan murajaah](#4-hifz-menghafal-dan-murajaah)
- [5. Mendengarkan berulang](#5-mendengarkan-berulang)
- [6. Warna tajwid](#6-warna-tajwid)
- [7. Terjemahan makna](#7-terjemahan-makna)
- [8. Hadits: Nawawi, Ibnu Rajab, Bulughul Maram](#8-hadits-nawawi-ibnu-rajab-bulughul-maram)
- [9. Fikih: mempelajari matan Syafi'i](#9-fikih-mempelajari-matan-syafii)
- [10. Merekam, mengunduh, membagikan (semua kartu)](#10-merekam-mengunduh-membagikan-semua-kartu)
- [11. Contoh otomasi](#11-contoh-otomasi)
- [12. Bertanya kepada Assist](#12-bertanya-kepada-assist)
- [13. Pengesahan konten oleh guru](#13-pengesahan-konten-oleh-guru)
- [14. Kuis: menguji yang sudah dipelajari](#14-kuis-menguji-yang-sudah-dipelajari)
- [15. Anbiya: kisah para nabi](#15-anbiya-kisah-para-nabi)
- [16. Sira: riwayat hidup Nabi ﷺ](#16-sira-riwayat-hidup-nabi-)
- [17. Pertanyaan umum](#17-pertanyaan-umum)

---

## 1. Instalasi

Halaqa memerlukan **Home Assistant 2026.11** atau lebih baru.

1. Buka **HACS** → menu ⋮ → **Custom repositories** (repositori khusus).
2. Tambahkan `https://github.com/lunarok/ha-halaqa` dengan jenis **Integration**.
3. Cari **Halaqa**, klik **Download**, lalu **mulai ulang Home Assistant**.
4. **Pengaturan → Perangkat & layanan → Tambahkan integrasi → Halaqa**.

Halaqa cukup dipasang sekali. Teks Al-Qur'an sudah disertakan, jadi tampil
tanpa internet. Kartu Lovelace dimuat otomatis: **tidak perlu menambahkan
resource secara manual**.

## 2. Satu perangkat per orang dan per modul

Semua kemajuan bersifat **pribadi**: setiap pengguna Home Assistant punya
kemajuannya sendiri. Di halaman integrasi, klik **Tambah perangkat**, lalu
pilih:

1. **modul**:
   - **Khatam**: membaca Al-Qur'an lengkap;
   - **Hifz**: menghafal Al-Qur'an;
   - **Hadits**: kumpulan hadits (Nawawi, Ibnu Rajab, Bulughul Maram);
   - **Fikih**: matan fikih Syafi'i (Safinah, Abu Syuja', Hadhramiyyah);
   - **Anbiya**: kisah para nabi karya Ibnu Katsir;
   - **Sira**: riwayat hidup Nabi Muhammad ﷺ karya Ibnu Katsir;
2. **pengguna** Home Assistant;
3. pengaturan modul (lihat di bawah).

Setiap perangkat mengelompokkan entitas satu modul untuk satu orang,
misalnya « Khatm Aisyah » atau « Hifz Yusuf ». Pengaturan dapat diubah nanti
dengan **⋮ → Konfigurasi ulang** pada perangkat. Kemajuan tetap tersimpan,
meskipun perangkat dihapus lalu ditambahkan kembali.

> 💡 ID entitas bergantung pada nama perangkat dan bahasa Home Assistant saat
> entitas dibuat (misalnya `sensor.khatm_aisyah_bacaan_hari_ini`). Lihat di
> halaman perangkat sebelum memakainya dalam otomasi.

### Mengingatkan bacaan setelah salat

Dengan integrasi [Muslim Calendar](https://github.com/lunarok/muslim_calendar),
setiap perangkat (khatam, hifz, hadits, fikih, anbiya, sira) dapat mengingatkan tugas hari
ini setelah salat. Pengaturannya ada di **⋮ → Konfigurasi ulang**:

| Pengaturan | Fungsi |
|---|---|
| Pengingat setelah salat | Waktu salat yang diikuti, misalnya Subuh. Kosong: tanpa pengingat |
| Jeda setelah salat | Menit setelah azan, bawaan 30 |
| Kirim notifikasi ke | Ponsel atau obrolan (entitas `notify`) yang menerima pesan |

Pesan menyebutkan apa yang belum selesai, misalnya « Bacaan hari ini: halaman
22 sampai 42 ». Tidak ada yang dikirim jika semuanya sudah selesai.

- Entitas « Pengingat setelah salat » pada perangkat berubah pada saat yang
  sama: bisa dipakai untuk memicu otomasi (lampu, speaker…). Atribut
  `message` berisi teksnya.
- Jeda yang melewati tengah malam dipotong menjadi 23.59, agar tetap pada
  bacaan hari itu.
- Jika Home Assistant mati pada saat itu, pengingat tidak dikirim belakangan.
- Tanpa Muslim Calendar, pengaturan ini tidak muncul dan bagian lain Halaqa
  berjalan seperti biasa.

## 3. Khatam: membaca Al-Qur'an sampai selesai

### Pengaturan

| Pengaturan | Pilihan |
|---|---|
| Satuan | **Halaman** (mushaf Madinah, 604 halaman), **Hizb** (60 dalam Al-Qur'an) atau **Juz** (30); per hizb atau juz, setiap bacaan berakhir di akhir hizb atau juz |
| Rencana | **Dalam N hari** (mis. 30 hari), **Sebelum tanggal** (mis. akhir Ramadan) atau **Jumlah tetap per hari** |
| Warna tajwid | tema warna kartu, lihat [§ 6](#6-warna-tajwid) |
| Nomor WhatsApp, simpan rekaman | lihat [§ 10](#10-merekam-mengunduh-membagikan-semua-kartu) |

**Membaca per hizb.** Hizb tidak selalu dimulai di awal halaman. Karena itu
kartu menampilkan ayat yang tepat (« hizb 2, dari 2:75 (halaman 11) sampai 2:141
(halaman 21) ») dan menandai di halaman tempat hizb dimulai. Jika dua hizb
berbagi satu halaman, halaman itu ditampilkan dua kali: di akhir hizb pertama
dan di awal hizb berikutnya. Kemajuan, lebih cepat atau tertinggal tetap
dihitung dalam halaman. Untuk dua hizb per hari, yaitu khatam dalam 30 hari,
pilih **Jumlah tetap per hari** dan 2; mengganti satuan tidak mengulang bacaan
Anda dari awal.

### Entitas

| Entitas | Fungsi |
|---|---|
| Bacaan hari ini | halaman yang dibaca hari ini (atribut `from_page`, `to_page`, dan per hizb `from_verse`, `to_verse`) |
| Bacaan hari ini selesai | `on` jika bacaan hari ini sudah dibaca |
| Kemajuan khatam | dalam % |
| Halaman berikutnya | tempat melanjutkan |
| Target khatam / Perkiraan khatam | menurut rencana / menurut kecepatan nyata |
| Lebih cepat atau tertinggal | dalam halaman (negatif = tertinggal) |
| Khatam selesai | penghitung |
| Tombol **Tandai sudah dibaca** | menyelesaikan bacaan hari ini |

### Kartu « Halaqa Khatm »

Edit dasbor → **Tambah kartu** → tab **Berdasarkan kartu** → **Halaqa
Khatm**. Kartu menampilkan satu halaman mushaf, terbuka di halaman
berikutnya, dengan:

- teks berwarna sesuai tema tajwid Anda, beserta keterangannya;
- menu surah, juz, dan halaman untuk berpindah;
- bacaan hari ini dan tombol **Tandai sudah dibaca**, yang mencatat bacaan
  sampai halaman yang ditampilkan lalu membalik halaman;
- « Halaman saya » untuk kembali ke posisi Anda.
- di atas, nama dan kemajuan: surah yang sudah dibaca dan % Al-Qur'an,
  seperti di kartu lainnya.

Dalam YAML (semuanya opsional):

```yaml
type: custom:halaqa-khatm-card
learner: <id pembaca>          # bawaan: pengguna yang masuk
theme: indonesia               # bawaan: tema pembaca
font_size: 28                  # ukuran teks Arab (px)
height: 700                    # tinggi halaman (px)
show_legend: true
translation: indonesian_affairs # terjemahan di bawah setiap ayat, lihat § 7
tafsir: jalalayn            # tafsir di bawah ayat: jalalayn atau ibn_kathir, lihat § 7
tafsir_lang: id             # ar, fr, en atau id (bawaan: bahasa Home Assistant)
tafsir_display: collapsed   # collapsed (terlipat, bawaan) atau expanded (terbuka)
header: full               # full, title (tanpa nama), progress atau none
recording: true                  # rekam, unduh, bagikan (bawaan: ya)
```

**Judul kartu** (`header`) setiap kartu dapat diatur: **judul, nama dan
kemajuan** (bawaan), **judul dan kemajuan** tanpa nama, **hanya kemajuan** atau
**tidak ada**. Opsi lama `show_name: false` berarti « judul dan kemajuan ».

Di tablet bersama, pilih **pembaca** di editor kartu: bacaan dicatat untuk
orang itu, siapa pun yang sedang masuk.

### Aksi

| Aksi | Efek |
|---|---|
| `halaqa.mark_read` | tanpa opsi: menyelesaikan bacaan hari ini; `pages: 2` menambah 2 halaman (negatif untuk koreksi); `to_page: 250` menetapkan halaman terakhir yang dibaca |
| `halaqa.start_khatm` | mulai lagi dari halaman 1 (khatam yang sedang berjalan ditinggalkan) |

Keduanya menerima `device_id` (perangkat khatam). Tanpa itu, aksi berlaku
untuk pengguna yang menjalankannya: dalam otomasi, **selalu isi
`device_id`**.

## 4. Hifz: menghafal dan murajaah

Hifz mengajarkan Al-Qur'an **bagian demi bagian** dan mengulang hafalan
dengan **pengulangan berjarak** (*spaced repetition*): bagian yang lancar
kembali makin lama makin jarang, bagian yang lupa kembali keesokan harinya.

### Pengaturan

| Pengaturan | Pilihan |
|---|---|
| Ukuran bagian | **Pemula: beberapa ayat** (bawaan 5), **satu halaman** atau **satu surah penuh** |
| Urutan | dari An-Nas ke Al-Baqarah (juz 'Amma dulu) atau dari Al-Fatihah ke An-Nas |
| Bagian baru per hari | `0` untuk murajaah saja |
| Jarak terlama antara dua murajaah | bawaan 30 hari |
| Surah yang sudah dihafal | langsung masuk murajaah, dibagi selama dua minggu; juga lewat **⋮ → Konfigurasi ulang** (hanya surah yang belum hafal seluruhnya yang ditampilkan, tidak ada yang dihapus) |
| Qari, speaker, pengulangan, ulangi | untuk [mendengarkan berulang](#5-mendengarkan-berulang) |
| Nomor WhatsApp untuk berbagi | opsional, format internasional (`+62 8…`): hanya untuk tautan « Buka WhatsApp » jika ponsel tidak bisa membagikan berkas |
| Simpan rekaman | 90 hari secara bawaan, `0` untuk menyimpan semuanya; dihapus setiap malam |

Mengubah ukuran bagian atau urutan **tidak menghilangkan apa pun**: hafalan
tetap ada di murajaah.

### Menilai bacaan

Setelah setiap setoran, santri (atau guru) memberi nilai:

- **Lancar**: murajaah berikutnya 1 hari lagi, lalu 3, lalu jaraknya
  bertambah (sekitar × 2,5);
- **Ragu-ragu**: jaraknya hanya bertambah sedikit;
- **Lupa**: diulang besok.

### Entitas

| Entitas | Fungsi |
|---|---|
| Bagian baru hari ini | sisa bagian (atribut `passages`) |
| Murajaah jatuh tempo | jumlah, yang paling terlambat dulu (atribut `passages`) |
| Surah yang dihafal | jumlah |
| Al-Qur'an yang dihafal | % dari ayat |
| Murajaah berikutnya | tanggal |
| Hifz hari ini selesai | `on` jika semua sudah selesai hari ini |

### Kartu « Halaqa Hifz »

Kartu ini menampilkan murajaah dan bagian baru hari ini:

- **murajaah** dimulai dengan teks tersembunyi, hanya kata-kata pertamanya
  sebagai petunjuk: bacalah dari hafalan, lalu **Tampilkan teks** untuk
  memeriksa, dan beri nilai **Lancar**, **Ragu-ragu**, atau **Lupa**;
- **bagian baru** ditampilkan lengkap, dengan **Sudah hafal** dan
  **Ragu-ragu**;
- **▶ Dengarkan** memutar bagian itu berulang di speaker (lihat § 5).
- **🎧 Dengarkan di sini** memutar bagian itu di peramban (ponsel, tablet,
  komputer), dengan qari dan pengulangan yang sama seperti di speaker;
  **■ Hentikan** menunjukkan ayat yang sedang diputar (3/12…).
- **Baca surah**: menu surah, juz dan halaman yang sama dengan kartu Khatm
  membuka halaman mana pun untuk dibaca (✓ di depan surah yang sudah dihafal);
  « Kembali ke program hari ini » kembali ke murajaah. **▶ Dengarkan** dan **🎧 Dengarkan di sini** memutar
  ayat-ayat surah yang dipilih pada halaman itu.

```yaml
type: custom:halaqa-hifz-card
learner: <id hifz>                     # bawaan: pengguna yang masuk
theme: indonesia
font_size: 28
hide_text: true                        # murajaah dari hafalan
translation: indonesian_affairs        # terjemahan di bawah bagian
media_player: media_player.ruang_tamu  # speaker untuk « Dengarkan »
header: full               # full, title (tanpa nama), progress atau none
recording: true                  # tombol « Rekam » (bawaan: ya)
quiz: true                       # tombol « Kuis » (bawaan: ya)
```

### Merekam bacaan

Di bawah setiap bagian, **🎙️ Rekam** merekam bacaan untuk didengar lagi
atau dibagikan (misalnya untuk dikoreksi). Semuanya dijelaskan di
[§ 10](#10-merekam-mengunduh-membagikan-semua-kartu), sama untuk keempat
kartu. Rekaman yang dibuat sebelum menilai bagian mendapat nilainya; setelah
hafalan hari ini selesai, kartu menawarkan rekaman bebas dan menampilkan
semua rekaman.

### Aksi

| Aksi | Efek |
|---|---|
| `halaqa.review` | menilai bacaan: `grade` = `good`, `hesitant` atau `forgotten`; `item` opsional (bawaan: murajaah paling terlambat, lalu bagian baru berikutnya) |
| `halaqa.mark_memorized` | menambahkan surah yang sudah hafal: `surahs: [112, 113, 114]` |
| `halaqa.remove_review` | menghapus bagian dari murajaah (`item`) |
| `halaqa.play` / `halaqa.stop` | mendengarkan berulang, lihat § 5 |

Setiap bagian punya kunci, misalnya `quran:surah:67` (satu surah) atau
`quran:range:67:1-67:5` (ayat 1 sampai 5 surah 67). Kuncinya ada di atribut
`passages` pada sensor.

## 5. Mendengarkan berulang

Mendengarkan berulang-ulang sangat membantu hafalan. Halaqa memutar sebuah
bagian **berulang di speaker** rumah (Sonos, Google Cast, Music Assistant…
speaker apa pun di Home Assistant), dengan audio per ayat dari
[EveryAyah.com](https://everyayah.com).

### Cara mengatur

1. Pada perangkat **Hifz**: **⋮ → Konfigurasi ulang**, lalu atur:
   - **Qari**: bawaan Al-Husary; Al-Husary *muʿallim* dan Al-Minshawi
     *pengajaran* membaca perlahan, cocok untuk belajar;
   - **Speaker**: speaker bawaan;
   - **Pengulangan**: berapa kali (bawaan 3);
   - **Ulangi**: **seluruh bagian** (1-2-3-4-5, 1-2-3-4-5…) atau **setiap
     ayat** (1-1-1, 2-2-2…), lebih cocok untuk pemula.
2. Di kartu **Halaqa Hifz**, tekan **▶ Dengarkan** di bawah sebuah bagian.
   **■ Hentikan** untuk berhenti.

Atau dengan aksi, misalnya dari skrip atau tombol:

```yaml
action: halaqa.play
data:
  device_id: <perangkat hifz>             # opsional di luar otomasi
  item: quran:range:67:1-67:5             # opsional: murajaah paling terlambat, lalu bagian baru berikutnya
  media_player: media_player.ruang_tamu   # opsional: speaker hifz
  reciter: Husary_Muallim_128kbps         # opsional
  repeat: 5                               # opsional
  play_mode: verse                        # passage atau verse
```

```yaml
action: halaqa.stop
data:
  media_player: media_player.ruang_tamu   # kosong: semua putaran Halaqa
```

### Perlu diketahui

- Basmalah diputar sebelum ayat 1 setiap surah (kecuali Al-Fatihah dan
  At-Taubah).
- Putaran berhenti jika speaker dijeda, dengan `halaqa.stop`, atau saat
  putaran lain dimulai di speaker yang sama.
- Speaker mengunduh file sendiri: speaker harus terhubung ke internet.
- Speaker harus melewati status `playing` lalu `idle` di antara dua ayat;
  kebanyakan speaker begitu. Jika putaran berhenti setelah ayat pertama,
  coba speaker lain dan [laporkan](https://github.com/lunarok/ha-halaqa/issues).

Untuk memutar otomatis setiap pagi, lihat
[§ 9](#mendengarkan-bagian-hari-ini-setelah-subuh).

## 6. Warna tajwid

Setiap pembaca memilih **tema** warna (kartu dapat menggantinya):

| Tema | Asal |
|---|---|
| `quran_com` | warna Quran.com |
| `nuraniyah` | keterangan Qaidah Nuraniyah, dengan tafkhim huruf isti'la |
| `indonesia` | keterangan mushaf Indonesia (halaman krem, mad 4-5 berwarna putih) |

Keterangan pada kartu menampilkan hukum tajwid yang diwarnai dalam bahasa
Home Assistant.

> ⚠️ **Pewarnaan dibuat oleh program.** Sebelum dipakai untuk mengajar,
> mintalah guru membandingkan beberapa halaman dengan mushaf cetak.

## 7. Terjemahan makna

Di editor kartu Khatm dan Hifz, pilih **terjemahan** untuk menampilkannya di
bawah setiap ayat, beserta catatannya. Terjemahan berasal dari
[QuranEnc.com](https://quranenc.com) (Indonesia, Inggris, Prancis…).
Terjemahan diunduh saat pertama kali (beberapa detik), disimpan di Home
Assistant, lalu diperiksa setiap minggu. Tanpa internet, salinan tersimpan
tetap berfungsi.

### Tafsir di bawah ayat

Kartu Khatm dapat menampilkan **tafsir** di bawah ayat, dengan atau tanpa
terjemahan. Di editor kartu:

- **Tafsir di bawah ayat**: *Tafsir al-Jalalain* (al-Mahalli dan as-Suyuthi,
  ringkas dan ayat demi ayat, rujukan tradisi Syafi'i) atau *Tafsir Ibnu
  Katsir* (rinci, dengan hadits dan pendapat salaf);
- **Bahasa tafsir**: Arab, Prancis, Inggris, atau Indonesia (bawaan: bahasa
  Home Assistant);
- **Tampilan tafsir**: **terlipat** di bawah setiap ayat (ketuk untuk membuka,
  bawaan) atau **terbuka**.

Jika Ibnu Katsir menafsirkan beberapa ayat sekaligus, tafsirnya ditampilkan
sekali saja, setelah ayat terakhir dari kelompok itu.

> ⚠️ Teks Arab adalah teks aslinya. Versi **Prancis, Inggris, dan Indonesia
> adalah terjemahan mesin yang dibuat untuk Halaqa**: kartu menandainya
> « Terjemahan mesin » selama belum diperiksa oleh guru. Terjemahan datang
> **surah demi surah**, dimulai dari Al-Fatihah dan Juz 'Amma; bagian yang belum
> diterjemahkan (satu surah, atau sisa surah panjang yang sedang dikerjakan)
> ditampilkan dalam bahasa Arab, dengan pemberitahuan. Surah baru
> datang tanpa memperbarui integrasi (diperiksa setiap minggu).

Sumber: Jalalain dari [Tanzil](https://tanzil.net/trans/) (penggunaan
non-komersial); Ibnu Katsir dari [Tafsir Center for Quranic
Studies](https://tafsir.net) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)),
tanpa catatan pentahqiq tentang manuskrip. Setiap surah diunduh saat pertama
kali dibaca, lalu disimpan di Home Assistant.

## 8. Hadits: Nawawi, Ibnu Rajab, Bulughul Maram

Modul Hadits membantu menghafal sebuah **kumpulan hadits**, satu per satu dan
berurutan, lalu mengulangnya seperti hifz. Setiap hadits ditampilkan **dalam bahasa Arab
beserta terjemahannya** (Prancis, Inggris atau Indonesia), penjelasan dan
faedahnya.

### Kumpulan hadits

| Kumpulan | Penyusun | Hadits |
|---|---|---|
| **Arbain Nawawi** (al-Arba'un an-Nawawiyya) | Imam An-Nawawi (Syafi'i, w. 676 H) | 42 (judulnya membulatkan jumlah) |
| **Delapan hadits tambahan Ibnu Rajab** | Ibnu Rajab al-Hanbali (w. 795 H), dalam *Jami' al-'Ulum wa-l-Hikam* | 43 sampai 50, melanjutkan nomor Nawawi |
| **Bulughul Maram: Kitab al-Jami'** | Ibnu Hajar al-'Asqalani (Syafi'i, w. 852 H) | 106: adab, silaturahmi, zuhud dan wara', akhlak buruk yang dijauhi, akhlak mulia, zikir dan doa |

Setiap kumpulan adalah **perangkat tersendiri** ("Hadith Cédric", "Hadith
Cédric (Ibn Rajab)"…), dengan progres, tempo dan bahasanya sendiri. Satu
pengguna dapat mengikuti beberapa kumpulan: tambahkan satu perangkat Hadits
per kumpulan. Delapan hadits Ibnu Rajab tidak mengubah 42 hadits Nawawi:
kumpulan terpisah, misalnya diikuti setelah Arbain selesai.

Untuk **Kitab al-Jami'**, nomornya adalah urutan hadits dalam kitab (1 sampai
133, mengikuti urutan sunnah.com), diikuti rujukan Bulughul Maram ("Bulugh
al-Maram 1437"). Beberapa nomor tidak ada: riwayat lain dan rujukan silang,
dua hadits yang berulang dalam kitab, dan 16 hadits yang tidak ada di
HadeethEnc, kebanyakan dinilai lemah dalam catatan kitab. Beberapa hadits
kitab ini juga ada di Arbain Nawawi (misalnya "Jangan marah"): hadits itu
dimurajaah di setiap kumpulan yang diikuti.

Pencocokan dengan HadeethEnc dilakukan hadits per hadits; untuk delapan
hadits Kitab al-Jami', HadeethEnc memuat hadits yang sama dengan riwayat lain
(sahabat lain atau lafaz yang mirip). Teks yang ditampilkan adalah teks
HadeethEnc, dengan rujukannya sendiri.

### Pengaturan

| Pengaturan | Pilihan |
|---|---|
| Kumpulan | Nawawi, Ibnu Rajab atau Bulughul Maram (dipilih saat ditambahkan, lalu tetap) |
| Bahasa terjemahan | Prancis, Inggris, Indonesia, atau **Arab saja** |
| Hari per hadits | 7 secara bawaan (satu hadits per pekan); `0` untuk murajaah saja |
| Jarak maksimal antara dua murajaah | 60 hari secara bawaan |
| Hadits yang sudah dihafal | dipilih menurut nomor dan judul; langsung masuk ke murajaah; juga lewat **⋮ → Konfigurasi ulang** (hanya yang belum ada di murajaah yang ditampilkan) |
| Nomor WhatsApp, simpan rekaman | lihat [§ 10](#10-merekam-mengunduh-membagikan-semua-kartu) |

Setiap hadits punya **judul singkat**, misalnya « 1. Amal tergantung pada
niatnya », di pengaturan dan di kartu, bahkan sebelum teksnya diunduh. Judul
ini dibuat oleh Halaqa (dalam bahasa Indonesia, Prancis dan Inggris; dalam
bahasa Arab, kata-kata pembuka hadits yang terkenal).

Setelah lama tertinggal, Halaqa **hanya memberi satu hadits baru** sekali
waktu: hadits yang terlewat tidak menumpuk.

### Asal teks

Teks, terjemahan dan penjelasan berasal dari
[HadeethEnc.com](https://hadeethenc.com) (Ensiklopedia Hadits Terjemah).
Halaqa tidak menyertakannya: teks **diunduh saat perangkat ditambahkan**,
hanya dalam bahasa yang dipilih (satu permintaan per hadits, beberapa detik), lalu
disimpan di Home Assistant. Setelah itu semuanya berjalan **tanpa internet**;
pembaruan diunduh sebulan sekali. Teks ditampilkan **tanpa perubahan apa
pun** dan sumbernya disebutkan di kartu, sesuai ketentuan HadeethEnc.

### Entitas

| Entitas | Fungsi |
|---|---|
| Hadits yang dihafal | nomor hadits hari ini (kosong jika tidak ada) |
| Murajaah hadits | jumlah (atribut `hadiths`) |
| Hadits yang dihafal | jumlah (atribut `hadiths`: daftarnya) |
| Progres kumpulan | % dari kumpulan |
| Murajaah hadits berikutnya | tanggal |
| Hadits hari ini selesai | `on` jika semua tugas hari ini selesai |

### Kartu « Halaqa Hadith »

- di atas, **program hari ini**: hadits baru dan murajaah;
- **murajaah** dimulai dengan teks tersembunyi, hanya judul hadits yang
  tampil: hafalkan tanpa melihat, lalu **Tampilkan teks** dan beri nilai
  **Lancar**, **Ragu-ragu** atau **Lupa**;
- **Penjelasan** membuka syarah dan faedah hadits;
- **Baca hadits** membuka hadits mana pun dari kumpulan untuk dibaca ulang.

Kartu menampilkan kumpulan perangkat yang dipilih (`learner`); tanpa
`learner`, kumpulan pertama pengguna yang terhubung. Untuk beberapa kumpulan,
pasang satu kartu per perangkat.

HadeethEnc belum menerjemahkan semua hadits ke semua bahasa (terutama bahasa
Indonesia). Hadits yang belum diterjemahkan ditampilkan **dalam bahasa
Inggris**, dengan keterangan di kartu, sampai pembaruan bulanan setelah
terjemahannya tersedia.

```yaml
type: custom:halaqa-hadith-card
learner: <id perangkat>   # bawaan: pengguna yang masuk
language: id              # fr, en, id atau ar (Arab saja)
font_size: 24
hide_text: true           # murajaah tanpa melihat
display: both                 # both (Arab + terjemahan), arabic atau translation
header: full               # full, title (tanpa nama), progress atau none
recording: true                  # rekam, unduh, bagikan (bawaan: ya)
quiz: true                       # tombol « Kuis » (bawaan: ya)
```

« Teks yang ditampilkan » (`display`) memilih **Arab dan terjemahan**, **hanya
Arab** atau **hanya terjemahan**; judul kartu mengikuti pilihan ini (judul Arab
untuk hanya Arab, judul terjemahan untuk hanya terjemahan).

### Aksi

Aksi hifz juga berlaku untuk hadits: `halaqa.review` dengan
`item: hadith:nawawi40:3` (atau tanpa `item` bagi yang hanya mengikuti
hadits), `halaqa.mark_memorized` dengan `hadiths: [1, 2, 3]`,
`halaqa.remove_review` dengan `item: hadith:nawawi40:3`.

Pengenal item memuat kumpulannya: `hadith:ibn_rajab:44`,
`hadith:bulugh_jami:12`. Dengan `item` seperti itu, aksi menuju perangkat yang
tepat tanpa `device_id`. Untuk `mark_memorized`, berikan `device_id`
perangkat kumpulan itu (tanpa itu, kumpulan Nawawi).

## 9. Fikih: mempelajari matan Syafi'i

Modul Fikih membantu mempelajari **matan fikih Syafi'i** pasal demi pasal,
sesuai urutan kitab, lalu mengulangnya dengan mesin yang sama seperti hifz
dan hadits. Setiap pasal ditampilkan **dalam bahasa Arab beserta
terjemahannya** (Prancis, Inggris, atau Indonesia).

Kitab yang disertakan:

| Kitab | Isi | Pasal |
|---|---|---|
| **Safinatun Najah** (bawaan) | berdasarkan buku lembaga: iman, thaharah, salat, jenazah, zakat, puasa | 26 |
| **Matan Abu Syuja'** | ibadah, waris, nikah | 71 |
| **Al-Muqaddimah al-Hadhramiyyah** | ibadah, seluruh kitab | 126 |

> ⚠️ **Draf yang perlu diperiksa.** Teks Arab berasal dari sumber domain
> publik, dan beberapa salah ketik masih perlu dicocokkan dengan naskah
> lembaga. Terjemahan dibuat oleh AI: **belum ada yang diperiksa oleh
> guru**. Kartu menandainya di bawah setiap pasal, sampai pasal itu
> disahkan (lihat [§ 13](#13-pengesahan-konten-oleh-guru)).

Teks Arab berada di domain publik; terjemahannya berlisensi
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

### Pengaturan

| Pengaturan | Pilihan |
|---|---|
| Kitab | salah satu kitab di atas, atau buku lembaga (lihat di bawah) |
| Bahasa terjemahan | Prancis, Inggris, Indonesia, atau **hanya bahasa Arab** |
| Hari per pasal | bawaan 3; `0` untuk hanya mengulang |
| Jarak maksimal antara dua pengulangan | bawaan 60 hari |
| Bagian yang dilewati | « sejarah » (perbudakan) dan/atau « sensitif »: tetap bisa dibaca, tetapi tidak ditawarkan dan tidak diulang |
| Bab yang dipelajari | layar ke-2: bagian kitab (thaharah, salat…); bawaan semua |
| Bab yang sudah dipelajari | pasal-pasalnya langsung masuk pengulangan; juga lewat **⋮ → Konfigurasi ulang** |
| Nomor WhatsApp, simpan rekaman | lihat [§ 10](#10-merekam-mengunduh-membagikan-semua-kartu) |

Mengganti kitab tidak menghapus apa pun: setiap kitab menyimpan kemajuannya
sendiri.

### Menambahkan buku lembaga

Sebuah kitab adalah folder berisi file YAML (format `halaqa-fiqh/1`, satu
file per bab, seperti di `custom_components/halaqa/data/fiqh/`). Letakkan di
`/config/halaqa/fiqh/<id>/` lalu mulai ulang Home Assistant: kitab itu muncul
di daftar. Folder yang bernama sama dengan kitab bawaan (`safina`…)
menggantikannya, misalnya dengan versi yang sudah diperiksa. Kolom
`validation` setiap pasal (`draft`, `reviewed`, `validated`) menghilangkan
peringatan di kartu setelah pasal disahkan.

### Entitas

| Entitas | Fungsi |
|---|---|
| Pasal yang dipelajari | judul pasal hari ini (atribut `item`, `unit`, `kitab`) |
| Pengulangan fikih | jumlah (atribut `units`) |
| Pasal yang sudah dipelajari | jumlah (atribut `book`, `total`) |
| Kitab fikih dipelajari | % dari rencana |
| Pengulangan fikih berikutnya | tanggal |
| Fikih hari ini selesai | `on` jika semua sudah selesai hari ini |

### Kartu « Halaqa Fiqh »

- di atas, **program hari ini**: pasal baru dan pengulangan;
- **pengulangan** dimulai dengan teks tersembunyi, hanya judul pasal:
  ingat isinya, lalu **Tampilkan teks** dan beri nilai **Lancar**,
  **Ragu-ragu**, atau **Lupa**;
- peringatan (« teks Arab perlu dicocokkan », « terjemahan masih draf ») dan
  label pasal tampil di atas teks;
- **Baca sebuah pasal** membuka pasal mana pun, dikelompokkan per bab;
- **Sumber** menjelaskan asal teks Arab dan terjemahan.

```yaml
type: custom:halaqa-fiqh-card
learner: <id perangkat>  # bawaan: pengguna yang masuk
language: id             # fr, en, id atau ar (hanya Arab)
font_size: 22
hide_text: true          # mengulang dari hafalan
display: both                 # both (Arab + terjemahan), arabic atau translation
header: full               # full, title (tanpa nama), progress atau none
recording: true                  # rekam, unduh, bagikan (bawaan: ya)
quiz: true                       # tombol « Kuis » (bawaan: ya)
```

« Teks yang ditampilkan » (`display`) memilih **Arab dan terjemahan**, **hanya
Arab** atau **hanya terjemahan**; judul kartu mengikuti pilihan ini (judul Arab
untuk hanya Arab, judul terjemahan untuk hanya terjemahan).

### Aksi

`halaqa.review` dengan `item: fiqh:safina.tahara.01` (atau tanpa `item` bagi
yang hanya mengikuti fikih), `halaqa.mark_memorized` dengan
`fiqh_units: [tahara, safina.salat.01]` (satu bab utuh atau beberapa pasal),
`halaqa.remove_review` dengan `item: fiqh:safina.tahara.01`.

## 10. Merekam, mengunduh, membagikan (semua kartu)

Keempat kartu (Khatm, Hifz, Hadith, Fiqh) memiliki area rekaman yang sama, di
bawah teks yang ditampilkan. Area ini berguna bagi santri yang membaca untuk
dikoreksi, juga bagi pengajar yang merekam contoh bacaan, tafsir, atau kajian
untuk santrinya.

- **🎙️ Rekam** merekam apa yang ditampilkan kartu: bagian hafalan, halaman
  khatam, hadis, atau bagian fikih yang terbuka. **⏹ Berhenti**, lalu dengarkan
  lagi: **↺ Ulangi** menghapusnya, **✓ Simpan** menyimpannya di Home Assistant.
- **Rekaman bebas (kajian, tafsir…)** merekam tanpa kaitan dengan teks, dengan
  judul opsional (« Tafsir Al-Mulk », « Kajian Kamis »). **Kembali ke teks**
  kembali ke perekaman teks yang ditampilkan.
- **📤 Bagikan** membuka menu berbagi ponsel: pilih WhatsApp (atau aplikasi
  lain), lalu penerimanya. Pesan terkirim **dari akun WhatsApp Anda sendiri**:
  Home Assistant tidak mengirim apa pun dan tidak punya akses ke WhatsApp. Teks
  yang menyertainya memuat nama, apa yang direkam (surah dan ayat, halaman,
  hadis, bagian, atau judul) dan tanggal.
- Jika berkas tidak bisa dibagikan (sering terjadi di **aplikasi Home
  Assistant**), kartu menawarkan **⬇ Unduh** (lalu bagikan dari aplikasi
  Berkas) dan, jika nomor WhatsApp diisi, **Buka WhatsApp** dengan teks saja.
  Cara termudah di Android: buka dasbor di **Chrome** (atau tambahkan ke layar
  utama dari Chrome), tempat berbagi berfungsi.
- **Rekaman teks ini** menampilkan rekaman teks yang ditampilkan, untuk
  didengar lagi dan mendengar kemajuan. Rekaman yang dibuat sebelum menilai
  bagian, hadis, atau bagian fikih mendapat nilainya (Lancar, Ragu-ragu,
  Lupa). Dalam rekaman bebas, atau jika tidak ada yang terbuka, kartu
  menampilkan **semua** rekaman yang dibuat dari kartu ini. 🗑 menghapus (dua
  ketukan).

**Menyembunyikan fitur**: di opsi setiap kartu, hapus centang **Rekaman
(rekam, dengar, unduh, bagikan)**, atau dalam YAML `recording: false`. Setiap
kartu diatur sendiri-sendiri: misalnya tetap merekam di kartu Hifz dan
menyembunyikannya di kartu Khatm.

**Pengaturan** (⋮ → Konfigurasi ulang pada perangkat setiap modul):

| Pengaturan | Efek |
|---|---|
| Nomor WhatsApp untuk berbagi | opsional, format internasional (`+62 8…`): hanya untuk tautan « Buka WhatsApp » jika ponsel tidak bisa membagikan berkas. Kartu memakai nomor perangkat yang ditampilkan, atau nomor dari modul lain milik orang yang sama |
| Simpan rekaman | 90 hari secara bawaan, `0` untuk menyimpan semuanya; dihapus setiap malam. Rekaman disimpan **per orang**: jika modulnya memberi nilai berbeda, yang terlama yang berlaku |

**Siapa yang bisa mendengar**: sering kali ini suara anak-anak. Berkas tetap
di Home Assistant, di `/config/halaqa/recordings/<pengguna>/`, dan tidak
pernah disajikan lewat alamat publik: hanya orang yang masuk ke Home
Assistant yang bisa membacanya, dan hanya orang itu sendiri atau
administrator. Kartu yang diatur ke perangkat orang lain (opsi « Pelajar »)
hanya merekam untuknya jika pengguna yang masuk adalah administrator.
Pengajar yang tidak punya modul di Halaqa tetap bisa merekam: rekamannya
masuk ke foldernya sendiri. Kecualikan folder ini dari cadangan bersama jika
perlu.

**Format**: Chrome merekam dalam WebM/Opus; integrasi mengubahnya tanpa
kehilangan kualitas ke **Ogg/Opus** (format pesan suara WhatsApp) dengan
`ffmpeg`, yang ada di Home Assistant. Safari (iPhone) merekam AAC, dikodekan
ulang ke Opus. Tanpa `ffmpeg`, berkas disimpan apa adanya. WhatsApp biasanya
menampilkan berkas audio yang dibagikan sebagai **audio yang bisa diputar di
percakapan**, belum tentu sebagai « pesan suara » (mikrofon hijau).

Perekaman memerlukan koneksi **HTTPS** dan izin mikrofon (di aplikasi
Android: Setelan Android → Aplikasi → Home Assistant → Izin → Mikrofon). Durasi
maksimum: 15 menit.

## 11. Contoh otomasi

Ganti ID dengan milik Anda (halaman perangkat). Contoh dengan Subuh memakai
integrasi [Muslim Calendar](https://github.com/lunarok/muslim_calendar).

### Pengingat malam jika bacaan belum selesai

```yaml
alias: "Halaqa: pengingat membaca"
triggers:
  - trigger: time
    at: "20:30:00"
conditions:
  - condition: state
    entity_id: binary_sensor.khatm_aisyah_bacaan_hari_ini_selesai
    state: "off"
actions:
  - action: notify.mobile_app_hp_aisyah
    data:
      message: >-
        Bacaan hari ini: {{ states('sensor.khatm_aisyah_bacaan_hari_ini') }}
```

### Mendengarkan bagian hari ini setelah Subuh

```yaml
alias: "Halaqa: mendengarkan setelah Subuh"
triggers:
  - trigger: time
    at: sensor.muslim_calendar_fajr
    offset: "00:20:00"
actions:
  - action: halaqa.play
    data:
      device_id: <perangkat hifz>
      media_player: media_player.kamar
      repeat: 5
      play_mode: verse
```

Tanpa `item`, Halaqa mengambil murajaah yang paling terlambat, lalu bagian
baru berikutnya.

### Khatam berikutnya otomatis

Khatam yang selesai tetap selesai sampai khatam baru dimulai. Untuk memulai
lagi secara otomatis:

```yaml
alias: "Halaqa: khatam baru"
triggers:
  - trigger: state
    entity_id: sensor.khatm_aisyah_khatam_selesai
conditions:
  - "{{ trigger.to_state.state | int(0) > trigger.from_state.state | int(0) }}"
actions:
  - action: halaqa.start_khatm
    data:
      device_id: <perangkat khatam>
```

### Menandai bacaan dengan tombol fisik

```yaml
alias: "Halaqa: tombol ruang tamu"
triggers:
  - trigger: state
    entity_id: event.tombol_ruang_tamu
actions:
  - action: halaqa.mark_read
    data:
      device_id: <perangkat khatam>
```

## 12. Bertanya kepada Assist

Bicaralah dengan Halaqa lewat Assist, di ponsel, komputer, atau perangkat suara:

- « Sampai mana hafalan saya? », « Apa yang harus saya murajaah hari ini? »
- « Bacakan Al-Mulk », « Bacakan Ayat Kursi oleh Al-Husary di ruang tamu »
- « Bacakan bagian saya hari ini »
- « Hentikan bacaan »

### Dengan agen AI (Claude, ChatGPT, Gemini…)

Tidak perlu memasang apa pun: agen menerima alat Halaqa jika **Assist**
dicentang di pengaturannya (**Pengaturan → Perangkat & layanan →** agen Anda,
opsi kontrol Home Assistant). Bicaralah bebas, dalam bahasa Anda. Setiap agen
dengan opsi ini menerima alat tersebut, termasuk agen anak-anak.

### Dengan agen bawaan Home Assistant

Agen ini hanya memahami kalimat yang sudah disiapkan. Salin
[halaqa.yaml](../assist/custom_sentences/id/halaqa.yaml) ke
`/config/custom_sentences/id/`, lalu mulai ulang Home Assistant. Anda dapat
menambahkan kalimat sendiri.

### Siapa yang berbicara?

- Dari aplikasi atau browser, Halaqa menjawab untuk **pengguna yang masuk**.
- **Perangkat suara** tidak tahu siapa yang berbicara. Jika hanya satu orang
  mengikuti modul itu, dialah orangnya; jika tidak, Halaqa bertanya « Untuk
  siapa? ». Paling mudah, sebutkan namanya: « Sampai mana hafalan Aisyah? ».
- Jadi semua orang di rumah dapat menanyakan kemajuan siapa pun, yang memang
  sudah terlihat di sensor. Tidak ada yang bisa dinilai atau diubah lewat Assist.

### Pengeras suara yang mana?

Urutannya: pengeras suara atau ruangan yang disebut, yang ada di ruangan
perangkat suara, lalu **Speaker** yang diatur di perangkat Hifz
(**⋮ → Konfigurasi ulang**). Jika ragu, Halaqa bertanya. Agar bisa disebut,
pengeras suara harus **diekspos ke Assist**; jika beberapa bernama sama,
sebutkan ruangannya, atau beri alias.

### Perlu diketahui

- Surah yang diminta dibacakan **sekali**; tambahkan « tiga kali » untuk
  mengulang. Bagian hari ini mengikuti pengulangan yang diatur untuk hifz.
- Qari-nya adalah qari hifz, kecuali Anda menyebut yang lain.
- Nama surah yang tidak dipahami tidak pernah memutar surah lain secara acak:
  Halaqa bertanya lagi. Nomornya juga bisa (« surah 67 »).
- Untuk berhenti, katakan « hentikan bacaan » atau jeda pengeras suara.

## 13. Pengesahan konten oleh guru

Terjemahan fikih, tafsir, dan kisah para nabi dibuat oleh AI, dan warna tajwid dihitung oleh
program. Karena itu Halaqa mencatat, untuk setiap teks dan setiap bahasa,
**siapa yang memeriksanya dan kapan**.

| Status | Arti |
|---|---|
| **Draf** | belum diperiksa, atau « perlu dikoreksi » dengan catatan |
| **Sudah dibaca ulang** | sudah dibaca seluruhnya oleh seseorang |
| **Disahkan** | disetujui oleh guru, namanya ditampilkan |
| **Teks dari penerbit** | diterbitkan apa adanya oleh HadeethEnc, atau teks Arab asli sebuah tafsir |

**Jika teks berubah, pengesahannya gugur**: teks kembali menjadi draf, dan orang
yang mengesahkan melihat bahwa teksnya berubah. Koreksi teks Arab sebuah fasal
atau hadis juga berlaku untuk terjemahannya.

Teks Al-Qur'an tidak termasuk: teksnya tidak pernah diubah.

### Siapa yang boleh mengesahkan?

**Administrator** Home Assistant, dan orang yang dipilih di **Pengaturan →
Perangkat & layanan → Halaqa → Konfigurasi**. Yang lain hanya melihat nama dan
tanggal.

### Kartu « Halaqa Validation »

Ini kartu untuk guru. Kartu ini menampilkan kemajuan setiap kitab, kumpulan
hadis, tafsir, dan set warna. Ketuk salah satu: teks yang belum diperiksa muncul
satu per satu, teks Arab beserta terjemahannya. Tulis nama orang yang memeriksa
(diingat di perangkat), lalu ketuk **Disahkan**, **Sudah dibaca ulang**, atau
**Perlu dikoreksi**.

- Untuk warna tajwid, yang disahkan adalah satu **halaman**, untuk satu set warna.
- Tafsir diperiksa **surah demi surah**; kartu menghitung bagian yang sudah
  diperiksa, tanpa jumlah total.
- Hadis muncul setelah diunduh dalam bahasa yang dipilih.

```yaml
type: custom:halaqa-validation-card
language: id # opsional: bahasa yang diperiksa lebih dulu
```

Di kartu lain, « Disahkan oleh … » tampil di bawah teks, dan orang yang
diizinkan juga mendapat panel **Sahkan konten ini**.

### Aksi

- `halaqa.validate` mengesahkan satu kumpulan sekaligus, misalnya halaman yang
  sudah dicocokkan dengan mushaf lembaga:

```yaml
action: halaqa.validate
data:
  items: ["tajweed:nuraniyah:1-10"]
  languages: [ar]
  status: validated
  by: Ustadz Karim
```

  Contoh lain: `fiqh:safina`, `fiqh:safina.tahara`, `fiqh:safina.aqida.01`,
  `hadith:nawawi40:1-10`, `tafsir:jalalayn:112`, `anbiya:nuh`,
  `anbiya:nuh.01`.
- `halaqa.validation_report` menampilkan kemajuan, catatan, dan semua pengesahan
  yang dicatat di tempat Anda. Data ini dapat ditambahkan ke Halaqa agar
  bermanfaat bagi semua orang.

## 14. Kuis: menguji yang sudah dipelajari

Kartu **Hifz**, **Hadith**, **Fiqh**, **Anbiya** dan **Sira** memiliki tombol **🎯 Kuis**. Kuis
memberi 5, 10 atau 20 pertanyaan tentang apa yang **sudah dipelajari**, lebih
sering tentang yang masih lemah (lupa, ragu-ragu).

| Modul | Pertanyaan |
|---|---|
| Hifz | ayat berikutnya, kata yang hilang, nama surah dari sebuah ayat |
| Hadith | kelanjutan hadits, judul hadits yang dibaca dalam bahasa Arab |
| Fiqh | menyebutkan di luar kepala isi sebuah daftar (« fardhu wudhu ada enam »), menyebutkan jumlahnya, atau membacakan pasal yang tidak memiliki daftar |
| Anbiya, Sira | apa yang dikatakan kisahnya, dari episode yang sudah dibaca |

- Pertanyaan pilihan ganda dikoreksi oleh kartu. Untuk daftar atau teks yang
  dibacakan, Anda sendiri yang menilai setelah jawaban ditampilkan.
- Pada hifz, hadits, dan fikih, pertanyaan diambil dari teksnya sendiri, tanpa
  AI. Pada **Anbiya** dan **Sira**, pertanyaan ditulis sebelumnya oleh AI, seperti
  terjemahannya: ini juga perlu diperiksa, dan kartu pengesahan menampilkannya
  bersama episodenya. Daftar fikih hanya
  ditanyakan jika jumlah isinya sama dengan jumlah yang disebut dalam teks.
- **Kuis tidak mengubah jadwal murajaah**: mengenali jawaban lebih mudah
  daripada melafalkan. Di akhir, **Murajaah hari ini** menambahkan yang belum
  dikuasai ke program hari ini.
- Teks fikih atau kisah yang masih **draf** ditandai pada setiap pertanyaan dan pada
  hasil: jika ragu, tanyakan kepada guru sebelum menghafal jawabannya.
- Kuis yang dihentikan sebelum selesai tidak disimpan. Kartu menampilkan hasil
  kuis terakhir yang selesai.

Untuk menyembunyikan tombol: hapus centang **Kuis** di opsi kartu, atau dalam
YAML `quiz: false`.

## 15. Anbiya: kisah para nabi

Modul Anbiya (أنبياء, « para nabi ») mengajak membaca, episode demi episode,
kisah para nabi karya **Ibnu Katsir** dari *al-Bidayah wan-Nihayah*, dalam bahasa
Arab dengan terjemahan. **Teksnya lengkap**: kisahnya terlihat, sedangkan bagian
sekunder (rangkaian ayat, sanad, riwayat lain, pembahasan, kisah dari Ahli Kitab)
dilipat. Ketuk untuk membukanya.

Modul ini berisi kisah para nabi berikut: **Adam** (17 episode), **Idris** (1
episode), **Nuh** (12 episode), **Hud** (9 episode), **Shalih** (9 episode),
**Ibrahim** (29 episode), **Luth** (10 episode), **Syu'aib** (8 episode),
**Isma'il** (3 episode), **Ishaq** (5 episode), **Yusuf** (21 episode),
**Ayyub** (5 episode), **Dzulkifli** (2 episode), **Umat-umat yang dibinasakan**
(2 episode), **Orang-orang Yasin** (3 episode), **Yunus** (7 episode), **Musa**
(52 episode), **Yusya'** (5 episode), **al-Khidhr** (4 episode), **Ilyas** (3
episode), **Hizqil** (2 episode), **al-Yasa'** (2 episode), **Syamwil** (5
episode), **Dawud** (11 episode), **Sulaiman** (16 episode), **Sya'ya** (2
episode), **Irmiya** (7 episode), **Danyal** (3 episode), **'Uzair** (5
episode), **Zakariyya dan Yahya** (8 episode), dan **'Isa** (42 episode).
Rangkaian ini lengkap, dari Adam sampai 'Isa. Riwayat hidup Nabi
Muhammad ﷺ ada di modul tersendiri, [Sira](#16-sira-riwayat-hidup-nabi-).

> ⚠️ Terjemahannya masih **draf** buatan AI yang perlu diperiksa oleh guru. Kartu
> menampilkannya di bawah setiap episode, dan
> [pengesahan](#13-pengesahan-konten-oleh-guru) berlaku seperti pada teks lain.

| Pengaturan | Fungsi |
|---|---|
| Bahasa terjemahan | Prancis, Inggris, Indonesia, atau hanya bahasa Arab |
| Hari per episode | Satu episode baru setiap N hari, bawaan 1 |

Ini **bacaan biasa**: episode yang sudah dibaca tidak masuk murajaah. Anda boleh
membaca lebih dulu atau membaca ulang kapan saja. Setelah jeda, hanya satu episode
yang ditawarkan, tanpa tunggakan.

| Entitas | Isi |
|---|---|
| Episode untuk dibaca | episode hari ini |
| Episode yang sudah dibaca | jumlah |
| Kisah para nabi yang sudah dibaca | % |
| Bacaan Anbiya hari ini selesai | `on` jika tidak ada lagi yang harus dibaca hari ini |
| Tandai episode sudah dibaca | tombol |

### Kartu « Halaqa Anbiya »

```yaml
type: custom:halaqa-anbiya-card
language: id # opsional: fr, en, id atau ar
display: both # both, arabic atau translation
font_size: 28
expand: false # true juga membuka bagian sekunder
quiz: true
```

**🎯 Kuis** memberi pertanyaan pilihan ganda tentang episode yang ditandai sudah
dibaca. Selama kuis, teksnya disembunyikan. Jawaban ditampilkan bersama bagian
teks yang memuatnya, dan episode yang salah dijawab didaftar di akhir untuk dibaca
lagi.

## 16. Sira: riwayat hidup Nabi ﷺ

Modul Sira (سيرة) mengajak membaca riwayat hidup Nabi Muhammad ﷺ karya **Ibnu
Katsir**. Ini lanjutan dari kitab yang sama, *al-Bidayah wan-Nihayah*, dan dibaca
**seperti [Anbiya](#15-anbiya-kisah-para-nabi)**: satu episode setiap N hari, dalam
bahasa Arab dengan terjemahan, bagian sekunder dilipat, dan kuis tentang episode
yang sudah dibaca. Pengaturan dan entitasnya sama, dan kemajuannya terpisah.

Sirah ini panjang: isinya datang **bab demi bab** bersama pembaruan. Episode baru
ditambahkan di akhir tanpa mengubah apa yang sudah Anda baca. Bab yang tersedia:

1. **Nasabnya yang mulia ﷺ** (6 episode): nama-namanya, leluhurnya, dan nasabnya
   sampai 'Adnan.
2. **Kelahirannya ﷺ** (7 episode): harinya, Tahun Gajah, kedua orang tuanya, cahaya,
   namanya, tanda-tanda malam itu.
3. **Penyusuan dan masa kecilnya ﷺ** (9 episode): Halimah, pembelahan dada, wafatnya
   ibunya, kakeknya, pamannya, rahib Bahira.
4. **Masa mudanya ﷺ** (9 episode): perang al-Fijar, perjanjian al-Fudhul, pernikahannya
   dengan Khadijah, pembangunan kembali Ka'bah.
5. **Kabar gembira tentang kedatangannya ﷺ** (16 episode): para nabi, para rahib dan rabi,
   Salman al-Farisi, Saif bin Dzi Yazan, suara-suara jin.
6. **Permulaan wahyu** (11 episode): gua Hira', Khadijah dan Waraqah, terputusnya wahyu,
   cara wahyu datang, salat pertama.
7. **Orang-orang pertama yang masuk Islam** (14 episode): 'Ali, Abu Bakar, Bilal, Ibnu Mas'ud,
   Hamzah, Abu Dzar, dan lainnya.
8. **Dakwah terang-terangan** (11 episode): bukit ash-Shafa, Abu Lahab dan Abu Jahal,
   perlindungan Abu Thalib.
9. **Ujian kaum yang lemah** (10 episode): tawaran Quraisy, tiga pertanyaan, Bilal,
   keluarga Yasir, Khabbab.
10. **Perdebatan dengan kaum musyrik** (7 episode): al-Walid dan 'Utbah di hadapan Al-Qur'an,
    tiga malam mendengarkan, pengakuan Abu Jahal.
11. **Hijrah ke Habasyah** (10 episode): keberangkatan, Ja'far di hadapan Najasyi, kisah Najasyi
    dan wafatnya.
12. **'Umar masuk Islam** (6 episode): di rumah saudarinya, di dekat Ka'bah, pengumuman kepada
    Quraisy.
13. **Piagam dan lembah** (9 episode): surat kepada Najasyi, pemboikotan, rayap, para pengejek.
14. **Pembatalan piagam** (8 episode): kembali dari Habasyah, Abu Bakar dan Ibnu ad-Dughunnah,
    piagam dirobek.
15. **Ath-Thufail, para pengejek, dan tahun kelaparan** (10 episode): ath-Thufail dan Daus,
    Rukanah, akhir para pengejek, taruhan tentang Romawi.
16. **Isra dan Mikraj** (10 episode): Buraq, Baitulmaqdis, langit, salat lima waktu,
    pemberitahuan kepada Quraisy.
17. **Terbelahnya bulan** (4 episode): riwayat para sahabat, para musafir yang ditanya.
18. **Wafatnya Abu Thalib dan Khadijah** (7 episode): kata-kata terakhir Abu Thalib,
    pemakamannya, kenangan tentang Khadijah.
19. **'Aisyah, Saudah, dan perjalanan ke Thaif** (8 episode): dua pernikahan, penolakan Tsaqif,
    'Addas, malaikat gunung, perlindungan al-Muth'im.
20. **Seruan kepada kabilah-kabilah** (7 episode): musim haji, penolakan, Abu Bakar dan ahli nasab
    muda, Bani Syaiban, penyesalan Maisarah.
21. **Kaum Anshar yang pertama** (8 episode): Suwaid dan Iyas, enam orang Khazraj, al-'Aqabah
    pertama, Mush'ab di Madinah, keislaman Usaid dan Sa'd bin Mu'adz, kebimbangan Abu Qais.
22. **Baiat al-'Aqabah yang kedua** (9 episode): kiblat al-Bara', malam di lembah, dua belas naqib,
    penangkapan Sa'd bin 'Ubadah, berhala 'Amr bin al-Jamuh.
23. **Permulaan hijrah** (7 episode): Ummu Salamah, rumah Bani Jahsy, 'Umar dan 'Ayyasy, Shuhaib,
    pertemuan di Dar an-Nadwah, malam persekongkolan.
24. **Gua Tsur** (6 episode): Abu Bakar menemani Nabi ﷺ, Asma', sarang laba-laba,
    "dua orang yang Allah menjadi ketiganya".
25. **Perjalanan menuju Madinah** (7 episode): Suraqah, penantian di Harrah, naungan batu besar, Ummu
    Ma'bad dan gambarannya tentang Nabi ﷺ, para gembala.
26. **Memasuki Madinah** (8 episode): penantian kaum Anshar, "Telah terbit purnama atas kami", Quba',
    unta yang diperintah, rumah Abu Ayyub, keutamaan kaum Anshar dan Madinah.
27. **Awal tahun pertama** (8 episode): penanggalan hijriah, masjid Quba', Islamnya 'Abdullah bin Salam,
    Huyai bin Akhthab, khutbah-khutbah pertama.
28. **Masjid Nabi ﷺ** (8 episode): tanahnya, bata 'Ammar, batang yang merintih, kediaman,
    kedatangan keluarga, demam Madinah.
29. **Piagam, persaudaraan, dan azan** (8 episode): piagam Madinah, bersaudara berdua-dua, kemurahan kaum
    Anshar, kelahiran Ibnu az-Zubair, azan, ekspedisi-ekspedisi pertama.
30. **Tahun kedua, peperangan-peperangan pertama** (9 episode): Mukhairiq, orang-orang munafik Madinah,
    al-Abwa', Hamzah di tepi laut, Buwath, al-'Usyairah, Badar yang pertama.
31. **Bulan haram, kiblat, dan puasa** (8 episode): surat 'Abdullah bin Jahsy, pemindahan kiblat,
    puasa Ramadan, Id yang pertama.
32. **Perjalanan ke Badar** (13 episode): kafilah Abu Sufyan, mimpi 'Atikah, musyawarah dengan kaum Anshar,
    hujan, pendapat al-Hubab.
33. **Badar, barisan dan doa** (10 episode): pondok, 'Utbah dan Abu Jahl, Sawad, duel,
    para malaikat, 'Umair bin al-Humam.
34. **Badar, pertempuran dan malaikat** (9 episode): kisah 'Ali, "Majulah, Haizum!", Iblis dan Suraqah,
    segenggam kerikil, mereka yang tidak boleh dibunuh.
35. **Badar, terbunuhnya Abu Jahl dan para pemuka** (10 episode): Abu al-Bakhtari, Umayyah dan Bilal, dua pemuda Anshar,
    Ibnu Mas'ud, tongkat 'Ukkasyah, mata Qatadah.
36. **Sumur Badar dan para tawanan** (9 episode): "Wahai penghuni sumur", kesedihan Abu Hudzaifah,
    musyawarah tentang tawanan, tebusan al-'Abbas, kisah Qubats.
37. **Rampasan dan kembali ke Madinah** (11 episode): pembagian rampasan, Zaid membawa kabar gembira,
    an-Nadhr dan 'Uqbah, "Berbuat baiklah kepada mereka", kegembiraan an-Najasyi, akhir Abu Lahab.
38. **Tebusan para tawanan** (8 episode): Suhail sang orator, Abu al-'Ash dan kalung Khadijah,
    penyair yang diampuni, persekongkolan dan keislaman 'Umair bin Wahb.
39. **Orang-orang Badar dan keutamaan mereka** (8 episode): nama dan jumlah mereka, empat belas syuhada,
    tawanan yang mengajarkan tulisan, Haritsah di al-Firdaus.
40. **Hijrah Zainab dan syair-syair Badar** (6 episode): keluar dari Makkah, cincin yang dititipkan kepada penggembala,
    keislaman Abu al-'Ash.
41. **Akhir tahun 2** (5 episode): perang Sawiq, kedua unta 'Ali, pernikahan 'Ali dan Fathimah.
42. **Awal tahun 3** (9 episode): Dzu Amarr, Bani Qainuqa', pasukan Zaid, Ka'b bin al-Asyraf.
43. **Keberangkatan ke Uhud** (8 episode): mimpi Nabi ﷺ, musyawarah, para pemanah, pedang Abu Dujanah.
44. **Hamzah, Mush'ab dan Hanzhalah** (5 episode): terbunuhnya Hamzah, keislaman Wahsyi, panji, yang dimandikan malaikat.
45. **Kemunduran di Uhud** (7 episode): para pemanah meninggalkan pos, luka-luka, Abu Sufyan dan 'Umar, Thalhah, Sa'd.
46. **Cobaan di Uhud** (8 episode): Abu 'Ubaidah, Anas bin an-Nadhr, akhir Ubay bin Khalaf, Ummu 'Umarah.
47. **Akhir hari Uhud** (9 episode): Quzman, al-Ushairim, 'Amr bin al-Jamuh, doa, Sa'd bin ar-Rabi'.
48. **Para syuhada Uhud** (8 episode): shalat, Shafiyyah, penguburan, ayah Jabir, burung-burung hijau.
49. **Kembali ke Madinah dan Hamra' al-Asad** (7 episode): Hamnah, tangisan atas Hamzah, para terluka yang berangkat lagi, Ma'bad.
50. **Syair-syair Uhud dan akhir tahun ke-3** (6 episode): Hassan, Ka'b bin Malik, 'Abdullah bin Rawahah, Shafiyyah.
51. **Tahun ke-4: Abu Salamah dan ar-Raji'** (8 episode): 'Ashim dilindungi tawon, Zaid bin ad-Datsinah, dua rakaat Khubaib.
52. **'Amr bin Umayyah dan Bi'r Ma'unah** (7 episode): orang Badui dengan belati, tujuh puluh qari, 'Amir bin Fuhairah.
53. **Bani an-Nadhir** (6 episode): batu besar, pengepungan, surah al-Hasyr, 'Amr bin Su'da.
54. **Bani Lihyan dan Dzatur Riqa'** (5 episode): shalat khauf, Ghaurats, dua penjaga, unta Jabir.
55. **Badar al-Mau'id dan akhir tahun ke-4** (3 episode): Abu Sufyan tidak datang, kelahiran al-Husain, Ummu Salamah.
56. **Khandaq, penggalian** (7 episode): Daumatul Jandal, persekutuan, nyanyian, hidangan Jabir, batu besar dan tiga kilatan.
57. **Pengepungan Khandaq dan kekalahan al-Ahzab** (10 episode): Bani Quraizhah melanggar perjanjian, 'Ali dan 'Amr, Nu'aim, Hudzaifah.
58. **Bani Quraizhah** (5 episode): perintah Jibril, pengepungan, tobat Abu Lubabah, keputusan Sa'd.
59. **Wafatnya Sa'd bin Mu'adz** (3 episode): kesyahidan, 'Arasy yang berguncang, syair duka.
60. **Syair Khandaq dan Quraizhah** (4 episode): Dhirar, Ka'b bin Malik, Hassan bin Tsabit.
61. **Abu Rafi' dan Khalid bin Sufyan** (3 episode): dua misi, tongkat 'Abdullah bin Unais.
62. **'Amr di sisi Najasyi, pernikahan Ummu Habibah** (3 episode): keislaman 'Amr bin al-'Ash, Najasyi melangsungkan pernikahan.
63. **Pernikahan Zainab binti Jahsy dan hijab** (3 episode): Zaid dan Zainab, turunnya hijab, keutamaan Zainab.
64. **Awal tahun 6 dan Dzu Qarad** (4 episode): Bani Lihyan, Salamah bin al-Akwa', syair.
65. **Perang Bani al-Mushthaliq** (4 episode): al-Muraisi', ucapan Ibnu Ubay dan putranya, Juwairiyah.
66. **Berita bohong tentang 'Aisyah** (4 episode): kalung, desas-desus, kebersihannya, Hassan dan Shafwan.
67. **Al-Hudaibiyah** (8 episode): keberangkatan, unta betina, para utusan, baiat di bawah pohon, perjanjian, Abu Jandal, kemenangan, orang-orang pohon.
68. **Al-Hudaibiyah menurut al-Bukhari dan akhir tahun 6** (7 episode): 'Urwah, dokumen, Ummu Salamah, Abu Bashir, surah al-Fath, pasukan-pasukan, surat kepada para raja.
69. **Khaibar: penaklukan** (7 episode): keberangkatan, nyanyian 'Amir, kedatangan saat fajar, panji, 'Ali dan Marhab, para pejuang.
70. **Khaibar: Shafiyyah, benteng-benteng dan pembagian** (8 episode): larangan-larangan, kelaparan, pernikahan dengan Shafiyyah, perjanjian, Ibnu Rawahah, bagian-bagian, Fadak dan warisan.
71. **Khaibar: Ja'far, kambing beracun dan kepulangan** (8 episode): para wanita, orang-orang kapal, Aban, Bisyr, Abu Ayyub, tidur sebelum fajar, para syuhada.
72. **Al-Hajjaj bin 'Ilath, Wadi al-Qura dan pasukan-pasukan** (8 episode): siasat di Makkah, Taima', penduduk Khaibar setelah penaklukan, Usamah, pengintai al-Kadid, Abu Hadrad, Muhallim, api.
73. **Umrah qadha** (9 episode): nama-namanya, jalan cepat, syair Ibnu Rawahah, tiga malam di Makkah, senjata yang ditinggalkan di Ya'jaj, Maimunah, putri Hamzah, akhir tahun tujuh.
74. **Keislaman 'Amr bin al-'Ash dan Khalid bin al-Walid** (5 episode): 'Amr di hadapan Najasyi, jalan ke Madinah, surat dan mimpi Khalid, baiatnya, Syuja' dan Ka'b.
75. **Perang Mu'tah** (12 episode): tiga pemimpin, Ma'an, pertempuran, Khalid, penuturan Nabi ﷺ di atas mimbar, kepulangan, anak-anak yatim Ja'far.
76. **Para pemimpin dan syuhada Mu'tah** (10 episode): Zaid, Ja'far, 'Abdullah bin Rawahah, para syuhada, syair Hassan dan Ka'b.
77. **Surat-surat Rasulullah ﷺ kepada para raja** (14 episode): Heraklius dan Abu Sufyan, Kisra, Badzam, al-Muqauqis.
78. **Dzatus Salasil dan tepi laut** (7 episode): 'Amr dan Abu 'Ubaidah, malam yang dingin, pasukan khabath, wafatnya Najasyi.
79. **Penaklukan: perjanjian yang dilanggar** (7 episode): malam al-Watir, Abu Sufyan di Madinah, surat Hathib.
80. **Perjalanan menuju Makkah** (7 episode): puasa di jalan, sepupu yang dimaafkan, keislaman Abu Sufyan, barisan suku-suku.
81. **Masuk ke Makkah** (6 episode): kepala yang tertunduk, ayah Abu Bakar, panji Sa'd, al-Khandamah, mereka yang diberi ampun, Ummu Hani'.
82. **Ka'bah dan pengampunan** (8 episode): "Pergilah, kalian bebas", berhala-berhala, azan Bilal, kota yang suci, kaum Anshar, Fadhalah dan Shafwan, Ibnu az-Ziba'ra.
83. **Khalid dan Bani Jadzimah** (6 episode): syair Hassan, berhala 'Abbas bin Mirdas, Nabi ﷺ berlepas diri, Ibnu 'Umar dan tawanannya, Hubaisy, al-'Uzza.
84. **Tinggal di Makkah dan baiat** (6 episode): lamanya tinggal, putusan-putusan, baiat dan Hindun, tidak ada hijrah setelah Penaklukan, surah pertolongan, imam cilik.
85. **Perjalanan ke Hunain** (5 episode): Hawazin berkumpul, pendapat Duraid yang tua, baju-baju besi Shafwan, pohon tempat menggantung senjata, penjaga malam.
86. **Pertempuran Hunain** (9 episode): penyergapan, Ummu Sulaim, "Aku Nabi, tidak dusta", Abu Qatadah, seruan al-'Abbas, segenggam tanah, Syaibah, Tsaqif, setelah kekalahan.
87. **Ekspedisi Authas** (5 episode): kematian Duraid, Abu 'Amir dan sepuluh bersaudara, doa Nabi ﷺ, para syuhada, syair-syair 'Abbas bin Mirdas.
88. **Pengepungan Thaif** (8 episode): gerbang yang ditutup, kubur Abu Righal, pengepungan, budak-budak yang dimerdekakan, manjaniq, keberangkatan, para syuhada, Shakhr al-Ahmasi.
89. **Pembagian ganimah Hawazin** (7 episode): utusan, jubah, delapan puluh domba untuk satu pukulan, keluhan dan air mata kaum Anshar, 'Abbas bin Mirdas, pemberian-pemberian.
90. **Di al-Ji'ranah** (4 episode): Malik bin 'Auf, orang yang menentang pembagian, asy-Syaima', an-Nudhair.
91. **Umrah al-Ji'ranah dan Ka'b bin Zuhair** (10 episode): umrah di malam hari, lelaki yang berwewangian, 'Attab di Makkah, surat Bujair, Ka'b di Madinah, "Su'ad telah pergi", selimut, pujian bagi kaum Anshar, tahun delapan, Dzul Khalashah.
92. **Perang Tabuk: dari Madinah ke Tabuk** (13 episode): perintah berangkat, persiapan, 'Utsman, orang-orang yang menangis, Abu Musa, keberangkatan, Abu Khaitsamah, Abu Dzar, kehausan, bekal, al-Hijr, angin, mata air.
93. **Tinggal di Tabuk dan perjalanan pulang** (9 episode): khutbah di dekat pohon kurma, shalat atas orang yang jauh, utusan Heraklius, Ailah, Ukaidir, air Wadi al-Musyaqqaq, Dzul Bijadain, Abu Ruhm, makar di jalan bukit.
94. **Masjid Dhirar dan Ka'b bin Malik** (8 episode): masjid yang dibakar, tiba di Madinah, lima puluh malam Ka'b dan tobatnya, Abu Lubabah dan tiang-tiang masjid, syair al-'Abbas.
95. **Utusan Tsaqif dan penghancuran al-Lat** (8 episode): kesyahidan 'Urwah bin Mas'ud, "tidak ada kebaikan dalam agama tanpa shalat", 'Utsman bin Abil 'Ash, al-Mughirah dan beliung, surat untuk Tsaqif.
96. **Wafatnya Ibnu Ubay dan haji Abu Bakar** (6 episode): shalat atas Ibnu Ubay, hari-hari Anshar oleh Hassan, surah Bara'ah, para penyeru di Mina, peristiwa tahun kesembilan.
97. **Para utusan: Muzainah, Tamim dan 'Abdul Qais** (8 episode): tahun para utusan, orator dan penyair Tamim, "pada kefasihan ada sihir", al-Asyajj, al-Jarud.
98. **Tsumamah, Musailimah dan utusan Najran** (9 episode): Tsumamah diikat di masjid, mimpi dua gelang, surat Musailimah, uskup Najran, saling melaknat yang dihindari.
99. **'Amir bin ath-Thufail, Arbad dan Dhimam** (6 episode): persekongkolan 'Amir dan Arbad, tangan yang kaku di atas pedang, petir, pertanyaan Dhimam bin Tsa'labah.
100. **Zaid al-Khail dan 'Adi bin Hatim** (7 episode): pelarian 'Adi ke Syam, putri Hatim, bantal kulit, separuh kurma, perempuan pengelana dari al-Hirah.
101. **Daus, kaum Asy'ari, Murad, Zubaid dan Kindah** (6 episode): "Ya Allah, berilah petunjuk kepada Daus", "iman itu Yaman", janji yang ditepati Abu Bakar, Farwah bin Musaik, 'Amr bin Ma'dikarib, al-Asy'ats.
102. **Surat-surat ke Yaman, Jarir dan Wa'il bin Hujr** (7 episode): al-A'sya dari Bani Mazin, penduduk Jurasy, surat kepada raja-raja Himyar, surat 'Amr bin Hazm, Jarir bin 'Abdullah.
103. **Laqith, Ziyad ash-Shuda'i dan Tamim ad-Dari** (8 episode): lima kunci kegaiban, sumur Shuda', perempuan tua dari Tamim, Thariq dan unta merah, Farwah al-Judzami, al-Jassasah.
104. **Delegasi-delegasi terakhir, dari Asad hingga serigala** (11 episode): Asad, 'Abs, Fazarah dan hujan, Muharib, Kilab, 'Uqail, Sulaim, Hilal, Taghlib, Khaulan, dua puluh perkara al-Azd, utusan binatang buas, jin.
105. **Tahun 10: Khalid, Abu Musa dan Mu'adz ke Yaman** (8 episode): Bani al-Harits bin Ka'b, "permudahlah", perpisahan dengan Mu'adz dan wasiat-wasiat kepadanya, zakat sapi, utangnya, sang hakim.
106. **'Ali di Yaman** (6 episode): Buraidah, keislaman Hamdan, unta sedekah, emas yang dibagi, hakim muda, lubang perangkap singa.
107. **Haji wada': keberangkatan** (8 episode): nama-nama haji ini, empat umrah, keberangkatan dari Madinah, pelana usang, unta yang hilang, lembah al-'Aqiq, wewangian, hewan hadyu.
108. **Haji wada': memasuki ihram** (8 episode): tempat talbiyah, tunggangan yang tegak, ifrad, tamattu' atau qiran, kesaksian Anas, Hafshah dan 'Aisyah, penggabungan riwayat-riwayat.
109. **Haji wada': talbiyah dan kisah Jabir** (10 episode): kata-kata talbiyah, kisah panjang Jabir, Shafa dan Marwah, Fathimah dan hewan hadyu, khotbah 'Arafah, dari 'Arafah ke Zamzam, memasuki Makkah.
110. **Haji wada': tawaf dan sai** (7 episode): 'Umar dan Hajar Aswad, Rukun Yamani, lari kecil, berjalan kaki atau berkendara, Shafa dan Marwah, kerumunan orang, air mata 'Aisyah.
111. **Haji wada': dari al-Abthah ke 'Arafah** (10 episode): bertahalul, 'Ali tiba dari Yaman, kemah merah, menuju Mina, khotbah, wukuf, semangkuk susu, doa yang paling utama, ampunan dan ayat pada petang itu.
112. **Haji wada': malam Muzdalifah** (7 episode): "Tenanglah, tenanglah!", "Salat ada di depanmu", kebajikan bukan dengan tergesa-gesa, salat di Jam', yang lemah berangkat di malam hari, sebelum matahari terbit, lembah Muhassir.
113. **Haji wada': hari kurban** (8 episode): tujuh kerikil kecil, "Ambillah manasik kalian", hewan hadyu, kepala yang dicukur, wewangian, hari yang panjang, air Zamzam, kembali ke Mina.
114. **Haji wada': hari-hari Mina dan perpisahan dengan Baitullah** (11 episode): "Hari apakah ini?", khotbah-khotbah Mina, "Hendaklah yang hadir menyampaikan kepada yang tidak hadir", ketiga jumrah, surah pertolongan, singgah di al-Muhashshab, tawaf wada', keberangkatan dari Makkah.
115. **Ghadir Khum** (5 episode): keluhan terhadap 'Ali, khotbah di jalan pulang, "Siapa yang aku adalah maulanya", para saksi di Kufah, yang pasti dan yang tertolak.
116. **Tahun kesebelas: hitungan peperangan dan pengiriman pasukan** (7 episode): tahun dibuka di Madinah, dua puluh tujuh peperangan, tiga puluh delapan pasukan, "Apakah engkau membelah hatinya?", serban 'Abdurrahman, pasukan Usamah.
117. **Tanda-tanda yang mengisyaratkan dan awal sakitnya** (9 episode): "Sungguh engkau akan mati", malam di Baqi', "Aduh, kepalaku!", rumah 'Aisyah, hari Kamis, tulisan itu, khotbah terakhir, pintu Abu Bakar, "Inilah punggungku".
118. **Abu Bakar mengimami salat** (6 episode): "Di mana Abu Bakar?", perempuan-perempuan Yusuf, "Apakah orang-orang sudah salat?", siapa salat di belakang siapa, tirai yang tersingkap, pandangan terakhir.
119. **Saat-saat terakhir dan wafatnya Nabi ﷺ** (8 episode): demam, wasiat salat, siwak, "ar-Rafiq al-A'la", 'Umar tidak dapat memercayainya, Abu Bakar di sisinya, "Allah hidup dan tidak mati".
120. **Baiat kepada Abu Bakar dan hari Saqifah** (9 episode): antara wafat dan pemakaman, 'Umar bercerita, "seorang amir dari kami", "Aku bukan yang terbaik di antara kalian", 'Ali dan az-Zubair, persoalan wasiat.
121. **Waktu wafatnya, usianya, pemandiannya dan kafannya** (5 episode): hari Senin di bulan Rabiul Awal, enam puluh tiga tahun, dimandikan dengan gamisnya, air sumur Ghars, tiga kain putih.
122. **Salat jenazahnya, pemakamannya dan duka cita** (9 episode): rombongan demi rombongan tanpa imam, dimakamkan di tempat beliau diwafatkan, mimpi 'Aisyah, cincin al-Mughirah, kuburnya, air mata Ummu Aiman.
123. **Takziah, syair duka dan apa yang beliau tinggalkan** (6 episode): "Pada Allah ada penghiburan", Suhail di Makkah, syair duka Hassan, tidak dinar tidak dirham, pengendara di bawah pohon.
124. **"Kami tidak diwarisi"** (4 episode): sedekah dan bukan warisan, Fadak, 'Ali memperbarui baiatnya, 'Umar meminta kesaksian para sahabat, Abu Bakar menjenguk Fathimah.
125. **Istri-istri beliau, Ummahatul Mukminin** (8 episode): Khadijah dan putri-putrinya, sembilan istri yang beliau tinggalkan, urutan pernikahan beliau, Mariyah dan Raihanah.
126. **Anak-anak beliau** (4 episode): jumlah dan urutan mereka, keempat putrinya, putranya Ibrahim, "mata berlinang dan hati bersedih".
127. **Para maula beliau** (9 episode): Usamah dan Zaid, Abu Rafi', Tsauban, Safinah dan singa, Salman, Syuqran, Abu Bakrah, Abu Muwaihibah.
128. **Para budak perempuan beliau** (4 episode): Ummu Aiman "ibuku setelah ibuku", Khulaisah, Razinah, Salma, Syirin, Maimunah, Ummu 'Ayyasy.
129. **Para pelayan beliau dari kalangan sahabat** (6 episode): Anas bin Malik, Bilal, Dzu Mikhmar, Rabi'ah bin Ka'b, Ibnu Mas'ud, 'Uqbah, Qais, al-Mughirah, al-Miqdad dan susu yang berkah.
130. **Para penulis dan orang kepercayaan beliau** (10 episode): Ubay bin Ka'b, Khalid bin al-Walid, az-Zubair, Zaid bin Tsabit, 'Amir bin Fuhairah, empat khalifah, Mu'awiyah, cincin, jumlah sahabat.
131. **Benda milik beliau: cincin, senjata, dan tunggangan** (7 episode): cincin, pedang Dzu al-Faqar, sandal, cawan, celak, mantel, kuda, bagal, dan keledai.
132. **Syamail: ketampanan beliau yang gemilang** (9 episode): wajah, warna kulit, 'Ali dan rabi Yahudi, mata, cara berjalan, rambut.
133. **Syamail: tubuh, keharuman, dan cap kenabian** (6 episode): tangan, perawakan, keharuman, Ummu Sulaim, cap kenabian.
134. **Syamail: digambarkan 'Ali, Ummu Ma'bad, dan Hind** (7 episode): tiga gambaran panjang, tutur kata, kehidupan di rumah, majelis, al-Hasan dan al-Husain.
135. **Syamail: akhlak beliau** (8 episode): "Akhlaknya adalah Al-Qur'an", pemaafan, keberanian, Anas, Abu 'Umair, kerendahan hati, ucapan, senyuman.
136. **Syamail: kedermawanan, kerendahan hati dan gurauan beliau** (6 episode): angin yang diembuskan, harta dari al-Bahrain, pekerjaan di rumah, lembaran Sahl, anak unta betina, Zahir.
137. **Syamail: kezuhudan beliau** (11 episode): hamba dan nabi, tikar, pengendara dan pohon, roti jelai, dua yang hitam, alas tidur, tujuh dinar, Bilal dan utang-utang, duduk bersama kaum lemah.
138. **Syamail: ibadah, keberanian dan kitab-kitab terdahulu** (10 episode): hamba yang bersyukur, air mata, Badar dan Hunain, gambarannya dalam Taurat, umat Ahmad, gambar para nabi, salam Zaid bin 'Amr.
139. **Bukti-bukti Kenabian: Al-Qur'an dan riwayat hidupnya** (9 episode): tantangan, Nabi yang ummi, kisah masa lalu, tanda-tanda di segala ufuk, "wahyu", Ibnu Taimiyah tentang riwayat hidup, syariat, umat dan kejujuran beliau.
140. **Bukti-bukti Kenabian: terbelahnya bulan dan hadis matahari** (11 episode): para sahabat yang melihatnya, mengapa tidak diketahui di seluruh bumi, dan hadis kembalinya matahari yang diteliti jalur demi jalur dan dinilai palsu.
141. **Bukti-bukti Kenabian: doa meminta hujan** (8 episode): bait Abu Thalib, "di sekitar kami, bukan di atas kami", orang badui dan orang Kinanah, Bani Fazarah, Abu Lubabah, Tabuk, al-'Abbas.
142. **Bukti-bukti Kenabian: air yang dilipatgandakan** (9 episode): air yang memancar dari bawah jari-jarinya, sumur al-Hudaibiyah, dua pohon, mangkuk Jabir, perempuan dengan dua kantong air, Abu Qatadah dan wadahnya, tujuh kerikil.
143. **Bukti-bukti Kenabian: susu, minyak samin dan jamuan Abu Thalhah** (11 episode): Abu Hurairah dan Ahlus Shuffah, gembala muda Ibnu Mas'ud, kantong Ummu Sulaim, "makanlah dan jangan menakar", roti Anas, kambing Jabir, pernikahan Zainab.
144. **Bukti-bukti Kenabian: jamuan yang diberkahi dan bekal perjalanan** (9 episode): jamuan Abu Ayyub, mangkuk Fathimah, pinggan ash-Shiddiq, seratus tiga puluh orang dan hati kambing, sisa bekal di Tabuk, kurma Khandaq.
145. **Bukti-bukti Kenabian: kurma Jabir, kantong Abu Hurairah dan lengan kambing** (10 episode): utang ayah Jabir, tujuh butir kurma al-'Irbadh, jelai yang ditakar, gilingan yang berputar sendiri, tamu-tamu Nabi ﷺ, kamar 'Umar.
146. **Bukti-bukti Kenabian: pohon-pohon yang patuh dan batang kurma yang merintih** (11 episode): dua pohon di lembah, tandan yang turun dari pohon kurma, pohon yang bersaksi, sembilan hadis tentang batang kurma.
147. **Bukti-bukti Kenabian: kerikil yang bertasbih dan unta yang mengadu** (11 episode): kerikil di telapak tangan, batu yang memberi salam, unta-unta yang bersujud, perjalanan Ya'la, unta yang meminta perlindungan.
148. **Bukti-bukti Kenabian: serigala, singa dan kijang** (7 episode): serigala yang berbicara kepada penggembala, utusan para serigala, singa Safinah, kijang yang kembali.
149. **Bukti-bukti Kenabian: biawak, burung dan tongkat yang bercahaya** (5 episode): orang badui dan biawak, burung yang kehilangan anaknya, tongkat yang menerangi, Tamim ad-Dari dan api.
150. **Bukti-bukti Kenabian: karamah para wali dan perkataan orang mati** (8 episode): keledai yang dihidupkan, ibu yang berdoa kepada Allah, al-'Ala' dan laut, Zaid bin Kharijah, bayi yang menjawab.
151. **Bukti-bukti Kenabian: kesembuhan dan tunggangan yang diberkahi** (6 episode): wanita yang memilih surga, demam yang meminta izin, orang buta, mata dan tunggangan.
152. **Bukti-bukti Kenabian: doa-doa yang dikabulkan** (9 episode): Ibnu 'Abbas, Anas, ibu Abu Hurairah, Sa'd, suami istri yang didamaikan, penyair, orang yang ditolak bumi.
153. **Bukti-bukti Kenabian: pertanyaan Ahli Kitab** (11 episode): ruh, sang rabi, empat pertanyaan, anak muda yang sakit, kabar gembira dalam kitab-kitab terdahulu, Wabishah.
154. **Bukti-bukti Kenabian: apa yang beliau kabarkan dan terjadi** (9 episode): kabar-kabar al-Qur'an, Badar, bangsa Romawi, lembaran yang dimakan rayap, Sa'd dan Umayyah, 'Adi dan al-Hirah, Tsabit bin Qais.
155. **Bukti-bukti Kenabian: masa depan umat dan para khalifah** (10 episode): Hudzaifah dan keburukan yang akan datang, negeri-negeri yang dibuka, gelang-gelang Kisra, Ibnu Hawalah, kekhalifahan tiga puluh tahun, Abu Bakar, 'Umar dan 'Utsman, 'Ukasyah, Fathimah.
156. **Bukti-bukti Kenabian: 'Umar, 'Utsman dan pintu fitnah** (8 episode): tangan yang terpanjang, Uwais, Ummu Waraqah, wabah 'Amwas, sumur Aris, batu gilingan Islam, Abu Dzarr.
157. **Bukti-bukti Kenabian: fitnah-fitnah dan 'Ali bin Abi Thalib** (8 episode): pedang kayu, al-Hau'ab, 'Ali dan az-Zubair, 'Ammar, Khawarij, pembunuhan 'Ali.
158. **Bukti-bukti Kenabian: al-Hasan, laut dan bangsa Turk** (8 episode): perdamaian al-Hasan, Syam, Ummu Haram, India, bangsa Turk, 'Abdullah bin Salam, Hujr.
159. **Bukti-bukti Kenabian: al-Husain, al-Harrah dan al-Hajjaj** (8 episode): tanah merah, Karbala', al-Harrah, Ibnu 'Abbas, tiga puluh pendusta, al-Hajjaj.
160. **Bukti-bukti Kenabian: Bani Umayyah dan Bani al-'Abbas** (7 episode): 'Umar bin 'Abdul 'Aziz, jin Surraq, "seratus tahun lagi", seribu bulan, panji-panji hitam.
161. **Bukti-bukti Kenabian: dua belas khalifah dan api Hijaz** (7 episode): Baghdad, Malik dan asy-Syafi'i, generasi terbaik, setengah hari, pembaruan setiap abad.
162. **Bukti-bukti Kenabian: dibandingkan dengan Nuh, Hud dan Shalih** (12 episode): al-Qur'an yang kekal, berjalan di atas air, malaikat gunung, air rahmat, angin timur.
163. **Bukti-bukti Kenabian: dibandingkan dengan Ibrahim** (11 episode): api yang tidak membakar, kekasih karib dan yang dicintai, tabir-tabir, berhala-berhala, Isra.
164. **Bukti-bukti Kenabian: dibandingkan dengan Musa, dan matahari yang ditahan** (15 episode): sembilan tanda, batang kurma yang merintih, bulan yang terbelah, air dari jemari, matahari yang ditahan.
165. **Bukti-bukti Kenabian: dibandingkan dengan Idris, Dawud dan Sulaiman** (11 episode): sebutan yang ditinggikan, pujian para nabi, besi yang lunak, angin, 'ifrit, bahasa burung.
166. **Bukti-bukti Kenabian: dibandingkan dengan 'Isa** (17 episode): paha depan yang berbicara, mata Qatadah, orang buta yang sembuh, Hidangan, kezuhudan, syair ash-Sharshari.

Bagian-bagian sekunder yang panjang (rantai sanad, riwayat paralel, pembahasan para
ulama) tetap di tempatnya, dilipat dan diterjemahkan. Tiga bagian yang peka, dalam dua
episode (bab 3 dan 103), dibiarkan dalam bahasa Arab saja, di bawah "Pendalaman".

> ⚠️ Terjemahan dan pertanyaannya masih **draf** buatan AI yang perlu diperiksa
> oleh guru.

```yaml
type: custom:halaqa-sira-card
language: id # opsi yang sama dengan kartu Anbiya
```

## 17. Pertanyaan umum

**Kartu menampilkan « Anda belum menjadi pembaca Halaqa ».**
Tambahkan perangkat modul tersebut untuk pengguna ini (§ 2), atau pilih
pembaca di editor kartu.

**Aksi gagal dengan « Tidak ada pembaca Halaqa untuk pengguna ini ».**
Dalam otomasi, aksi tidak punya pengguna: tambahkan `device_id`.

**Kartu tidak ditemukan.**
Kartu ada di tab **Berdasarkan kartu** pada pemilih kartu. Bersihkan cache
browser setelah pembaruan.

**Dengan rencana per hizb, « Halaman berikutnya » tetap di halaman yang sudah dibaca.**
Ini disengaja: hizb berikutnya dimulai di tengah halaman itu. Bacalah mulai
dari tanda « Hizb », lalu lanjutkan.

**Di mana data saya?**
Di `.storage/halaqa` Home Assistant, per pengguna: termasuk dalam cadangan
(backup).

---

Sumber data dan lisensi: lihat [README](../../README.md#data-sources).
Ada masalah atau ide? [Buka issue](https://github.com/lunarok/ha-halaqa/issues).
