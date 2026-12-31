/**
 * ============================================================
 * KONFIGURASI WEBSITE ULANG TAHUN — EARLY RISMA DEVI (20TH)
 * ============================================================
 * Semua nama, tanggal, pesan, dan opsi Preview Hari H ada di sini.
 */

window.BIRTHDAY_CONFIG = {
  // Identitas penerima & pengirim
  recipientName: "Early Risma Devi",
  recipientNickname: "Er",
  recipientShortName: "Early",
  senderName: "someone",

  // Tanggal lahir asli: 1 Januari 2007 -> 1 Januari 2027 (20 tahun!)
  birthDay: 1,
  birthMonth: 1, // Januari
  birthYear: 2007,

  // Tampilkan sakelar "Preview Hari H (ON/OFF)" di dalam menu Birthday & Gift
  showPreviewToggle: true,
  defaultPreviewHariH: false, // Bisa langsung di-ON/OFF sendiri di menu Birthday!

  // Pesan lucu saat ilustrasi Bubu & Dudu di-tap / dicubit
  cuteBearQuotes: [
    "HBD Er yang ke-20!! 🎂✨",
    "Dudu ikut seneng hari ini! 🐻💛",
    "Jangan lupa make a wish ya, Er~ 🌸",
    "Semangat kuliahnya yaa Early! 📚✨",
    "Sehat selalu & bahagia terus 💗",
    "Bubu bawa kado spesial buat kamu! 🎁",
    "Yay! Level 20 unlocked!! 🎉🎀",
    "Jaga diri baik-baik ya, Er 🌷",
  ],

  // Teks lucu saat balon pastel di-pop
  balloonPopTexts: [
    "HBD 20th Er! 🎂",
    "Sehat selalu 💗",
    "Semangat kuliah! ✨",
    "Bahagia terus! 🌸",
    "Pop! 🎉",
    "Happy 20! 🎀",
  ],

  // Halaman 1: Menu Birthday (Home)
  home: {
    topLabel: "Untuk kamu yang berulang tahun ke-20,",
    headline: "Happy 20th Birthday, Er!",
    quote:
      "Happy birthday, selamat atas umur kamu yang 20 tahun, Er. Nggak terasa sekarang kamu sudah sampai di usia ini. Semoga di umur yang baru, banyak hal baik datang menghampirimu dan segala urusan serta kuliahmu dilancarkan.",
    ctaLabel: "Buka Hadiah Spesial",
  },

  // Halaman 2: Kotak Hadiah Terkunci Hari H
  gift: {
    prompt: "Klik untuk membuka hadiah spesial!",
    lockedSubtitle: "Sabar ya Er, tunggu sampai tanggal 1 Januari tiba 🎂✨",
    unlockedSubtitle: "Hari spesialmu sudah tiba! Klik kadonya ya, Er 🎁✨",
    openingText: "Membuka hadiah spesial untuk Er...",
  },

  // Halaman 3: Kue Ultah 20 Tahun & Tiup Lilin
  celebration: {
    headline: "Happy 20th Birthday, Er!",
    instruction: "Make a wish dulu ya Er, lalu tiup lilin 20-nya 🎂 (pakai suara/mic atau klik lilinnya!)",
    blownMessage: "Hore! Lilin 20 tahunnya padam! Happy Birthday, Early Risma Devi! ✨💗",
  },

  // Halaman 4: Countdown
  countdown: {
    titlePrefix: "The Birthday of",
    subheading: "Menuju Hari Spesial ke-20",
    dateCaption: "1 Januari 2007 — 20 tahun langkah hebatmu di dunia 🎂✨",
    bottomQuote:
      "Terima kasih pernah menjadi bagian dari cerita hidupku. Semoga kamu selalu bahagia dan sehat selalu, Er 💗",
  },

  // Halaman 5: Doa & Pesan + Modal Bunga Glowing
  wishes: {
    heading: "Doa & Pesan Untukmu, Er",
    paragraphs: [
      "Happy birthday, selamat atas umur kamu yang 20 tahun, Er 🎂✨",
      "Nggak terasa, sekarang kamu sudah sampai di usia ini. Semoga di umur yang baru, banyak hal baik datang menghampirimu. Semoga kuliahmu dilancarkan, segala urusanmu dipermudah, dan setiap usaha yang kamu lakukan bisa membawa hasil yang membanggakan 🌟📚.",
      "Aku tahu perjalanan ke depan nggak selalu mudah, mungkin ada hari-hari ketika kamu merasa lelah, kecewa, atau ingin menyerah. Tapi semoga kamu tetap kuat menjalani semuanya 🤍💪.",
      "Mungkin sekarang kita sudah berjalan di jalan masing-masing, dan nggak lagi menjadi bagian dari cerita satu sama lain seperti dulu. Tapi bukan berarti aku nggak bisa mendoakan hal-hal baik untukmu 🌷.",
      "Terima kasih pernah menjadi bagian dari cerita hidupku. Semoga kamu bahagia, bukan hanya hari ini, tetapi juga di hari-hari berikutnya. Jaga diri baik-baik, ya. Maafin aku yaa Er, sehat selalu 💗",
    ],
    glowButtonLabel: "Lihat Bunga Glowing",
    glowTitle: "Early ✨",
    glowBadge: "Sweet 20th",
    glowCaption:
      "Semoga kamu bahagia, bukan hanya hari ini, tetapi juga di hari-hari berikutnya. Sehat selalu ya, Er 🌸💗",
  },

  // Halaman 6: Permintaan Maaf & Animasi Bunga Mekar
  memories: {
    heading: "Maafin Aku ya, Er 🌷",
    greeting: "Untuk Early Risma Devi,",
    paragraphs: [
      "Di momen ulang tahunmu yang ke-20 ini, selain mengucapkan selamat dan mendoakan yang terbaik, aku juga ingin minta maaf secara tulus atas segala salah, kurang peka, atau hal-hal di masa lalu yang mungkin pernah bikin kamu kecewa 🙏.",
      "Mungkin sekarang kita sudah berjalan di jalan masing-masing dan nggak lagi jadi bagian dari cerita satu sama lain seperti dulu. Tapi terima kasih banyak karena pernah menjadi bagian dari cerita hidupku 🤍.",
      "Jaga diri baik-baik ya di usia barumu ini, semoga kuliahmu lancar, hatimu selalu tenang, dan kamu selalu sehat serta bahagia. Maafin aku yaa Er, sehat selalu 💗",
    ],
    openFlowerLabel: "Buka Bunga 🌸",
    closeFlowerLabel: "Tutup Bunga",
    flowerCaption:
      "🌸 Bunga ini sebagai tanda permintaan maaf dan doa baik dariku, Er... Sehat selalu ya 💗✨",
  },
};
