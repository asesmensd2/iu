const questions = [
    // --- Soal 1–40 (digabung menjadi satu array) ---

    {
        soal: "Fungsi utama rangka bagi tubuh manusia adalah untuk …. ",
        pilihan: [
            "Mengatur suhu tubuh",
            "Menopang dan memberi bentuk tubuh",
            "Menghasilkan darah putih",
            "Mengatur pernapasan"
        ],
        jawabanBenar: "Menopang dan memberi bentuk tubuh"
    },
    {
        soal: "Alat gerak pasif pada manusia adalah …. ",
        pilihan: ["Otot", "Tulang", "Sendi", "Ligamen"],
        jawabanBenar: "Tulang"
    },
    {
        soal: "Tempat bertemunya dua tulang atau lebih disebut …. ",
        pilihan: ["Persendian", "Ligamen", "Otot", "Rangka"],
        jawabanBenar: "Persendian"
    },
    {
        soal: "Otot yang bekerja secara tidak sadar disebut otot …. ",
        pilihan: ["Lurik", "Polos", "Jantung", "Kombinasi"],
        jawabanBenar: "Polos"
    },
    {
        soal: "Otot bekerja secara berpasangan, yaitu saat satu otot berkontraksi, otot lainnya akan …. ",
        pilihan: [
            "Istirahat",
            "Mengecil",
            "Melemah",
            "Relaksasi (mengendur)"
        ],
        jawabanBenar: "Relaksasi (mengendur)"
    },

    {
        soal: "Tujuan utama bangsa Eropa datang ke Indonesia pada abad ke-16 adalah …. ",
        pilihan: [
            "Menyebarkan agama Hindu",
            "Mencari rempah-rempah",
            "Menaklukkan kerajaan-kerajaan Nusantara",
            "Mencari tempat wisata"
        ],
        jawabanBenar: "Mencari rempah-rempah"
    },
    {
        soal: "Gambar di bawah ini adalah tokoh proklamasi yang bernama …. ",
        gambar: "https://i.ibb.co.com/B29ycF7Y/Screenshot-2025-12-06-041250.png",
        pilihan: ["Ir. Sukarno", "Ahmad Soebardjo", "Sukarni", "Moh. Hatta"],
        jawabanBenar: "Moh. Hatta"
    },
    {
        soal: "Jumlah benua yang ada di permukaan Bumi adalah …. ",
        pilihan: ["4", "5", "6", "7"],
        jawabanBenar: "7"
    },
    {
        soal: "Negara yang terkenal dengan bunga tulipnya adalah negara …. ",
        pilihan: ["Jepang", "Belanda", "Selandia Baru", "Denmark"],
        jawabanBenar: "Belanda"
    },
    {
        soal: "Tata surya adalah susunan benda-benda langit yang berpusat pada …. ",
        pilihan: ["Bumi", "Bulan", "Matahari", "Bintang"],
        jawabanBenar: "Matahari"
    },

    {
        soal: "Fungsi utama rangka pada tubuh manusia adalah untuk .... organ tubuh bagian dalam.",
        pilihan: ["Mengaliri", "Menyerap", "Melindungi", "Memasok"],
        jawabanBenar: "Melindungi"
    },
    {
        soal: "Hubungan antara dua tulang atau lebih yang memungkinkan terjadinya gerakan disebut …. ",
        pilihan: ["Otot", "Sendi", "Ligamen", "Urat"],
        jawabanBenar: "Sendi"
    },
    {
        soal: "Sendi yang ada di bahu dan pangkal paha termasuk sendi …. ",
        pilihan: ["Engsel", "Pelana", "Putar", "Peluru"],
        jawabanBenar: "Peluru"
    },
    {
        soal: "Sistem saraf pusat berada di .... dan sumsum tulang belakang.",
        pilihan: ["Paru-paru", "Jantung", "Otak", "Lambung"],
        jawabanBenar: "Otak"
    },
    {
        soal: "Bangsa Eropa pertama yang datang ke Indonesia adalah …. ",
        pilihan: ["Inggris", "Belanda", "Portugis", "Spanyol"],
        jawabanBenar: "Portugis"
    },
    {
        soal: "Tujuan utama bangsa Eropa ke Indonesia adalah …. ",
        pilihan: [
            "Mencari bumbu rempah",
            "Menyebarkan budaya",
            "Menjajah Asia",
            "Menjalin perdagangan bebas"
        ],
        jawabanBenar: "Mencari bumbu rempah"
    },
    {
        soal: "Perang Padri yang dipimpin oleh Tuanku Imam Bonjol terjadi di daerah …. ",
        pilihan: ["Aceh", "Papua", "Sumatra Barat", "Jawa Tengah"],
        jawabanBenar: "Sumatra Barat"
    },
    {
        soal: "Jepang mengalami kekalahan perang setelah kota .... dan .... dibom atom oleh sekutu.",
        pilihan: [
            "Tokyo dan Osaka",
            "Hiroshima dan Nagasaki",
            "Kyoto dan Yokohama",
            "Osaka dan Nagasaki"
        ],
        jawabanBenar: "Hiroshima dan Nagasaki"
    },
    {
        soal: "Perlawanan terhadap penjajah yang bersifat nasional dimulai setelah berdirinya organisasi …. ",
        pilihan: ["PETA", "Budi Utomo", "VOC", "KNIL"],
        jawabanBenar: "Budi Utomo"
    },
    {
        soal: "Tujuan utama perlawanan nasional adalah untuk mencapai …. bangsa Indonesia.",
        pilihan: ["Kekayaan", "Kemakmuran", "Kemerdekaan", "Persatuan"],
        jawabanBenar: "Kemerdekaan"
    },

    {
        soal: "Benua yang memiliki penduduk terbanyak di dunia adalah …. ",
        pilihan: ["Afrika", "Asia", "Eropa", "Amerika"],
        jawabanBenar: "Asia"
    },
    {
        soal: "Benua Eropa dan Asia berada dalam satu lempeng daratan yang disebut benua …. ",
        pilihan: ["Afro-Eurasia", "Eurasia", "Euro-Afrika", "Indo-Eropa"],
        jawabanBenar: "Eurasia"
    },
    {
        soal: "Negara yang dilalui Terusan Suez salah satunya adalah …. ",
        pilihan: ["Arab Saudi", "Turki", "Mesir", "Yaman"],
        jawabanBenar: "Mesir"
    },
    {
        soal: "Masyarakat nomaden masih kita temui di daerah …. ",
        pilihan: ["Perkotaan", "Pegunungan", "Pedalaman", "Pesisir"],
        jawabanBenar: "Pedalaman"
    },
    {
        soal: "Negara di benua Asia Tenggara yang memiliki pelopor industri pertama adalah …. ",
        pilihan: ["Indonesia", "Thailand", "Singapura", "Malaysia"],
        jawabanBenar: "Singapura"
    },
    {
        soal: "Memasukkan barang dari luar negeri disebut …. ",
        pilihan: ["Impor", "Ekspor", "Migrasi", "Transit"],
        jawabanBenar: "Impor"
    },
    {
        soal: "Proses pengiriman barang dari suatu negara disebut …. ",
        pilihan: ["Impor", "Ekspor", "Distribusi", "Konsumsi"],
        jawabanBenar: "Ekspor"
    },
    {
        soal: "Indonesia berada di wilayah negara-negara Asia Tenggara dinamakan …. ",
        pilihan: ["ASEAN", "APEC", "OPEC", "Uni Eropa"],
        jawabanBenar: "ASEAN"
    },
    {
        soal: "Salah satu budaya Indonesia yang sudah diakui dunia adalah …. ",
        pilihan: ["Reog", "Wayang", "Tari Kecak", "Angklung"],
        jawabanBenar: "Angklung"
    },
    {
        soal: "Planet yang dihuni manusia bernama …. ",
        pilihan: ["Mars", "Venus", "Bumi", "Jupiter"],
        jawabanBenar: "Bumi"
    },

    {
        soal: "Fungsi utama rangka manusia ditunjukkan oleh pernyataan berikut, kecuali …",
        pilihan: [
            "Melindungi organ tubuh bagian dalam",
            "Memberi bentuk pada tubuh",
            "Menghasilkan energi bagi tubuh",
            "Tempat melekatnya otot"
        ],
        jawabanBenar: "Menghasilkan energi bagi tubuh"
    },
    {
        soal: "Perbedaan antara otot polos, otot lurik, dan otot jantung yang benar adalah …",
        pilihan: [
            "Otot polos bekerja sadar, sedangkan otot lurik dan jantung bekerja tidak sadar",
            "Otot lurik terdapat pada organ dalam, sedangkan otot polos terdapat pada rangka",
            "Otot jantung bekerja tidak sadar dan hanya terdapat pada jantung",
            "Otot lurik memiliki bentuk gelombang, sedangkan otot polos bergaris melintang"
        ],
        jawabanBenar: "Otot jantung bekerja tidak sadar dan hanya terdapat pada jantung"
    },
    {
        soal: "Berikut ini merupakan penyakit yang menyerang sistem gerak manusia, kecuali …",
        pilihan: ["Osteoporosis", "Rakitis", "Skoliosis", "Influenza"],
        jawabanBenar: "Influenza"
    },
    {
        soal: "Berikut yang termasuk nama-nama benua di dunia adalah …",
        pilihan: [
            "Asia, Afrika, Arktik, Pasifik",
            "Asia, Afrika, Eropa, Australia",
            "Amerika, Arktik, Pasifik, Asia",
            "Asia, Atlantik, Australia, Afrika"
        ],
        jawabanBenar: "Asia, Afrika, Eropa, Australia"
    },
    {
        soal: "Masyarakat Denmark biasanya melakukan apa ketika sebuah negara mengalami angin kencang?",
        pilihan: [
            "Mengirim bantuan makanan",
            "Memberikan bantuan tenaga kesehatan",
            "Mengirim turbin angin sebagai bantuan",
            "Memberikan pelatihan pertanian"
        ],
        jawabanBenar: "Mengirim turbin angin sebagai bantuan"
    },
    {
        soal: "Negara berikut yang merupakan anggota ASEAN adalah …",
        pilihan: [
            "India, Pakistan, Korea Selatan, Laos, Vietnam",
            "Indonesia, Malaysia, Singapura, Thailand, Filipina",
            "Jepang, Cina, Laos, Myanmar, Brunei",
            "Australia, Malaysia, Vietnam, Kamboja, Cina"
        ],
        jawabanBenar: "Indonesia, Malaysia, Singapura, Thailand, Filipina"
    },
    {
        soal: "Salah satu bentuk kerja sama Indonesia dengan negara lain adalah …",
        pilihan: [
            "Perang dagang",
            "Pertukaran pelajar dan kerja sama ekspor-impor",
            "Penutupan akses perdagangan internasional",
            "Pemutusan hubungan diplomatik"
        ],
        jawabanBenar: "Pertukaran pelajar dan kerja sama ekspor-impor"
    },
    {
        soal: "Yang termasuk warisan budaya tak benda Indonesia adalah …",
        pilihan: [
            "Borobudur, Prambanan, Batu Sangkar",
            "Pencak silat, batik, wayang",
            "Rumah adat, tugu, patung",
            "Candi, monumen, lukisan batu"
        ],
        jawabanBenar: "Pencak silat, batik, wayang"
    },
    {
        soal: "Cara menjaga kelestarian budaya Indonesia dapat dilakukan dengan …",
        pilihan: [
            "Menggunakan budaya asing sebagai budaya utama",
            "Mengabaikan upacara adat",
            "Mempelajari dan melestarikan budaya daerah",
            "Mencegah generasi muda mengenal budaya sendiri"
        ],
        jawabanBenar: "Mempelajari dan melestarikan budaya daerah"
    },
    {
        soal: "Urutan planet yang benar dari yang terdekat dari Matahari adalah …",
        pilihan: [
            "Venus – Merkurius – Mars – Bumi",
            "Merkurius – Venus – Bumi – Mars",
            "Bumi – Mars – Venus – Merkurius",
            "Mars – Bumi – Venus – Merkurius"
        ],
        jawabanBenar: "Merkurius – Venus – Bumi – Mars"
    }
];
