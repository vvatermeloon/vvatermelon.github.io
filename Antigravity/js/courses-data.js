// Dihasilkan otomatis oleh scripts/generate_syllabi.py — jangan sunting manual.
window.COURSES_DATA = [
  {
    "kode": "IF1101",
    "nama": "Matematika Diskrit",
    "nama_inggris": "Discrete Mathematics",
    "kategori": "wajib",
    "tambahan_prasyarat": false,
    "semester": 1,
    "sks": 3,
    "rumpun": "Fondasi Matematika & Komputasi",
    "koordinator": "Dr. Ir. Bambang Setiawan, M.Sc.",
    "deskripsi": "Mata kuliah ini membekali mahasiswa dengan landasan matematika struktur diskrit yang esensial dalam ilmu komputer, meliputi logika formal, teknik pembuktian, teori himpunan, relasi, fungsi, kombinatorika, teori bilangan dasar, graf, pohon, serta aljabar Boolean yang menjadi pondasi algoritma, struktur data, dan sistem digital.",
    "prasyarat": [],
    "catatan_prasyarat": "Tidak ada prasyarat khusus (Mata Kuliah Tingkat Dasar Semester 1).",
    "capaian_pembelajaran": [
      {
        "kode": "CPMK-1",
        "cpl": "CPL-1",
        "deskripsi": "Mampu memformulasikan argumen logis menggunakan logika proposisional dan predikat serta memvalidasi kebenaran pernyataan matematis dengan berbagai teknik pembuktian (langsung, kontraposisi, kontradiksi, dan induksi matematika)."
      },
      {
        "kode": "CPMK-2",
        "cpl": "CPL-1",
        "deskripsi": "Mampu menerapkan konsep himpunan, relasi ekuivalensi, urutan parsial, dan fungsi untuk memodelkan struktur data dan persoalan komputasi."
      },
      {
        "kode": "CPMK-3",
        "cpl": "CPL-2",
        "deskripsi": "Mampu memecahkan persoalan pencacahan (kombinatorika), relasi rekurensi, dan aritmetika modular yang relevan dengan analisis kompleksitas dan kriptografi dasar."
      },
      {
        "kode": "CPMK-4",
        "cpl": "CPL-2",
        "deskripsi": "Mampu memodelkan dan menyelesaikan permasalahan jaringan, penjadwalan, serta optimasi struktur menggunakan teori graf, pohon, dan aljabar Boolean."
      }
    ],
    "silabus": [
      {
        "minggu": 1,
        "topik": "Logika Proposisional & Ekuivalensi Logis",
        "submateri": "Proposisi majemuk, tabel kebenaran, hukum De Morgan, implikasi, kontraposisi, dan bentuk normal (CNF/DNF).",
        "metode": "Kuliah & Latihan"
      },
      {
        "minggu": 2,
        "topik": "Logika Predikat & Kuantor",
        "submateri": "Predikat, kuantor universal dan eksistensial, negasi berkuantor, serta inferensi logika predikat.",
        "metode": "Kuliah & Diskusi"
      },
      {
        "minggu": 3,
        "topik": "Teknik Pembuktian Matematis",
        "submateri": "Pembuktian langsung, kontraposisi, kontradiksi, bukti eksistensi, dan analisis kesalahan pembuktian (fallacy).",
        "metode": "Kuliah & Tutorial"
      },
      {
        "minggu": 4,
        "topik": "Induksi Matematika & Rekursi",
        "submateri": "Induksi lemah, induksi kuat, induksi struktural pada definisi rekursif, dan invarian iterasi.",
        "metode": "Kuliah & Kuis 1"
      },
      {
        "minggu": 5,
        "topik": "Teori Himpunan & Aljabar Himpunan",
        "submateri": "Operasi himpunan, himpunan kuasa, produk Kartesius, kardinalitas himpunan terhitung dan tak terhitung.",
        "metode": "Kuliah & Latihan"
      },
      {
        "minggu": 6,
        "topik": "Relasi & Urutan Parsial",
        "submateri": "Sifat relasi (refleksif, simetris, transitif), klosur relasi, relasi ekuivalensi, partisi, poset, dan diagram Hasse.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 7,
        "topik": "Fungsi & Pertumbuhan Asimtotik Dasar",
        "submateri": "Fungsi injektif, surjektif, bijektif, komposisi, invers, serta pengantar notasi O-besar pada fungsi diskrit.",
        "metode": "Kuliah & Review"
      },
      {
        "minggu": 8,
        "topik": "Ujian Tengah Semester (UTS)",
        "submateri": "Evaluasi komprehensif materi Minggu 1–7 (Logika, Pembuktian, Induksi, Himpunan, Relasi, dan Fungsi).",
        "metode": "Ujian Tertulis"
      },
      {
        "minggu": 9,
        "topik": "Teori Bilangan & Aritmetika Modular",
        "submateri": "Keterbagian, algoritma Euklides, bilangan prima, kongruensi linear, Teorema Sisa Cina, dan pengantar RSA.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 10,
        "topik": "Kombinatorika & Prinsip Pencacahan",
        "submateri": "Aturan penjumlahan & perkalian, prinsip sarang merpati (Pigeonhole), permutasi, kombinasi, dan inklusi-eksklusi.",
        "metode": "Kuliah & Tutorial"
      },
      {
        "minggu": 11,
        "topik": "Relasi Rekurensi & Fungsi Pembangkit",
        "submateri": "Pemodelan relasi rekurensi, penyelesaian rekurensi linear homogen dan tak homogen, serta fungsi pembangkit biasa.",
        "metode": "Kuliah & Kuis 2"
      },
      {
        "minggu": 12,
        "topik": "Pengantar Teori Graf & Representasi",
        "submateri": "Terminologi graf, derajat simpul, isomorfisme graf, keterhubungan, lintasan Euler, dan sirkuit Hamilton.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 13,
        "topik": "Graf Planar, Pewarnaan, & Lintasan Terpendek",
        "submateri": "Formula Euler pada graf planar, bilangan kromatik, pewarnaan graf, serta algoritma Dijkstra pada graf berbobot.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 14,
        "topik": "Pohon & Pohon Merentang",
        "submateri": "Karakteristik pohon, pohon berakar, penelusuran pohon, kode Huffman, dan pohon merentang minimum (Prim & Kruskal).",
        "metode": "Kuliah & Latihan"
      },
      {
        "minggu": 15,
        "topik": "Aljabar Boolean & Rangkaian Logika Dasar",
        "submateri": "Fungsi Boolean, gerbang logika, penyederhanaan ekspresi Boolean menggunakan Peta Karnaugh (K-Map).",
        "metode": "Kuliah & Studi Kasus"
      },
      {
        "minggu": 16,
        "topik": "Ujian Akhir Semester (UAS)",
        "submateri": "Evaluasi komprehensif materi Minggu 9–15 (Teori Bilangan, Kombinatorika, Graf, Pohon, dan Aljabar Boolean).",
        "metode": "Ujian Tertulis"
      }
    ],
    "tech_stack": [
      {
        "nama": "Python 3",
        "kategori": "Bahasa Pemrograman",
        "peran": "Eksperimen kombinatorika, verifikasi teori bilangan, dan simulasi algoritma graf"
      },
      {
        "nama": "SymPy",
        "kategori": "Pustaka",
        "peran": "Evaluasi ekspresi logika simbolik, aljabar Boolean, dan relasi rekurensi"
      },
      {
        "nama": "NetworkX",
        "kategori": "Pustaka",
        "peran": "Pemodelan, visualisasi, dan analisis struktur graf serta pohon"
      },
      {
        "nama": "Jupyter Notebook",
        "kategori": "Lingkungan Kerja",
        "peran": "Dokumentasi interaktif eksplorasi komputasi diskrit"
      },
      {
        "nama": "LaTeX",
        "kategori": "Perangkat Penulisan",
        "peran": "Penulisan bukti matematis formal dan laporan tugas terstruktur"
      }
    ],
    "evaluasi": [
      {
        "komponen": "Tugas & Eksplorasi Komputasi",
        "bobot": "25%"
      },
      {
        "komponen": "Kuis (2 kali)",
        "bobot": "15%"
      },
      {
        "komponen": "Ujian Tengah Semester (UTS)",
        "bobot": "30%"
      },
      {
        "komponen": "Ujian Akhir Semester (UAS)",
        "bobot": "30%"
      }
    ],
    "referensi": [
      "Rosen, K. H. (2019). Discrete Mathematics and Its Applications (8th ed.). McGraw-Hill Education.",
      "Munir, R. (2020). Matematika Diskrit (Edisi Revisi ke-7). Informatika Bandung.",
      "Epp, S. S. (2020). Discrete Mathematics with Applications (5th ed.). Cengage Learning."
    ],
    "pdf_filename": "IF1101-Silabus-Matematika-Diskrit.pdf",
    "pdf_url": "silabus/IF1101-Silabus-Matematika-Diskrit.pdf",
    "membuka_mk": [
      "IF1203",
      "IF2101",
      "IF2102",
      "IF2103",
      "IF2201",
      "IF3202"
    ],
    "pdf_size_kb": 87
  },
  {
    "kode": "IF1102",
    "nama": "Dasar Pemrograman",
    "nama_inggris": "Fundamentals of Programming",
    "kategori": "wajib",
    "tambahan_prasyarat": true,
    "semester": 1,
    "sks": 4,
    "rumpun": "Pemrograman & Rekayasa Perangkat Lunak",
    "koordinator": "Nadia Kusumawardhani, S.T., M.Kom.",
    "deskripsi": "Mata kuliah fondasi wajib ini membangun pola pikir komputasional dan keterampilan pemrograman prosedural serta fungsional dasar. Mahasiswa mempelajari pemecahan masalah secara algoritmik, tipe data, struktur kendali, modularisasi fungsi, rekursi, pengelolaan berkas, pengujian dasar, serta praktik penulisan kode yang bersih dan terverifikasi.",
    "prasyarat": [],
    "catatan_prasyarat": "Tidak ada prasyarat. Merupakan mata kuliah wajib fondasi pembuka jalur pemrograman dan peminatan.",
    "capaian_pembelajaran": [
      {
        "kode": "CPMK-1",
        "cpl": "CPL-2",
        "deskripsi": "Mampu merumuskan spesifikasi masalah komputasi menjadi dekomposisi algoritmik yang terstruktur menggunakan pseudocode dan diagram alir."
      },
      {
        "kode": "CPMK-2",
        "cpl": "CPL-3",
        "deskripsi": "Mampu mengimplementasikan program prosedural yang benar menggunakan variabel, tipe data komposit, percabangan, perulangan, dan modularisasi fungsi."
      },
      {
        "kode": "CPMK-3",
        "cpl": "CPL-3",
        "deskripsi": "Mampu menerapkan teknik rekursi, pengolahan koleksi data (larik, matriks, kamus), serta operasi pembacaan dan penulisan berkas."
      },
      {
        "kode": "CPMK-4",
        "cpl": "CPL-4",
        "deskripsi": "Mampu melakukan debugging, pengujian unit dasar, dan kolaborasi kode sumber menggunakan sistem kendali versi (Git)."
      }
    ],
    "silabus": [
      {
        "minggu": 1,
        "topik": "Berpikir Komputasional & Ekosistem Pemrograman",
        "submateri": "Abstraksi, dekomposisi masalah, algoritma vs program, instalasi lingkungan kerja, dan pengenalan terminal Linux.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 2,
        "topik": "Tipe Data, Variabel, Ekspresi, & I/O",
        "submateri": "Tipe numerik, string, boolean, operator aritmetika dan logika, konversi tipe, serta pemformatan masukan/keluaran.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 3,
        "topik": "Struktur Kendali Percabangan",
        "submateri": "Ekspresi kondisional if-elif-else, percabangan bersarang, evaluasi short-circuit, dan validasi masukan pengguna.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 4,
        "topik": "Struktur Kendali Perulangan",
        "submateri": "Perulangan for dan while, pola akumulator, sentinel, perulangan bersarang, dan analisis terminasi loop.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 5,
        "topik": "Fungsi, Parameter, & Lingkup Variabel",
        "submateri": "Definisi fungsi, parameter nilai dan argumen bawaan, nilai kembali, ruang lingkup lokal/global, dan docstring.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 6,
        "topik": "Modularisasi & Pemrograman Fungsional Dasar",
        "submateri": "Pemecahan program menjadi modul, fungsi tingkat tinggi (map, filter), fungsi lambda, dan kemurnian fungsi.",
        "metode": "Kuliah & Kuis 1"
      },
      {
        "minggu": 7,
        "topik": "Larik, List, & Manipulasi String",
        "submateri": "Pengindeksan, slicing, traversal, operasi pencarian linear dasar, dan pemrosesan teks terstruktur.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 8,
        "topik": "Ujian Tengah Semester (UTS) & Praktikum Evaluasi",
        "submateri": "Evaluasi pemecahan masalah algoritmik dan implementasi kode materi Minggu 1–7.",
        "metode": "Ujian Praktik & Tertulis"
      },
      {
        "minggu": 9,
        "topik": "Rekursi & Pemecahan Masalah Bertahap",
        "submateri": "Kasus dasar, langkah rekursif, tumpukan pemanggilan (call stack), dan perbandingan iterasi vs rekursi.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 10,
        "topik": "Matriks, Tuple, Set, & Dictionary",
        "submateri": "Representasi data dua dimensi, struktur pasangan kunci-nilai, operasi himpunan, dan pemodelan rekaman data.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 11,
        "topik": "Pengolahan Berkas & Penanganan Eksepsi",
        "submateri": "Membaca/menulis berkas teks, CSV, dan JSON; manajemen konteks file; serta blok try-except untuk ketahanan program.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 12,
        "topik": "Pengenalan Bahasa C & Model Memori Dasar",
        "submateri": "Kompilasi dengan GCC, tipe data statis di C, array statis, dan pengantar konsep alamat memori serta pointer.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 13,
        "topik": "Pengurutan Dasar & Pencarian Biner",
        "submateri": "Implementasi Bubble Sort, Selection Sort, Insertion Sort, dan Binary Search beserta eksperimen waktu eksekusi.",
        "metode": "Kuliah & Kuis 2"
      },
      {
        "minggu": 14,
        "topik": "Pengujian Otomatis, Debugging, & Git",
        "submateri": "Penggunaan debugger, penulisan unit test dengan pytest, alur kerja Git (commit, branch, merge), dan gaya kode PEP 8.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 15,
        "topik": "Presentasi Tugas Besar Pemrograman",
        "submateri": "Demonstrasi aplikasi berbasis CLI hasil proyek kelompok, tinjauan kode (code review), dan refleksi desain.",
        "metode": "Presentasi Proyek"
      },
      {
        "minggu": 16,
        "topik": "Ujian Akhir Semester (UAS)",
        "submateri": "Evaluasi menyeluruh konsep pemrograman prosedural, rekursi, pengolahan data, dan dasar bahasa C.",
        "metode": "Ujian Praktik & Tertulis"
      }
    ],
    "tech_stack": [
      {
        "nama": "Python 3",
        "kategori": "Bahasa Pemrograman",
        "peran": "Bahasa utama pengenalan berpikir komputasional dan pemrograman modular"
      },
      {
        "nama": "Bahasa C (GCC)",
        "kategori": "Bahasa Pemrograman",
        "peran": "Pengenalan kompilasi statis dan model memori dasar menuju Struktur Data"
      },
      {
        "nama": "VS Code",
        "kategori": "IDE / Editor",
        "peran": "Editor kode, linting, dan interactive debugging"
      },
      {
        "nama": "Git & GitHub",
        "kategori": "Kendali Versi",
        "peran": "Pelacakan riwayat kode dan kolaborasi pengerjaan tugas besar"
      },
      {
        "nama": "pytest",
        "kategori": "Pengujian",
        "peran": "Penulisan dan eksekusi kasus uji otomatis untuk verifikasi fungsi"
      }
    ],
    "evaluasi": [
      {
        "komponen": "Praktikum Mingguan",
        "bobot": "25%"
      },
      {
        "komponen": "Tugas Besar & Code Review",
        "bobot": "25%"
      },
      {
        "komponen": "Ujian Tengah Semester (UTS)",
        "bobot": "25%"
      },
      {
        "komponen": "Ujian Akhir Semester (UAS)",
        "bobot": "25%"
      }
    ],
    "referensi": [
      "Guttag, J. V. (2021). Introduction to Computation and Programming Using Python (3rd ed.). MIT Press.",
      "Downey, A. B. (2024). Think Python: How to Think Like a Computer Scientist (3rd ed.). O'Reilly Media.",
      "Kernighan, B. W., & Ritchie, D. M. (1988). The C Programming Language (2nd ed.). Prentice Hall."
    ],
    "pdf_filename": "IF1102-Silabus-Dasar-Pemrograman.pdf",
    "pdf_url": "silabus/IF1102-Silabus-Dasar-Pemrograman.pdf",
    "membuka_mk": [
      "IF1203",
      "IF2101"
    ],
    "pdf_size_kb": 87
  },
  {
    "kode": "IF1201",
    "nama": "Aljabar Linear",
    "nama_inggris": "Linear Algebra",
    "kategori": "wajib",
    "tambahan_prasyarat": false,
    "semester": 2,
    "sks": 3,
    "rumpun": "Fondasi Matematika & Komputasi",
    "koordinator": "Dr. Hendra Wijaya, M.T.",
    "deskripsi": "Mata kuliah ini membahas teori dan komputasi aljabar linear yang menopang berbagai bidang informatika modern seperti pembelajaran mesin, grafika komputer, visi komputer, pemrosesan citra, geoinformatika, dan komputasi ilmiah. Fokus mencakup sistem persamaan linear, ruang vektor, transformasi linear, nilai eigen, ortogonalitas, hingga dekomposisi matriks (LU, QR, SVD).",
    "prasyarat": [],
    "catatan_prasyarat": "Tidak ada prasyarat kode prodi (memerlukan penguasaan matriks dan vektor tingkat sekolah menengah / TPB).",
    "capaian_pembelajaran": [
      {
        "kode": "CPMK-1",
        "cpl": "CPL-1",
        "deskripsi": "Mampu menyelesaikan sistem persamaan linear berdimensi besar secara analitik maupun numerik menggunakan eliminasi Gauss-Jordan dan faktorisasi matriks."
      },
      {
        "kode": "CPMK-2",
        "cpl": "CPL-1",
        "deskripsi": "Mampu menganalisis sifat ruang vektor, kebebasan linear, basis, dimensi, ruang baris/kolom/nol, serta transformasi linear dan representasi matriksnya."
      },
      {
        "kode": "CPMK-3",
        "cpl": "CPL-2",
        "deskripsi": "Mampu menghitung nilai eigen, vektor eigen, diagonalisasi, dan proyeksi ortogonal untuk menyelesaikan persoalan kuadrat terkecil (least squares)."
      },
      {
        "kode": "CPMK-4",
        "cpl": "CPL-3",
        "deskripsi": "Mampu mengimplementasikan Dekomposisi Nilai Singular (SVD) dan Analisis Komponen Utama (PCA) secara komputasional untuk kompresi data dan reduksi dimensi."
      }
    ],
    "silabus": [
      {
        "minggu": 1,
        "topik": "Sistem Persamaan Linear & Eliminasi Gauss",
        "submateri": "Interpretasi geometris, matriks diperbesar, operasi baris elementer, bentuk eselon baris tereduksi (RREF).",
        "metode": "Kuliah & Latihan"
      },
      {
        "minggu": 2,
        "topik": "Aljabar Matriks & Faktorisasi LU",
        "submateri": "Operasi matriks, matriks invers, matriks elementer, matriks transposisi, dan dekomposisi LU dengan pivoting.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 3,
        "topik": "Determinan & Sifat Geometrisnya",
        "submateri": "Ekspansi kofaktor, reduksi baris untuk determinan, aturan Cramer, dan interpretasi volume/luas transformasi.",
        "metode": "Kuliah & Tutorial"
      },
      {
        "minggu": 4,
        "topik": "Ruang Vektor & Subruang",
        "submateri": "Aksioma ruang vektor, subruang, kombinasi linear, rentang (span), serta ruang nol (null space) dan ruang kolom.",
        "metode": "Kuliah & Latihan"
      },
      {
        "minggu": 5,
        "topik": "Kebebasan Linear, Basis, & Dimensi",
        "submateri": "Uji kebebasan linear, penentuan basis ruang vektor, teorema rank-nullity, dan perubahan koordinat basis.",
        "metode": "Kuliah & Kuis 1"
      },
      {
        "minggu": 6,
        "topik": "Transformasi Linear & Matriks Representasi",
        "submateri": "Kernel dan jangkauan, matriks transformasi geometri 2D/3D (rotasi, refleksi, skala, proyeksi, koordinat homogen).",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 7,
        "topik": "Ruang Hasil Kali Dalam & Norma",
        "submateri": "Hasil kali titik, panjang vektor, jarak, sudut, ketaksamaan Cauchy-Schwarz, dan jenis-jenis norma vektor/matriks.",
        "metode": "Kuliah & Review"
      },
      {
        "minggu": 8,
        "topik": "Ujian Tengah Semester (UTS)",
        "submateri": "Evaluasi materi Minggu 1–7 (SPL, Faktorisasi LU, Ruang Vektor, Basis, dan Transformasi Linear).",
        "metode": "Ujian Tertulis"
      },
      {
        "minggu": 9,
        "topik": "Ortogonalitas & Proses Gram-Schmidt",
        "submateri": "Komplemen ortogonal, basis ortonormal, proses ortogonalisasi Gram-Schmidt, dan faktorisasi QR.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 10,
        "topik": "Proyeksi Ortogonal & Masalah Kuadrat Terkecil",
        "submateri": "Persamaan normal, pendekatan least squares untuk regresi linear, dan pseudoinvers Moore-Penrose.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 11,
        "topik": "Nilai Eigen & Vektor Eigen",
        "submateri": "Polinomial karakteristik, ruang eigen, interpretasi dinamika linear, dan aplikasi pada rantai Markov & PageRank.",
        "metode": "Kuliah & Tutorial"
      },
      {
        "minggu": 12,
        "topik": "Diagonalisasi & Matriks Simetris",
        "submateri": "Syarat diagonalisasi, teorema spektral untuk matriks simetris, bentuk kuadratik, dan matriks definit positif.",
        "metode": "Kuliah & Kuis 2"
      },
      {
        "minggu": 13,
        "topik": "Dekomposisi Nilai Singular (SVD)",
        "submateri": "Konstruksi SVD, aproksimasi matriks berperingkat rendah (Teorema Eckart-Young), dan kompresi citra digital.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 14,
        "topik": "Aplikasi Aljabar Linear: PCA & Sistem Rekomendasi",
        "submateri": "Matriks kovarians, reduksi dimensi dengan Principal Component Analysis, dan faktorisasi matriks pada data nyata.",
        "metode": "Kuliah & Studi Kasus"
      },
      {
        "minggu": 15,
        "topik": "Presentasi Mini-Proyek Komputasi Matriks",
        "submateri": "Pemaparan implementasi aplikasi aljabar linear (kompresi citra, transformasi spasial, atau temu balik informasi).",
        "metode": "Presentasi Proyek"
      },
      {
        "minggu": 16,
        "topik": "Ujian Akhir Semester (UAS)",
        "submateri": "Evaluasi menyeluruh materi Minggu 9–15 (Ortogonalitas, Least Squares, Eigen, Diagonalisasi, dan SVD).",
        "metode": "Ujian Tertulis"
      }
    ],
    "tech_stack": [
      {
        "nama": "Python 3",
        "kategori": "Bahasa Pemrograman",
        "peran": "Implementasi komputasi vektor, matriks, dan pemodelan aplikasi"
      },
      {
        "nama": "NumPy",
        "kategori": "Pustaka",
        "peran": "Operasi array n-dimensi, aljabar linear numerik (numpy.linalg), dan SVD"
      },
      {
        "nama": "SciPy",
        "kategori": "Pustaka",
        "peran": "Faktorisasi matriks skala besar (LU, QR, Cholesky) dan matriks jarang (sparse)"
      },
      {
        "nama": "MATLAB / GNU Octave",
        "kategori": "Perangkat Komputasi",
        "peran": "Verifikasi numerik aljabar matriks dan visualisasi transformasi geometri"
      },
      {
        "nama": "Jupyter Notebook",
        "kategori": "Lingkungan Kerja",
        "peran": "Eksperimen interaktif dan pelaporan komputasi visual"
      }
    ],
    "evaluasi": [
      {
        "komponen": "Tugas Tertulis & Komputasi",
        "bobot": "20%"
      },
      {
        "komponen": "Kuis & Mini-Proyek",
        "bobot": "20%"
      },
      {
        "komponen": "Ujian Tengah Semester (UTS)",
        "bobot": "30%"
      },
      {
        "komponen": "Ujian Akhir Semester (UAS)",
        "bobot": "30%"
      }
    ],
    "referensi": [
      "Strang, G. (2023). Introduction to Linear Algebra (6th ed.). Wellesley-Cambridge Press.",
      "Lay, D. C., Lay, S. R., & McDonald, J. J. (2021). Linear Algebra and Its Applications (6th ed.). Pearson.",
      "Anton, H., & Rorres, C. (2019). Elementary Linear Algebra: Applications Version (12th ed.). Wiley."
    ],
    "pdf_filename": "IF1201-Silabus-Aljabar-Linear.pdf",
    "pdf_url": "silabus/IF1201-Silabus-Aljabar-Linear.pdf",
    "membuka_mk": [
      "IF2203",
      "IF3101",
      "IF3102"
    ],
    "pdf_size_kb": 87
  },
  {
    "kode": "IF1202",
    "nama": "Kalkulus Multivariabel",
    "nama_inggris": "Multivariable Calculus",
    "kategori": "wajib",
    "tambahan_prasyarat": false,
    "semester": 2,
    "sks": 3,
    "rumpun": "Fondasi Matematika & Komputasi",
    "koordinator": "Dr. Rina Wulandari, S.Si., M.Si.",
    "deskripsi": "Mata kuliah ini memperluas konsep kalkulus diferensial dan integral ke fungsi bernilai riil dan vektor dengan banyak peubah. Materi dirancang khusus untuk menopang kebutuhan komputasi optimasi pada pembelajaran mesin (gradien, matriks Jacobian, Hessian, metode pengali Lagrange), probabilitas kontinu bersama, serta pemodelan fungsi keanggotaan kontinu.",
    "prasyarat": [],
    "catatan_prasyarat": "Tidak ada prasyarat kode prodi (memerlukan penguasaan Kalkulus Satu Peubah / Tahap Persiapan Bersama).",
    "capaian_pembelajaran": [
      {
        "kode": "CPMK-1",
        "cpl": "CPL-1",
        "deskripsi": "Mampu memvisualisasikan dan menganalisis fungsi multivariabel, permukaan kuadrik, kurva ketinggian, limit, serta kekontinuan dalam ruang berdimensi banyak."
      },
      {
        "kode": "CPMK-2",
        "cpl": "CPL-1",
        "deskripsi": "Mampu menghitung turunan parsial, vektor gradien, turunan berarah, aturan rantai multivariabel, matriks Jacobian, dan matriks Hessian."
      },
      {
        "kode": "CPMK-3",
        "cpl": "CPL-2",
        "deskripsi": "Mampu menyelesaikan masalah optimasi multivariabel tanpa kendala maupun berkendala (metode pengali Lagrange) dan memahami hubungannya dengan penurunan gradien (gradient descent)."
      },
      {
        "kode": "CPMK-4",
        "cpl": "CPL-2",
        "deskripsi": "Mampu mengevaluasi integral lipat dua, lipat tiga, transformasi koordinat (polar, silinder, bola), serta integral garis dan teorema kalkulus vektor dasar."
      }
    ],
    "silabus": [
      {
        "minggu": 1,
        "topik": "Geometri Ruang R3 & Fungsi Bernilai Vektor",
        "submateri": "Persamaan garis dan bidang di R3, permukaan kuadrik, kurva ruang, serta turunan/integral fungsi vektor.",
        "metode": "Kuliah & Visualisasi"
      },
      {
        "minggu": 2,
        "topik": "Fungsi Banyak Peubah, Limit, & Kekontinuan",
        "submateri": "Domain dan jangkauan, peta kontur (level curves), permukaan level, uji limit dua lintasan, dan kekontinuan.",
        "metode": "Kuliah & Latihan"
      },
      {
        "minggu": 3,
        "topik": "Turunan Parsial & Bidang Singgung",
        "submateri": "Interpretasi geometris turunan parsial, turunan tingkat tinggi, Teorema Clairaut, diferensiabilitas, dan aproksimasi linear.",
        "metode": "Kuliah & Tutorial"
      },
      {
        "minggu": 4,
        "topik": "Aturan Rantai Multivariabel & Matriks Jacobian",
        "submateri": "Aturan rantai umum, diferensiasi implisit, matriks Jacobian, serta relevansinya terhadap propagasi balik (backpropagation).",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 5,
        "topik": "Turunan Berarah & Vektor Gradien",
        "submateri": "Laju perubahan sepanjang vektor satuan, sifat gradien sebagai arah kenaikan tercuram, dan bidang normal.",
        "metode": "Kuliah & Kuis 1"
      },
      {
        "minggu": 6,
        "topik": "Deret Taylor Multivariabel & Matriks Hessian",
        "submateri": "Ekspansi Taylor orde dua, matriks Hessian, konveksitas fungsi multivariabel, dan analisis titik kritis.",
        "metode": "Kuliah & Latihan"
      },
      {
        "minggu": 7,
        "topik": "Optimasi Tanpa Kendala & Pengantar Gradient Descent",
        "submateri": "Uji turunan kedua (determinan Hessian), titik pelana (saddle point), nilai ekstrem global, dan skema iterasi gradien.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 8,
        "topik": "Ujian Tengah Semester (UTS)",
        "submateri": "Evaluasi materi Minggu 1–7 (Fungsi Multivariabel, Turunan Parsial, Gradien, Jacobian, Hessian, dan Optimasi).",
        "metode": "Ujian Tertulis"
      },
      {
        "minggu": 9,
        "topik": "Optimasi Berkendala: Metode Pengali Lagrange",
        "submateri": "Formulasi kendala persamaan tunggal dan ganda, interpretasi geometris gradien sejajar, serta pengantar kondisi KKT.",
        "metode": "Kuliah & Tutorial"
      },
      {
        "minggu": 10,
        "topik": "Integral Lipat Dua pada Daerah Persegi & Umum",
        "submateri": "Jumlah Riemann ganda, Teorema Fubini, pengubahan urutan integrasi, serta aplikasi pada luas, massa, dan distribusi peluang bersama.",
        "metode": "Kuliah & Latihan"
      },
      {
        "minggu": 11,
        "topik": "Integral Lipat Dua dalam Koordinat Polar",
        "submateri": "Transformasi daerah lingkaran/sektor, elemen luas r dr dθ, dan evaluasi integral Gaussian.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 12,
        "topik": "Integral Lipat Tiga & Koordinat Silinder/Bola",
        "submateri": "Evaluasi integral volume dalam koordinat Kartesius, silinder, dan bola serta penentuan batas integrasi.",
        "metode": "Kuliah & Kuis 2"
      },
      {
        "minggu": 13,
        "topik": "Transformasi Variabel & Determinan Jacobian",
        "submateri": "Pemetaan daerah integrasi, rumus perubahan variabel umum, dan aplikasi pada transformasi distribusi kontinu.",
        "metode": "Kuliah & Tutorial"
      },
      {
        "minggu": 14,
        "topik": "Medan Vektor & Integral Garis",
        "submateri": "Medan vektor konservatif, fungsi potensial, integral garis skalar dan vektor, serta Teorema Dasar Integral Garis.",
        "metode": "Kuliah & Latihan"
      },
      {
        "minggu": 15,
        "topik": "Teorema Green, Divergensi, & Curl",
        "submateri": "Hubungan integral garis dan integral lipat dua, konsep divergensi dan rotasi (curl), serta aplikasi komputasi ilmiah.",
        "metode": "Kuliah & Review"
      },
      {
        "minggu": 16,
        "topik": "Ujian Akhir Semester (UAS)",
        "submateri": "Evaluasi komprehensif materi Minggu 9–15 (Lagrange, Integral Lipat, Jacobian, dan Kalkulus Vektor).",
        "metode": "Ujian Tertulis"
      }
    ],
    "tech_stack": [
      {
        "nama": "Python 3",
        "kategori": "Bahasa Pemrograman",
        "peran": "Simulasi numerik optimasi gradien dan integrasi multivariabel"
      },
      {
        "nama": "SymPy",
        "kategori": "Pustaka",
        "peran": "Komputasi simbolik turunan parsial, Jacobian, Hessian, dan integral lipat"
      },
      {
        "nama": "Matplotlib",
        "kategori": "Visualisasi",
        "peran": "Plot permukaan 3D, kurva kontur, dan medan vektor gradien"
      },
      {
        "nama": "GeoGebra 3D",
        "kategori": "Perangkat Visualisasi",
        "peran": "Eksplorasi geometris permukaan kuadrik, bidang singgung, dan daerah integrasi"
      },
      {
        "nama": "Jupyter Notebook",
        "kategori": "Lingkungan Kerja",
        "peran": "Buku catatan interaktif untuk eksperimen komputasi kalkulus"
      }
    ],
    "evaluasi": [
      {
        "komponen": "Tugas Analitik & Eksplorasi Visual",
        "bobot": "25%"
      },
      {
        "komponen": "Kuis (2 kali)",
        "bobot": "15%"
      },
      {
        "komponen": "Ujian Tengah Semester (UTS)",
        "bobot": "30%"
      },
      {
        "komponen": "Ujian Akhir Semester (UAS)",
        "bobot": "30%"
      }
    ],
    "referensi": [
      "Stewart, J., Clegg, D. K., & Watson, S. (2020). Multivariable Calculus (9th ed.). Cengage Learning.",
      "Marsden, J. E., & Tromba, A. (2012). Vector Calculus (6th ed.). W. H. Freeman.",
      "Deisenroth, M. P., Faisal, A. A., & Ong, C. S. (2020). Mathematics for Machine Learning. Cambridge University Press."
    ],
    "pdf_filename": "IF1202-Silabus-Kalkulus-Multivariabel.pdf",
    "pdf_url": "silabus/IF1202-Silabus-Kalkulus-Multivariabel.pdf",
    "membuka_mk": [
      "IF2102",
      "IF3101",
      "IF3202"
    ],
    "pdf_size_kb": 87
  },
  {
    "kode": "IF1203",
    "nama": "Algoritma dan Struktur Data",
    "nama_inggris": "Algorithms and Data Structures",
    "kategori": "wajib",
    "tambahan_prasyarat": true,
    "semester": 2,
    "sks": 4,
    "rumpun": "Algoritma & Komputasi",
    "koordinator": "Dr. Eng. Fajar Nugroho, S.T., M.T.",
    "deskripsi": "Mata kuliah inti wajib ini membekali mahasiswa dengan kemampuan merancang, memilih, dan mengimplementasikan tipe data abstrak (ADT) dan struktur data fundamental beserta algoritma manipulasinya secara efisien dari sisi waktu dan memori. Menjadi prasyarat krusial bagi Analisis Algoritma, Sistem Operasi, Basis Data, PBO, dan seluruh jalur peminatan.",
    "prasyarat": [
      {
        "kode": "IF1102",
        "status": "Wajib Lulus (Min. C)"
      },
      {
        "kode": "IF1101",
        "status": "Wajib Lulus (Min. C)"
      }
    ],
    "catatan_prasyarat": "Mahasiswa wajib lulus Dasar Pemrograman dan Matematika Diskrit sebagai landasan koding dan pembuktian.",
    "capaian_pembelajaran": [
      {
        "kode": "CPMK-1",
        "cpl": "CPL-2",
        "deskripsi": "Mampu menganalisis efisiensi waktu dan ruang operasi struktur data menggunakan notasi asimtotik dasar dan manajemen memori dinamis."
      },
      {
        "kode": "CPMK-2",
        "cpl": "CPL-3",
        "deskripsi": "Mampu merancang dan mengimplementasikan struktur data linear (array dinamis, linked list, stack, queue, deque) sebagai Tipe Data Abstrak (ADT)."
      },
      {
        "kode": "CPMK-3",
        "cpl": "CPL-3",
        "deskripsi": "Mampu mengimplementasikan struktur data non-linear (pohon biner, BST, AVL/Red-Black Tree, heap, trie, dan tabel hash) dengan performa terjamin."
      },
      {
        "kode": "CPMK-4",
        "cpl": "CPL-3",
        "deskripsi": "Mampu merepresentasikan graf dan menerapkan algoritma pencarian (BFS, DFS), pengurutan efisien (Merge Sort, Quick Sort, Heap Sort), serta struktur Disjoint Set."
      }
    ],
    "silabus": [
      {
        "minggu": 1,
        "topik": "Tipe Data Abstrak (ADT) & Manajemen Memori C++",
        "submateri": "Abstraksi data, pointer, referensi, alokasi memori heap vs stack, dan pencegahan kebocoran memori.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 2,
        "topik": "Analisis Kompleksitas Dasar & Array Dinamis",
        "submateri": "Kompleksitas kasus terburuk/rata-rata, analisis amortisasi pada pertumbuhan vektor dinamis.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 3,
        "topik": "Senarai Berantai (Linked List)",
        "submateri": "Singly, Doubly, dan Circular Linked List; operasi penyisipan, penghapusan, dan perbandingan lokalitas cache.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 4,
        "topik": "Tumpukan (Stack) & Antrean (Queue / Deque)",
        "submateri": "Implementasi berbasis array melingkar dan linked list, evaluasi ekspresi postfix, serta simulasi antrean.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 5,
        "topik": "Pengurutan Efisien: Merge Sort & Quick Sort",
        "submateri": "Strategi bagi-dan-taklukkan, partisi Lomuto/Hoare, pemilihan pivot acak, dan stabilitas pengurutan.",
        "metode": "Kuliah & Kuis 1"
      },
      {
        "minggu": 6,
        "topik": "Pohon Biner & Binary Search Tree (BST)",
        "submateri": "Traversal preorder/inorder/postorder/level-order, pencarian, penyisipan, penghapusan, dan degenerasi BST.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 7,
        "topik": "Pohon Seimbang: AVL Tree & Pengantar Red-Black Tree",
        "submateri": "Faktor keseimbangan, rotasi tunggal dan ganda (LL, RR, LR, RL), serta jaminan tinggi O(log n).",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 8,
        "topik": "Ujian Tengah Semester (UTS)",
        "submateri": "Evaluasi konsep dan implementasi struktur data linear, pengurutan efisien, dan pohon pencarian.",
        "metode": "Ujian Praktik & Tertulis"
      },
      {
        "minggu": 9,
        "topik": "Binary Heap, Priority Queue, & Heap Sort",
        "submateri": "Representasi array lengkap, operasi sift-up/sift-down, build-heap O(n), dan antrean prioritas.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 10,
        "topik": "Tabel Hash (Hash Tables)",
        "submateri": "Desain fungsi hash, penanganan tabrakan (separate chaining, linear/quadratic probing, double hashing), dan rehashing.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 11,
        "topik": "Struktur Pohon Lanjut: Trie & B-Tree Dasar",
        "submateri": "Pohon prefiks (Trie) untuk pencarian string/autocomplete dan pengantar struktur B-Tree untuk indeks penyimpanan.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 12,
        "topik": "Representasi Graf & Penelusuran (BFS/DFS)",
        "submateri": "Adjacency matrix vs adjacency list, penelusuran BFS/DFS, deteksi siklus, dan pengurutan topologis.",
        "metode": "Kuliah & Kuis 2"
      },
      {
        "minggu": 13,
        "topik": "Algoritma Graf Dasar & Disjoint Set Union (DSU)",
        "submateri": "Union-by-rank dan path compression, algoritma Kruskal & Prim, serta lintasan terpendek Dijkstra.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 14,
        "topik": "Pengurutan Non-Perbandingan & Pencarian String",
        "submateri": "Counting Sort, Radix Sort, Bucket Sort, serta pengenalan algoritma pencocokan string KMP.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 15,
        "topik": "Evaluasi Proyek Besar Struktur Data",
        "submateri": "Presentasi, profiling memori dengan Valgrind, dan benchmark performa proyek sistem berbasis struktur data.",
        "metode": "Presentasi Proyek"
      },
      {
        "minggu": 16,
        "topik": "Ujian Akhir Semester (UAS)",
        "submateri": "Evaluasi komprehensif Heap, Hashing, Trie, Graf, DSU, dan pemilihan struktur data optimal.",
        "metode": "Ujian Praktik & Tertulis"
      }
    ],
    "tech_stack": [
      {
        "nama": "C++17 (g++)",
        "kategori": "Bahasa Pemrograman",
        "peran": "Implementasi struktur data tingkat rendah dengan kontrol memori eksplisit dan STL"
      },
      {
        "nama": "Python 3",
        "kategori": "Bahasa Pemrograman",
        "peran": "Prototyping cepat dan pembuatan skrip uji kasus benchmark"
      },
      {
        "nama": "Valgrind",
        "kategori": "Analisis Memori",
        "peran": "Deteksi kebocoran memori (memory leak) dan akses memori ilegal"
      },
      {
        "nama": "GDB",
        "kategori": "Debugger",
        "peran": "Pelacakan pointer, segmentation fault, dan inspeksi call stack"
      },
      {
        "nama": "CMake & Git",
        "kategori": "Build & VCS",
        "peran": "Otomasi kompilasi proyek C++ dan pengelolaan versi kode"
      }
    ],
    "evaluasi": [
      {
        "komponen": "Praktikum & Tugas Pemrograman",
        "bobot": "30%"
      },
      {
        "komponen": "Proyek Besar & Benchmark",
        "bobot": "20%"
      },
      {
        "komponen": "Ujian Tengah Semester (UTS)",
        "bobot": "25%"
      },
      {
        "komponen": "Ujian Akhir Semester (UAS)",
        "bobot": "25%"
      }
    ],
    "referensi": [
      "Weiss, M. A. (2014). Data Structures and Algorithm Analysis in C++ (4th ed.). Pearson.",
      "Sedgewick, R., & Wayne, K. (2011). Algorithms (4th ed.). Addison-Wesley.",
      "Goodrich, M. T., Tamassia, R., & Mount, D. M. (2011). Data Structures and Algorithms in C++ (2nd ed.). Wiley."
    ],
    "pdf_filename": "IF1203-Silabus-Algoritma-dan-Struktur-Data.pdf",
    "pdf_url": "silabus/IF1203-Silabus-Algoritma-dan-Struktur-Data.pdf",
    "membuka_mk": [
      "IF2103",
      "IF2104",
      "IF2201",
      "IF2202",
      "IF3101",
      "IF3104"
    ],
    "pdf_size_kb": 88
  },
  {
    "kode": "IF2101",
    "nama": "Arsitektur Komputer",
    "nama_inggris": "Computer Architecture",
    "kategori": "wajib",
    "tambahan_prasyarat": false,
    "semester": 3,
    "sks": 3,
    "rumpun": "Sistem & Infrastruktur Komputer",
    "koordinator": "Dr. Ir. Gunawan Santoso, M.T.",
    "deskripsi": "Mata kuliah ini mengupas tuntas cara kerja perangkat keras komputer modern dari level gerbang logika hingga arsitektur prosesor multicore. Mahasiswa mempelajari representasi data biner, Arsitektur Set Instruksi (ISA) RISC-V, perancangan datapath dan kontrol pipeline, hierarki memori (cache & virtual memory), subsistem I/O, serta paralelisme tingkat perangkat keras.",
    "prasyarat": [
      {
        "kode": "IF1101",
        "status": "Wajib Lulus (Min. C)"
      },
      {
        "kode": "IF1102",
        "status": "Wajib Lulus (Min. C)"
      }
    ],
    "catatan_prasyarat": "Membutuhkan penguasaan Aljabar Boolean (Matematika Diskrit) dan pemrograman C dasar.",
    "capaian_pembelajaran": [
      {
        "kode": "CPMK-1",
        "cpl": "CPL-1",
        "deskripsi": "Mampu menganalisis representasi data bilangan bulat (two's complement) dan titik mengambang (IEEE 754) serta kinerja prosesor menggunakan metrik CPI, waktu eksekusi, dan Hukum Amdahl."
      },
      {
        "kode": "CPMK-2",
        "cpl": "CPL-3",
        "deskripsi": "Mampu menerjemahkan konstruksi bahasa tingkat tinggi (C) ke dalam bahasa rakitan (Assembly) RISC-V termasuk pemanggilan prosedur dan konvensi stack."
      },
      {
        "kode": "CPMK-3",
        "cpl": "CPL-2",
        "deskripsi": "Mampu merancang dan menganalisis jalur data (datapath) prosesor siklus-tunggal serta pipeline 5-tahap beserta mekanisme penanganan data hazard dan control hazard."
      },
      {
        "kode": "CPMK-4",
        "cpl": "CPL-2",
        "deskripsi": "Mampu mengevaluasi desain hierarki memori (cache direct-mapped, set-associative, koherensi cache, dan memori virtual/TLB) serta dampaknya terhadap performa program."
      }
    ],
    "silabus": [
      {
        "minggu": 1,
        "topik": "Abstraksi Komputer & Evaluasi Kinerja",
        "submateri": "Organisasi von Neumann, delapan ide besar arsitektur komputer, metrik waktu CPU, CPI, daya, dan Hukum Amdahl.",
        "metode": "Kuliah & Diskusi"
      },
      {
        "minggu": 2,
        "topik": "Representasi Data & Aritmetika Komputer",
        "submateri": "Sistem bilangan biner/heksadesimal, komplemen dua, overflow, rangkaian ALU, dan standar titik mengambang IEEE 754.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 3,
        "topik": "Arsitektur Set Instruksi (ISA) RISC-V Bagian 1",
        "submateri": "Format instruksi (R, I, S, B), register file, operasi aritmetika-logika, dan akses memori load/store.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 4,
        "topik": "ISA RISC-V Bagian 2: Prosedur & Tumpukan",
        "submateri": "Percabangan kondisional, konvensi pemanggilan fungsi (ABI), frame stack, rekursi di assembly, dan proses kompilasi-linking.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 5,
        "topik": "Rangkaian Logika Kombinasional & Sekuensial",
        "submateri": "Multiplexer, decoder, flip-flop, register, finite state machine (FSM), dan pengenalan deskripsi perangkat keras Verilog.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 6,
        "topik": "Datapath & Unit Kontrol Prosesor Siklus Tunggal",
        "submateri": "Integrasi PC, Instruction Memory, Register File, ALU, Data Memory, dan sinyal kontrol jalur eksekusi instruksi.",
        "metode": "Kuliah & Kuis 1"
      },
      {
        "minggu": 7,
        "topik": "Pipelining Prosesor 5-Tahap",
        "submateri": "Tahapan IF, ID, EX, MEM, WB; peningkatan throughput; register antar-tahap; dan batas percepatan pipeline.",
        "metode": "Kuliah & Tutorial"
      },
      {
        "minggu": 8,
        "topik": "Ujian Tengah Semester (UTS)",
        "submateri": "Evaluasi metrik kinerja, representasi data, pemrograman assembly RISC-V, dan desain datapath.",
        "metode": "Ujian Tertulis"
      },
      {
        "minggu": 9,
        "topik": "Bahaya Pipeline (Hazards) & Prediksi Cabang",
        "submateri": "Structural, data, dan control hazards; forwarding/bypassing; stalling; serta prediktor cabang statis & dinamis (2-bit).",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 10,
        "topik": "Eksekusi Superskalar & Out-of-Order",
        "submateri": "Instruction-Level Parallelism (ILP), register renaming, algoritma Tomasulo, dan eksekusi spekulatif.",
        "metode": "Kuliah & Diskusi"
      },
      {
        "minggu": 11,
        "topik": "Hierarki Memori & Prinsip Lokalitas",
        "submateri": "Lokalitas temporal & spasial, teknologi SRAM/DRAM/SSD, organisasi cache (direct-mapped, set-associative, fully associative).",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 12,
        "topik": "Optimasi Kinerja Cache & Kebijakan Penulisan",
        "submateri": "Write-through vs write-back, penggantian LRU, analisis AMAT, 3C misses, dan cache-friendly programming.",
        "metode": "Kuliah & Kuis 2"
      },
      {
        "minggu": 13,
        "topik": "Memori Virtual & TLB",
        "submateri": "Translasi alamat maya ke fisik, tabel halaman (page table), Translation Lookaside Buffer (TLB), dan proteksi memori.",
        "metode": "Kuliah & Tutorial"
      },
      {
        "minggu": 14,
        "topik": "Subsistem I/O, Bus, & Interupsi",
        "submateri": "Memory-mapped I/O, polling vs interrupt-driven I/O, Direct Memory Access (DMA), dan arsitektur penyimpanan RAID.",
        "metode": "Kuliah & Diskusi"
      },
      {
        "minggu": 15,
        "topik": "Arsitektur Multicore, SIMD, & Pengantar GPU",
        "submateri": "Taksonomi Flynn, vektorisasi SIMD, protokol koherensi cache (MESI), dan arsitektur akselerator GPU modern.",
        "metode": "Kuliah & Demo Lab"
      },
      {
        "minggu": 16,
        "topik": "Ujian Akhir Semester (UAS)",
        "submateri": "Evaluasi menyeluruh pipelining, hazards, hierarki memori/cache, memori virtual, I/O, dan arsitektur paralel.",
        "metode": "Ujian Tertulis"
      }
    ],
    "tech_stack": [
      {
        "nama": "RISC-V Assembly",
        "kategori": "Bahasa Rakitan",
        "peran": "Pemrograman tingkat instruksi mesin dan analisis konvensi pemanggilan"
      },
      {
        "nama": "RARS Simulator",
        "kategori": "Simulator",
        "peran": "Eksekusi, inspeksi register, dan debugging program RISC-V"
      },
      {
        "nama": "Logisim-evolution",
        "kategori": "Simulasi Digital",
        "peran": "Perancangan visual rangkaian ALU, register, dan datapath prosesor"
      },
      {
        "nama": "Verilog (Icarus Verilog)",
        "kategori": "HDL",
        "peran": "Pemodelan dan simulasi modul perangkat keras digital secara deskriptif"
      },
      {
        "nama": "Bahasa C & Objdump",
        "kategori": "Toolchain",
        "peran": "Membandingkan kode C dengan keluaran assembly dan efek lokalitas cache"
      }
    ],
    "evaluasi": [
      {
        "komponen": "Praktikum Assembly & Simulasi Hardware",
        "bobot": "25%"
      },
      {
        "komponen": "Tugas & Kuis",
        "bobot": "15%"
      },
      {
        "komponen": "Ujian Tengah Semester (UTS)",
        "bobot": "30%"
      },
      {
        "komponen": "Ujian Akhir Semester (UAS)",
        "bobot": "30%"
      }
    ],
    "referensi": [
      "Patterson, D. A., & Hennessy, J. L. (2021). Computer Organization and Design RISC-V Edition (2nd ed.). Morgan Kaufmann.",
      "Bryant, R. E., & O'Hallaron, D. R. (2016). Computer Systems: A Programmer's Perspective (3rd ed.). Pearson.",
      "Harris, S. L., & Harris, D. (2021). Digital Design and Computer Architecture: RISC-V Edition. Morgan Kaufmann."
    ],
    "pdf_filename": "IF2101-Silabus-Arsitektur-Komputer.pdf",
    "pdf_url": "silabus/IF2101-Silabus-Arsitektur-Komputer.pdf",
    "membuka_mk": [
      "IF2202",
      "IF3103"
    ],
    "pdf_size_kb": 88
  },
  {
    "kode": "IF2102",
    "nama": "Teori Peluang dan Proses Stokastik",
    "nama_inggris": "Probability Theory and Stochastic Processes",
    "kategori": "wajib",
    "tambahan_prasyarat": false,
    "semester": 3,
    "sks": 3,
    "rumpun": "Fondasi Matematika & Sains Data",
    "koordinator": "Dr. Arif Rahman Hakim, M.Si.",
    "deskripsi": "Mata kuliah ini memberikan pemahaman formal tentang pemodelan ketidakpastian dan proses acak yang berubah terhadap waktu. Mencakup aksioma probabilitas, peluang bersyarat dan Teorema Bayes, peubah acak diskrit dan kontinu, distribusi bersama, teorema limit, hingga proses stokastik (rantai Markov, proses Poisson, dan model antrean) untuk aplikasi jaringan, AI, dan bioinformatika.",
    "prasyarat": [
      {
        "kode": "IF1101",
        "status": "Wajib Lulus (Min. C)"
      },
      {
        "kode": "IF1202",
        "status": "Wajib Lulus (Min. C)"
      }
    ],
    "catatan_prasyarat": "Membutuhkan kombinatorika (Matematika Diskrit) serta integrasi multivariabel (Kalkulus Multivariabel).",
    "capaian_pembelajaran": [
      {
        "kode": "CPMK-1",
        "cpl": "CPL-1",
        "deskripsi": "Mampu memodelkan kejadian acak menggunakan ruang sampel, aksioma Kolmogorov, peluang bersyarat, independensi, dan inferensi berbasis Teorema Bayes."
      },
      {
        "kode": "CPMK-2",
        "cpl": "CPL-1",
        "deskripsi": "Mampu menganalisis peubah acak diskrit, kontinu, serta distribusi bersama (marginal, bersyarat, kovarians, dan korelasi) beserta ekspektasi dan variansinya."
      },
      {
        "kode": "CPMK-3",
        "cpl": "CPL-2",
        "deskripsi": "Mampu menerapkan ketaksamaan probabilistik (Markov, Chebyshev), Hukum Bilangan Besar, dan Teorema Limit Pusat dalam analisis sistem komputasi."
      },
      {
        "kode": "CPMK-4",
        "cpl": "CPL-2",
        "deskripsi": "Mampu memodelkan dan mensimulasikan proses stokastik (Rantai Markov waktu diskrit/kontinu, Proses Poisson, dan sistem antrean M/M/1) untuk evaluasi kinerja sistem."
      }
    ],
    "silabus": [
      {
        "minggu": 1,
        "topik": "Ruang Sampel & Aksioma Probabilitas",
        "submateri": "Kejadian, aljabar sigma dasar, aksioma Kolmogorov, sifat peluang, dan peluang kombinatorial.",
        "metode": "Kuliah & Latihan"
      },
      {
        "minggu": 2,
        "topik": "Peluang Bersyarat, Independensi, & Teorema Bayes",
        "submateri": "Aturan perkalian, hukum peluang total, inferensi Bayesian, dan aplikasi pada filter spam/diagnostik.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 3,
        "topik": "Peubah Acak Diskrit & Distribusi Utama",
        "submateri": "PMF, CDF, distribusi Bernoulli, Binomial, Geometrik, Binomial Negatif, dan Poisson beserta ekspektasi/variansi.",
        "metode": "Kuliah & Tutorial"
      },
      {
        "minggu": 4,
        "topik": "Peubah Acak Kontinu & Fungsi Kepadatan",
        "submateri": "PDF, distribusi Seragam, Eksponensial (sifat memoryless), Normal/Gaussian, Gamma, dan Beta.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 5,
        "topik": "Distribusi Bersama, Marginal, & Bersyarat",
        "submateri": "PMF/PDF bersama, independensi peubah acak, ekspektasi bersyarat, dan transformasi fungsi peubah acak.",
        "metode": "Kuliah & Kuis 1"
      },
      {
        "minggu": 6,
        "topik": "Kovarians, Korelasi, & Fungsi Pembangkit Momen",
        "submateri": "Koefisien korelasi Pearson, distribusi Normal Multivariat, MGF, dan penjumlahan peubah acak independen.",
        "metode": "Kuliah & Latihan"
      },
      {
        "minggu": 7,
        "topik": "Ketaksamaan Probabilistik & Teorema Limit",
        "submateri": "Ketaksamaan Markov, Chebyshev, Chernoff, Hukum Bilangan Besar (LLN), dan Teorema Limit Pusat (CLT).",
        "metode": "Kuliah & Simulasi"
      },
      {
        "minggu": 8,
        "topik": "Ujian Tengah Semester (UTS)",
        "submateri": "Evaluasi materi Minggu 1–7 (Aksioma Peluang, Bayes, Peubah Acak Tunggal/Bersama, dan Teorema Limit).",
        "metode": "Ujian Tertulis"
      },
      {
        "minggu": 9,
        "topik": "Pengantar Proses Stokastik & Rantai Markov Waktu Diskrit",
        "submateri": "Definisi proses stokastik, sifat Markov, matriks transisi, persamaan Chapman-Kolmogorov, dan graf transisi.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 10,
        "topik": "Klasifikasi Keadaan & Distribusi Stasioner Markov",
        "submateri": "Keadaan rekuren/transien, periodisitas, ergodisitas, distribusi limit, dan aplikasi pada PageRank & model bahasa.",
        "metode": "Kuliah & Tutorial"
      },
      {
        "minggu": 11,
        "topik": "Hidden Markov Model (HMM) Dasar",
        "submateri": "Keadaan tersembunyi, matriks emisi, evaluasi likelihood (algoritma Forward), dan decoding Viterbi.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 12,
        "topik": "Proses Poisson & Proses Pembaruan",
        "submateri": "Sifat proses Poisson homogen, waktu antar-kedatangan eksponensial, penggabungan/pemecahan aliran Poisson.",
        "metode": "Kuliah & Kuis 2"
      },
      {
        "minggu": 13,
        "topik": "Rantai Markov Waktu Kontinu (CTMC)",
        "submateri": "Matriks laju transisi (generator), proses kelahiran-kematian (birth-death process), dan distribusi keseimbangan.",
        "metode": "Kuliah & Latihan"
      },
      {
        "minggu": 14,
        "topik": "Teori Antrean & Kinerja Sistem Komputasi",
        "submateri": "Notasi Kendall, Hukum Little, analisis sistem antrean M/M/1, M/M/c, dan M/M/1/K pada server jaringan.",
        "metode": "Kuliah & Simulasi"
      },
      {
        "minggu": 15,
        "topik": "Simulasi Monte Carlo & Pengantar MCMC",
        "submateri": "Pembangkitan bilangan acak, estimasi Monte Carlo, dan pengenalan Markov Chain Monte Carlo (Metropolis-Hastings).",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 16,
        "topik": "Ujian Akhir Semester (UAS)",
        "submateri": "Evaluasi menyeluruh Rantai Markov, HMM, Proses Poisson, CTMC, Teori Antrean, dan Monte Carlo.",
        "metode": "Ujian Tertulis"
      }
    ],
    "tech_stack": [
      {
        "nama": "Python 3",
        "kategori": "Bahasa Pemrograman",
        "peran": "Implementasi simulasi probabilistik, Rantai Markov, dan Monte Carlo"
      },
      {
        "nama": "NumPy & SciPy.stats",
        "kategori": "Pustaka",
        "peran": "Distribusi peluang diskrit/kontinu, operasi matriks transisi, dan sampling acak"
      },
      {
        "nama": "SimPy",
        "kategori": "Simulasi Diskrit",
        "peran": "Pemodelan dan eksperimen simulasi kejadian diskrit untuk sistem antrean"
      },
      {
        "nama": "Jupyter Notebook",
        "kategori": "Lingkungan Kerja",
        "peran": "Dokumentasi komputasi stokastik dan visualisasi konvergensi empiris"
      }
    ],
    "evaluasi": [
      {
        "komponen": "Tugas Analitik & Simulasi",
        "bobot": "25%"
      },
      {
        "komponen": "Kuis (2 kali)",
        "bobot": "15%"
      },
      {
        "komponen": "Ujian Tengah Semester (UTS)",
        "bobot": "30%"
      },
      {
        "komponen": "Ujian Akhir Semester (UAS)",
        "bobot": "30%"
      }
    ],
    "referensi": [
      "Ross, S. M. (2019). Introduction to Probability Models (12th ed.). Academic Press.",
      "Bertsekas, D. P., & Tsitsiklis, J. N. (2008). Introduction to Probability (2nd ed.). Athena Scientific.",
      "Pishro-Nik, H. (2014). Introduction to Probability, Statistics, and Random Processes. Kappa Research."
    ],
    "pdf_filename": "IF2102-Silabus-Teori-Peluang-dan-Proses-Stokastik.pdf",
    "pdf_url": "silabus/IF2102-Silabus-Teori-Peluang-dan-Proses-Stokastik.pdf",
    "membuka_mk": [
      "IF2203",
      "IF3201",
      "IF3202"
    ],
    "pdf_size_kb": 88
  },
  {
    "kode": "IF2103",
    "nama": "Basis Data",
    "nama_inggris": "Database Systems",
    "kategori": "wajib",
    "tambahan_prasyarat": true,
    "semester": 3,
    "sks": 3,
    "rumpun": "Rekayasa Data & Sistem Informasi",
    "koordinator": "Dr. Dian Permatasari, S.Kom., M.T.",
    "deskripsi": "Mata kuliah wajib ini mengajarkan prinsip perancangan, implementasi, dan pengelolaan sistem manajemen basis data (DBMS) relasional maupun pengantar NoSQL. Menjadi prasyarat esensial bagi Geoinformatika (basis data spasial) dan Rekayasa Perangkat Lunak, mencakup pemodelan ER, aljabar relasional, SQL lanjut, normalisasi, indeksasi, serta manajemen transaksi ACID.",
    "prasyarat": [
      {
        "kode": "IF1203",
        "status": "Wajib Lulus (Min. C)"
      },
      {
        "kode": "IF1101",
        "status": "Wajib Lulus (Min. C)"
      }
    ],
    "catatan_prasyarat": "Membutuhkan dasar struktur data (pohon indeks/hashing) dan himpunan/relasi (Matematika Diskrit). Prasyarat wajib untuk Geoinformatika dan RPL.",
    "capaian_pembelajaran": [
      {
        "kode": "CPMK-1",
        "cpl": "CPL-3",
        "deskripsi": "Mampu merancang skema konseptual (Diagram ER/EER) dan mentransformasikannya ke skema relasional yang ternormalisasi (hingga BCNF) tanpa anomali data."
      },
      {
        "kode": "CPMK-2",
        "cpl": "CPL-3",
        "deskripsi": "Mampu merumuskan kueri kompleks menggunakan Aljabar Relasional dan bahasa SQL (DDL, DML, agregasi, subquery, CTE, window functions, trigger, dan view)."
      },
      {
        "kode": "CPMK-3",
        "cpl": "CPL-2",
        "deskripsi": "Mampu menganalisis penyimpanan fisik, struktur indeks (B+ Tree dan Hash Index), serta membaca rencana eksekusi kueri (EXPLAIN ANALYZE) untuk optimasi performa."
      },
      {
        "kode": "CPMK-4",
        "cpl": "CPL-3",
        "deskripsi": "Mampu menerapkan mekanisme transaksi (ACID), kontrol konkurensi (locking & MVCC), pemulihan kegagalan, serta memahami karakteristik basis data NoSQL."
      }
    ],
    "silabus": [
      {
        "minggu": 1,
        "topik": "Arsitektur Sistem Basis Data & Model Data",
        "submateri": "Peran DBMS, independensi data, arsitektur tiga skema, dan perbandingan model data relasional vs non-relasional.",
        "metode": "Kuliah & Diskusi"
      },
      {
        "minggu": 2,
        "topik": "Pemodelan Konseptual: Entity-Relationship (ER & EER)",
        "submateri": "Entitas, atribut, relasi, kardinalitas, entitas lemah, spesialisasi/generalisasi, dan studi kasus pemodelan bisnis.",
        "metode": "Kuliah & Studio Desain"
      },
      {
        "minggu": 3,
        "topik": "Model Relasional & Pemetaan ER ke Skema Tabel",
        "submateri": "Kunci primer, kunci asing, integritas entitas dan referensial, serta aturan translasi EER ke skema relasional.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 4,
        "topik": "Aljabar Relasional",
        "submateri": "Operasi seleksi, proyeksi, gabungan (join), himpunan, pembagian, dan formulasi kueri formal.",
        "metode": "Kuliah & Tutorial"
      },
      {
        "minggu": 5,
        "topik": "SQL Dasar & DDL/DML",
        "submateri": "Pembuatan tabel, constraint, manipulasi data, multi-table JOIN, agregasi GROUP BY/HAVING, dan penanganan NULL.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 6,
        "topik": "SQL Lanjut: Subquery, CTE, Window Functions, & View",
        "submateri": "Common Table Expressions, kueri rekursif, fungsi jendela analitik, view, stored procedure, dan trigger.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 7,
        "topik": "Ketergantungan Fungsional & Normalisasi",
        "submateri": "Aksioma Armstrong, 1NF, 2NF, 3NF, BCNF, lossless-join decomposition, dan dependency preservation.",
        "metode": "Kuliah & Kuis 1"
      },
      {
        "minggu": 8,
        "topik": "Ujian Tengah Semester (UTS)",
        "submateri": "Evaluasi pemodelan ER, aljabar relasional, kueri SQL, dan perancangan normalisasi skema.",
        "metode": "Ujian Tertulis & Praktik"
      },
      {
        "minggu": 9,
        "topik": "Organisasi Penyimpanan & Indeksasi B+ Tree",
        "submateri": "Struktur halaman disk, buffer pool, indeks klaster vs non-klaster, struktur B+ Tree, dan indeks komposit.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 10,
        "topik": "Pemrosesan & Optimasi Kueri",
        "submateri": "Algoritma join (nested-loop, hash join, merge join), estimasi biaya, dan analisis rencana eksekusi (EXPLAIN ANALYZE).",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 11,
        "topik": "Manajemen Transaksi & Properti ACID",
        "submateri": "Konsep atomisitas, konsistensi, isolasi, durabilitas; jadwal serializable; serta tingkat isolasi SQL.",
        "metode": "Kuliah & Diskusi"
      },
      {
        "minggu": 12,
        "topik": "Kontrol Konkurensi & Pemulihan (Recovery)",
        "submateri": "Two-Phase Locking (2PL), deadlock, Multi-Version Concurrency Control (MVCC), dan Write-Ahead Logging (WAL/ARIES).",
        "metode": "Kuliah & Kuis 2"
      },
      {
        "minggu": 13,
        "topik": "Keamanan Basis Data & Integrasi Aplikasi",
        "submateri": "Kontrol akses berbasis peran (RBAC), pencegahan SQL Injection dengan prepared statements, dan pengenalan ORM.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 14,
        "topik": "Basis Data NoSQL & Ekstensi Data Modern",
        "submateri": "Basis data dokumen, key-value, grafik, kolom lebar, JSONB di PostgreSQL, serta pengenalan tipe data spasial.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 15,
        "topik": "Presentasi Proyek Perancangan & Tuning Basis Data",
        "submateri": "Pemaparan skema basis data, skrip migrasi, kueri analitik, dan bukti optimasi indeks pada dataset besar.",
        "metode": "Presentasi Proyek"
      },
      {
        "minggu": 16,
        "topik": "Ujian Akhir Semester (UAS)",
        "submateri": "Evaluasi menyeluruh indeksasi, optimasi kueri, transaksi, konkurensi, pemulihan, dan arsitektur NoSQL.",
        "metode": "Ujian Tertulis"
      }
    ],
    "tech_stack": [
      {
        "nama": "PostgreSQL",
        "kategori": "DBMS Relasional",
        "peran": "Sistem manajemen basis data utama untuk praktik SQL, indeksasi, MVCC, dan JSONB"
      },
      {
        "nama": "SQL (ANSI & PL/pgSQL)",
        "kategori": "Bahasa Kueri",
        "peran": "Definisi skema, kueri analitik lanjut, fungsi tersimpan, dan trigger"
      },
      {
        "nama": "DBeaver / pgAdmin 4",
        "kategori": "Perangkat Administrasi",
        "peran": "Eksplorasi skema, visualisasi rencana eksekusi (EXPLAIN), dan administrasi server"
      },
      {
        "nama": "dbdiagram.io / Draw.io",
        "kategori": "Pemodelan",
        "peran": "Perancangan Diagram Entity-Relationship (ERD) dan skema relasional"
      },
      {
        "nama": "Docker",
        "kategori": "Kontainerisasi",
        "peran": "Penyediaan instans PostgreSQL yang seragam dan terisolasi saat praktikum"
      }
    ],
    "evaluasi": [
      {
        "komponen": "Praktikum SQL & Desain Skema",
        "bobot": "25%"
      },
      {
        "komponen": "Proyek Besar Basis Data",
        "bobot": "25%"
      },
      {
        "komponen": "Ujian Tengah Semester (UTS)",
        "bobot": "25%"
      },
      {
        "komponen": "Ujian Akhir Semester (UAS)",
        "bobot": "25%"
      }
    ],
    "referensi": [
      "Silberschatz, A., Korth, H. F., & Sudarshan, S. (2020). Database System Concepts (7th ed.). McGraw-Hill.",
      "Elmasri, R., & Navathe, S. B. (2016). Fundamentals of Database Systems (7th ed.). Pearson.",
      "Kleppmann, M. (2017). Designing Data-Intensive Applications. O'Reilly Media."
    ],
    "pdf_filename": "IF2103-Silabus-Basis-Data.pdf",
    "pdf_url": "silabus/IF2103-Silabus-Basis-Data.pdf",
    "membuka_mk": [
      "IF3102",
      "IF3104"
    ],
    "pdf_size_kb": 88
  },
  {
    "kode": "IF2104",
    "nama": "Pemrograman Berorientasi Objek",
    "nama_inggris": "Object-Oriented Programming",
    "kategori": "wajib",
    "tambahan_prasyarat": true,
    "semester": 3,
    "sks": 3,
    "rumpun": "Pemrograman & Rekayasa Perangkat Lunak",
    "koordinator": "Yudhistira Pratama, S.T., M.Sc.",
    "deskripsi": "Mata kuliah wajib ini membekali mahasiswa dengan paradigma pemrograman berorientasi objek (PBO) untuk membangun perangkat lunak berskala menengah hingga besar yang modular, mudah dipelihara, dan dapat diperluas. Menjadi prasyarat utama bagi Rekayasa Perangkat Lunak melalui penguasaan enkapsulasi, pewarisan, polimorfisme, prinsip SOLID, pola desain dasar, dan pengujian unit.",
    "prasyarat": [
      {
        "kode": "IF1203",
        "status": "Wajib Lulus (Min. C)"
      }
    ],
    "catatan_prasyarat": "Membutuhkan penguasaan Algoritma dan Struktur Data. Merupakan prasyarat wajib bagi Rekayasa Perangkat Lunak.",
    "capaian_pembelajaran": [
      {
        "kode": "CPMK-1",
        "cpl": "CPL-3",
        "deskripsi": "Mampu memodelkan domain permasalahan dunia nyata menjadi kelas, objek, relasi (asosiasi, agregasi, komposisi), dan diagram kelas UML."
      },
      {
        "kode": "CPMK-2",
        "cpl": "CPL-3",
        "deskripsi": "Mampu menerapkan empat pilar PBO (abstraksi, enkapsulasi, pewarisan, polimorfisme), antarmuka, dan pemrograman generik secara tepat."
      },
      {
        "kode": "CPMK-3",
        "cpl": "CPL-3",
        "deskripsi": "Mampu menerapkan prinsip desain SOLID, penanganan eksepsi yang bersih, koleksi standar, serta pola desain (Design Patterns) fundamental."
      },
      {
        "kode": "CPMK-4",
        "cpl": "CPL-4",
        "deskripsi": "Mampu mengembangkan aplikasi berorientasi objek lengkap dengan pengujian unit otomatis, manajemen dependensi, dan refactoring berkala."
      }
    ],
    "silabus": [
      {
        "minggu": 1,
        "topik": "Paradigma Berorientasi Objek & Ekosistem Java",
        "submateri": "Perbandingan prosedural vs PBO, arsitektur JVM, kelas, objek, konstruktor, dan siklus hidup objek.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 2,
        "topik": "Enkapsulasi, Pengubah Akses, & Invarian Kelas",
        "submateri": "Information hiding, modifier public/private/protected, properti immutable, dan desain API kelas yang aman.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 3,
        "topik": "Relasi Antar Kelas & Diagram Kelas UML",
        "submateri": "Asosiasi, agregasi, komposisi, dependensi, multiplisitas, dan pemodelan visual dengan PlantUML.",
        "metode": "Kuliah & Studio Desain"
      },
      {
        "minggu": 4,
        "topik": "Pewarisan (Inheritance) vs Komposisi",
        "submateri": "Superclass/subclass, method overriding, kata kunci super, bahaya pewarisan berlebihan, dan favor composition over inheritance.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 5,
        "topik": "Polimorfisme, Kelas Abstrak, & Interface",
        "submateri": "Dynamic dispatch, kontrak perilaku dengan interface, default method, dan pemrograman terhadap abstraksi.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 6,
        "topik": "Penanganan Eksepsi & Kontrak Program",
        "submateri": "Hierarki Exception di Java, checked vs unchecked exception, custom exception, dan defensif programming.",
        "metode": "Kuliah & Kuis 1"
      },
      {
        "minggu": 7,
        "topik": "Pemrograman Generik & Java Collections Framework",
        "submateri": "Type parameters, bounded wildcards, List, Set, Map, Comparator, serta kompleksitas struktur koleksi.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 8,
        "topik": "Ujian Tengah Semester (UTS)",
        "submateri": "Evaluasi pemodelan UML, pilar PBO, interface, eksepsi, dan pemrograman generik.",
        "metode": "Ujian Praktik & Tertulis"
      },
      {
        "minggu": 9,
        "topik": "Prinsip Desain SOLID",
        "submateri": "Single Responsibility, Open-Closed, Liskov Substitution, Interface Segregation, dan Dependency Inversion dengan studi refactor.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 10,
        "topik": "Pola Desain Kreasi & Struktural",
        "submateri": "Factory Method, Builder, Singleton (dan batasannya), Adapter, Decorator, serta Facade.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 11,
        "topik": "Pola Desain Perilaku (Behavioral Patterns)",
        "submateri": "Strategy, Observer, Command, dan Template Method untuk arsitektur aplikasi yang fleksibel.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 12,
        "topik": "Pengujian Unit (JUnit 5) & Mocking Dasar",
        "submateri": "Test-Driven Development (TDD) dasar, assertions, cakupan uji, dan isolasi dependensi.",
        "metode": "Kuliah & Kuis 2"
      },
      {
        "minggu": 13,
        "topik": "Pemrograman Fungsional di PBO: Lambda & Stream API",
        "submateri": "Functional interfaces, ekspresi lambda, pipeline Stream (filter, map, reduce), dan kelas Optional.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 14,
        "topik": "Serialisasi Data, Konkurensi Dasar, & Antarmuka Grafis",
        "submateri": "Persistensi objek ke JSON, pengantar multithreading Java, dan arsitektur MVC sederhana.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 15,
        "topik": "Demonstrasi Proyek Besar PBO & Code Audit",
        "submateri": "Presentasi aplikasi berbasis desain SOLID & pola desain, demo unit test, dan tinjauan kualitas kode.",
        "metode": "Presentasi Proyek"
      },
      {
        "minggu": 16,
        "topik": "Ujian Akhir Semester (UAS)",
        "submateri": "Evaluasi komprehensif prinsip SOLID, Design Patterns, pengujian unit, dan perancangan sistem PBO.",
        "metode": "Ujian Praktik & Tertulis"
      }
    ],
    "tech_stack": [
      {
        "nama": "Java 21 (LTS)",
        "kategori": "Bahasa Pemrograman",
        "peran": "Bahasa utama berorientasi objek bertipe kuat untuk implementasi SOLID & pola desain"
      },
      {
        "nama": "IntelliJ IDEA",
        "kategori": "IDE",
        "peran": "Pengembangan, inspeksi refactoring otomatis, dan debugging proyek Java"
      },
      {
        "nama": "JUnit 5",
        "kategori": "Pengujian",
        "peran": "Kerangka kerja pengujian unit otomatis untuk verifikasi perilaku kelas"
      },
      {
        "nama": "Apache Maven",
        "kategori": "Build Tool",
        "peran": "Manajemen siklus build dan dependensi pustaka proyek"
      },
      {
        "nama": "PlantUML & Git",
        "kategori": "Pemodelan & VCS",
        "peran": "Pembuatan diagram kelas/urutan UML sebagai kode dan kolaborasi repositori"
      }
    ],
    "evaluasi": [
      {
        "komponen": "Praktikum & Latihan Desain",
        "bobot": "25%"
      },
      {
        "komponen": "Proyek Besar Aplikasi PBO",
        "bobot": "25%"
      },
      {
        "komponen": "Ujian Tengah Semester (UTS)",
        "bobot": "25%"
      },
      {
        "komponen": "Ujian Akhir Semester (UAS)",
        "bobot": "25%"
      }
    ],
    "referensi": [
      "Bloch, J. (2018). Effective Java (3rd ed.). Addison-Wesley.",
      "Freeman, E., & Robson, E. (2020). Head First Design Patterns (2nd ed.). O'Reilly Media.",
      "Martin, R. C. (2017). Clean Architecture: A Craftsman's Guide to Software Structure and Design. Prentice Hall."
    ],
    "pdf_filename": "IF2104-Silabus-Pemrograman-Berorientasi-Objek.pdf",
    "pdf_url": "silabus/IF2104-Silabus-Pemrograman-Berorientasi-Objek.pdf",
    "membuka_mk": [
      "IF3104"
    ],
    "pdf_size_kb": 88
  },
  {
    "kode": "IF2201",
    "nama": "Analisis Algoritma",
    "nama_inggris": "Algorithm Analysis and Design",
    "kategori": "wajib",
    "tambahan_prasyarat": false,
    "semester": 4,
    "sks": 3,
    "rumpun": "Algoritma & Komputasi",
    "koordinator": "Prof. Dr. Ir. Agung Darmawan, M.Sc.",
    "deskripsi": "Mata kuliah inti ini mendalami teknik perancangan algoritma tingkat lanjut serta analisis matematis terhadap kebenaran dan efisiensi sumber daya komputasi. Mahasiswa menguasai strategi divide-and-conquer, algoritma greedy, pemrograman dinamis, algoritma graf lanjut, aliran jaringan, algoritma teracak, hingga teori kompleksitas NP-Completeness dan aproksimasi.",
    "prasyarat": [
      {
        "kode": "IF1203",
        "status": "Wajib Lulus (Min. C)"
      },
      {
        "kode": "IF1101",
        "status": "Wajib Lulus (Min. C)"
      }
    ],
    "catatan_prasyarat": "Membutuhkan penguasaan struktur data serta induksi matematika dan relasi rekurensi.",
    "capaian_pembelajaran": [
      {
        "kode": "CPMK-1",
        "cpl": "CPL-1",
        "deskripsi": "Mampu menganalisis kompleksitas waktu dan ruang algoritma iteratif maupun rekursif secara formal menggunakan notasi asimtotik, Teorema Master, dan analisis amortisasi."
      },
      {
        "kode": "CPMK-2",
        "cpl": "CPL-2",
        "deskripsi": "Mampu merancang solusi optimal dan membuktikan kebenarannya menggunakan paradigma Divide-and-Conquer, Greedy, dan Dynamic Programming."
      },
      {
        "kode": "CPMK-3",
        "cpl": "CPL-2",
        "deskripsi": "Mampu menerapkan algoritma graf tingkat lanjut (Bellman-Ford, Floyd-Warshall, SCC, dan Maximum Flow) untuk menyelesaikan masalah jaringan kompleks."
      },
      {
        "kode": "CPMK-4",
        "cpl": "CPL-1",
        "deskripsi": "Mampu mengklasifikasikan tingkat kesulitan persoalan komputasi (kelas P, NP, NP-Complete) menggunakan reduksi polinomial serta merancang algoritma aproksimasi atau backtracking."
      }
    ],
    "silabus": [
      {
        "minggu": 1,
        "topik": "Analisis Asimtotik & Pembuktian Kebenaran",
        "submateri": "Notasi O, Ω, Θ, o, ω; pertumbuhan fungsi; loop invariant; dan model mesin RAM.",
        "metode": "Kuliah & Tutorial"
      },
      {
        "minggu": 2,
        "topik": "Penyelesaian Rekurensi & Teorema Master",
        "submateri": "Metode substitusi, pohon rekursi, Teorema Master, dan analisis algoritma divide-and-conquer.",
        "metode": "Kuliah & Latihan"
      },
      {
        "minggu": 3,
        "topik": "Paradigma Divide-and-Conquer Lanjut",
        "submateri": "Perkalian bilangan besar Karatsuba, perkalian matriks Strassen, Closest Pair of Points, dan seleksi median waktu linear.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 4,
        "topik": "Algoritma Greedy & Pembuktian Optimalitas",
        "submateri": "Properti pilihan greedy, argumen pertukaran (exchange argument), penjadwalan aktivitas, Huffman coding, dan fractional knapsack.",
        "metode": "Kuliah & Tutorial"
      },
      {
        "minggu": 5,
        "topik": "Pemrograman Dinamis (Dynamic Programming) Bagian 1",
        "submateri": "Substruktur optimal, submasalah tumpang tindih, memoization vs tabulasi, 0/1 Knapsack, dan Coin Change.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 6,
        "topik": "Pemrograman Dinamis Bagian 2: Sekuens & Graf",
        "submateri": "Longest Common Subsequence (LCS), Edit Distance (Levenshtein), Matrix Chain Multiplication, dan DP pada pohon.",
        "metode": "Kuliah & Kuis 1"
      },
      {
        "minggu": 7,
        "topik": "Analisis Amortisasi",
        "submateri": "Metode agregat, metode akuntansi, metode potensial, serta aplikasi pada tabel dinamis dan Fibonacci Heap.",
        "metode": "Kuliah & Latihan"
      },
      {
        "minggu": 8,
        "topik": "Ujian Tengah Semester (UTS)",
        "submateri": "Evaluasi materi Minggu 1–7 (Asimtotik, Rekurensi, Divide-and-Conquer, Greedy, DP, dan Amortisasi).",
        "metode": "Ujian Tertulis"
      },
      {
        "minggu": 9,
        "topik": "Algoritma Graf Lanjut: Komponen Terhubung Kuat",
        "submateri": "Klasifikasi sisi DFS, algoritma Kosaraju dan Tarjan untuk Strongly Connected Components, serta articulation points.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 10,
        "topik": "Lintasan Terpendek Lanjut",
        "submateri": "Algoritma Bellman-Ford untuk bobot negatif, deteksi siklus negatif, Floyd-Warshall (all-pairs), dan algoritma Johnson.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 11,
        "topik": "Aliran Maksimum (Maximum Flow) & Pencocokan Bipartit",
        "submateri": "Jaringan aliran, graf residu, Teorema Max-Flow Min-Cut, metode Ford-Fulkerson, Edmonds-Karp, dan aplikasi matching.",
        "metode": "Kuliah & Tutorial"
      },
      {
        "minggu": 12,
        "topik": "Backtracking & Branch-and-Bound",
        "submateri": "Ruang status pencarian, fungsi pembatas (bounding), pemangkasan cabang, N-Queens, dan Traveling Salesperson Problem (TSP).",
        "metode": "Kuliah & Kuis 2"
      },
      {
        "minggu": 13,
        "topik": "Teori Kompleksitas: Kelas P, NP, & NP-Complete",
        "submateri": "Masalah keputusan, verifikasi polinomial, reduksi polinomial, Teorema Cook-Levin, dan bukti reduksi (3-SAT, Clique, Vertex Cover).",
        "metode": "Kuliah & Diskusi"
      },
      {
        "minggu": 14,
        "topik": "Algoritma Aproksimasi & Heuristik",
        "submateri": "Rasio aproksimasi, 2-aproksimasi Vertex Cover & Metric TSP, skema PTAS, serta pencarian lokal.",
        "metode": "Kuliah & Latihan"
      },
      {
        "minggu": 15,
        "topik": "Algoritma Teracak (Randomized) & Benchmark Empiris",
        "submateri": "Algoritma Las Vegas vs Monte Carlo, Randomized QuickSort, Min-Cut Karger, serta presentasi benchmark tugas besar.",
        "metode": "Kuliah & Presentasi"
      },
      {
        "minggu": 16,
        "topik": "Ujian Akhir Semester (UAS)",
        "submateri": "Evaluasi menyeluruh algoritma graf lanjut, Max-Flow, Backtracking, NP-Completeness, dan Aproksimasi.",
        "metode": "Ujian Tertulis"
      }
    ],
    "tech_stack": [
      {
        "nama": "C++17",
        "kategori": "Bahasa Pemrograman",
        "peran": "Implementasi algoritma berkinerja tinggi untuk pengujian skala besar"
      },
      {
        "nama": "Python 3",
        "kategori": "Bahasa Pemrograman",
        "peran": "Eksperimen cepat pemrograman dinamis, graf, dan skrip pengujian otomatis"
      },
      {
        "nama": "Jupyter Notebook & Matplotlib",
        "kategori": "Analisis & Visualisasi",
        "peran": "Pengukuran empiris waktu eksekusi dan perbandingan kurva asimtotik"
      },
      {
        "nama": "Linux perf / timeit",
        "kategori": "Profiling",
        "peran": "Pengukuran presisi siklus CPU, cache miss, dan waktu jalan algoritma"
      }
    ],
    "evaluasi": [
      {
        "komponen": "Tugas Analisis Formal & Pemrograman",
        "bobot": "25%"
      },
      {
        "komponen": "Kuis (2 kali)",
        "bobot": "15%"
      },
      {
        "komponen": "Ujian Tengah Semester (UTS)",
        "bobot": "30%"
      },
      {
        "komponen": "Ujian Akhir Semester (UAS)",
        "bobot": "30%"
      }
    ],
    "referensi": [
      "Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C. (2022). Introduction to Algorithms (4th ed.). MIT Press.",
      "Kleinberg, J., & Tardos, É. (2006). Algorithm Design. Pearson Addison-Wesley.",
      "Erickson, J. (2019). Algorithms. Independent Publication (Open Access)."
    ],
    "pdf_filename": "IF2201-Silabus-Analisis-Algoritma.pdf",
    "pdf_url": "silabus/IF2201-Silabus-Analisis-Algoritma.pdf",
    "membuka_mk": [
      "IF3103",
      "IF3201"
    ],
    "pdf_size_kb": 88
  },
  {
    "kode": "IF2202",
    "nama": "Sistem Operasi",
    "nama_inggris": "Operating Systems",
    "kategori": "wajib",
    "tambahan_prasyarat": false,
    "semester": 4,
    "sks": 4,
    "rumpun": "Sistem & Infrastruktur Komputer",
    "koordinator": "Dr. Ir. Teguh Prasetyo, M.T.",
    "deskripsi": "Mata kuliah ini membedah prinsip desain dan implementasi sistem operasi modern sebagai pengelola sumber daya perangkat keras serta penyedia abstraksi eksekusi bagi program aplikasi. Meliputi virtualisasi CPU (proses, thread, penjadwalan), konkurensi dan sinkronisasi, virtualisasi memori (paging, penggantian halaman), sistem berkas, serta pengantar virtualisasi dan kontainer Linux.",
    "prasyarat": [
      {
        "kode": "IF2101",
        "status": "Wajib Lulus (Min. C)"
      },
      {
        "kode": "IF1203",
        "status": "Wajib Lulus (Min. C)"
      }
    ],
    "catatan_prasyarat": "Membutuhkan pemahaman Arsitektur Komputer (interupsi, TLB, register) serta Struktur Data dan C.",
    "capaian_pembelajaran": [
      {
        "kode": "CPMK-1",
        "cpl": "CPL-2",
        "deskripsi": "Mampu menjelaskan arsitektur kernel sistem operasi, mekanisme system call, peralihan mode pengguna/kernel, dan daur hidup proses serta thread."
      },
      {
        "kode": "CPMK-2",
        "cpl": "CPL-3",
        "deskripsi": "Mampu menganalisis algoritma penjadwalan CPU serta mengimplementasikan program multithreaded yang aman dari race condition dan deadlock menggunakan primitif sinkronisasi POSIX."
      },
      {
        "kode": "CPMK-3",
        "cpl": "CPL-2",
        "deskripsi": "Mampu menganalisis skema manajemen memori maya (multi-level paging, demand paging, algoritma penggantian halaman, dan thrashing)."
      },
      {
        "kode": "CPMK-4",
        "cpl": "CPL-3",
        "deskripsi": "Mampu menjelaskan arsitektur sistem berkas (inode, journaling), penjadwalan I/O, keamanan OS, serta melakukan modifikasi komponen kernel edukatif (xv6)."
      }
    ],
    "silabus": [
      {
        "minggu": 1,
        "topik": "Pengantar Sistem Operasi & Abstraksi Kernel",
        "submateri": "Peran OS (virtualisasi, konkurensi, persistensi), mode user vs kernel, trap, interupsi, dan system call.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 2,
        "topik": "Manajemen Proses & Antarmuka POSIX",
        "submateri": "Process Control Block (PCB), status proses, pergantian konteks (context switch), fork(), exec(), wait(), dan pipe.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 3,
        "topik": "Penjadwalan CPU (CPU Scheduling)",
        "submateri": "Metrik turnaround & response time, FCFS, SJF, STCF, Round Robin, Multi-Level Feedback Queue (MLFQ), dan CFS Linux.",
        "metode": "Kuliah & Tutorial"
      },
      {
        "minggu": 4,
        "topik": "Thread & Pemrograman Konkuren",
        "submateri": "User-level vs kernel-level threads, ruang alamat bersama, pustaka POSIX Threads (pthreads), dan potensi race condition.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 5,
        "topik": "Sinkronisasi: Lock, Mutex, & Condition Variable",
        "submateri": "Masalah critical section, instruksi atomik perangkat keras (test-and-set, CAS), spinlock, mutex, dan pola producer-consumer.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 6,
        "topik": "Semaphore & Masalah Klasik Konkurensi",
        "submateri": "Semaphore Dijkstra, readers-writers, dining philosophers, barrier, serta strategi perancangan program bebas-race.",
        "metode": "Kuliah & Kuis 1"
      },
      {
        "minggu": 7,
        "topik": "Deadlock: Deteksi, Penghindaran, & Pencegahan",
        "submateri": "Empat syarat Coffman, graf alokasi sumber daya, algoritma Banker, dan praktik pencegahan deadlock di kernel.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 8,
        "topik": "Ujian Tengah Semester (UTS)",
        "submateri": "Evaluasi proses, penjadwalan CPU, multithreading, sinkronisasi, dan deadlock.",
        "metode": "Ujian Tertulis & Praktik"
      },
      {
        "minggu": 9,
        "topik": "Virtualisasi Memori: Ruang Alamat & Segmentasi",
        "submateri": "Base-and-bounds, fragmentasi internal/eksternal, pengalokasi memori bebas (malloc/free), dan segmentasi.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 10,
        "topik": "Paging & Tabel Halaman Multi-Level",
        "submateri": "Translasi alamat maya, interaksi TLB, struktur multi-level page table, dan copy-on-write pada fork().",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 11,
        "topik": "Demand Paging & Algoritma Penggantian Halaman",
        "submateri": "Page fault handling, algoritma OPT, FIFO, LRU, Clock/Second-Chance, working set, dan penanganan thrashing.",
        "metode": "Kuliah & Tutorial"
      },
      {
        "minggu": 12,
        "topik": "Subsistem Perangkat I/O & Penjadwalan Disk",
        "submateri": "Device driver, interrupt coalescing, karakteristik HDD vs SSD (FTL/wear leveling), dan penjadwalan I/O.",
        "metode": "Kuliah & Kuis 2"
      },
      {
        "minggu": 13,
        "topik": "Implementasi Sistem Berkas (File Systems)",
        "submateri": "Abstraksi berkas & direktori, struktur inode, alokasi blok, VFS, konsistensi crash (fsck & journaling ext4).",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 14,
        "topik": "Proteksi, Keamanan OS, & Kontainerisasi",
        "submateri": "Kontrol akses POSIX, kapabilitas, Linux namespaces, cgroups, serta perbedaan Virtual Machine vs Container.",
        "metode": "Kuliah & Demo Lab"
      },
      {
        "minggu": 15,
        "topik": "Demonstrasi Proyek Modifikasi Kernel (xv6 / Shell)",
        "submateri": "Presentasi implementasi system call baru, scheduler, atau custom shell pada lingkungan xv6-riscv dan Linux.",
        "metode": "Presentasi Proyek"
      },
      {
        "minggu": 16,
        "topik": "Ujian Akhir Semester (UAS)",
        "submateri": "Evaluasi menyeluruh virtualisasi memori, paging, sistem berkas, I/O, keamanan, dan arsitektur kontainer.",
        "metode": "Ujian Tertulis"
      }
    ],
    "tech_stack": [
      {
        "nama": "Bahasa C (GCC)",
        "kategori": "Bahasa Pemrograman",
        "peran": "Pemrograman sistem, panggilan POSIX API, dan modifikasi kode sumber kernel"
      },
      {
        "nama": "Linux (Ubuntu) & Bash",
        "kategori": "Sistem Operasi",
        "peran": "Lingkungan praktikum pemrograman sistem, scripting shell, dan inspeksi /proc"
      },
      {
        "nama": "xv6-riscv & QEMU",
        "kategori": "Kernel Edukatif & Emulator",
        "peran": "Eksperimen langsung modifikasi system call, scheduler, dan page table kernel"
      },
      {
        "nama": "POSIX Threads (pthreads)",
        "kategori": "Pustaka Konkurensi",
        "peran": "Implementasi multithreading, mutex, semaphore, dan condition variables"
      },
      {
        "nama": "GDB & strace",
        "kategori": "Debugging & Tracing",
        "peran": "Pelacakan system call dan debugging kernel secara interaktif"
      }
    ],
    "evaluasi": [
      {
        "komponen": "Praktikum & Tugas Pemrograman Sistem",
        "bobot": "25%"
      },
      {
        "komponen": "Proyek Kernel xv6 / Custom Shell",
        "bobot": "25%"
      },
      {
        "komponen": "Ujian Tengah Semester (UTS)",
        "bobot": "25%"
      },
      {
        "komponen": "Ujian Akhir Semester (UAS)",
        "bobot": "25%"
      }
    ],
    "referensi": [
      "Arpaci-Dusseau, R. H., & Arpaci-Dusseau, A. C. (2023). Operating Systems: Three Easy Pieces (v1.10). Arpaci-Dusseau Books.",
      "Silberschatz, A., Galvin, P. B., & Gagne, G. (2018). Operating System Concepts (10th ed.). Wiley.",
      "Tanenbaum, A. S., & Bos, H. (2023). Modern Operating Systems (5th ed.). Pearson."
    ],
    "pdf_filename": "IF2202-Silabus-Sistem-Operasi.pdf",
    "pdf_url": "silabus/IF2202-Silabus-Sistem-Operasi.pdf",
    "membuka_mk": [
      "IF3103"
    ],
    "pdf_size_kb": 88
  },
  {
    "kode": "IF2203",
    "nama": "Statistika",
    "nama_inggris": "Applied Statistics for Informatics",
    "kategori": "wajib",
    "tambahan_prasyarat": false,
    "semester": 4,
    "sks": 3,
    "rumpun": "Fondasi Matematika & Sains Data",
    "koordinator": "Dr. Sari Kusumaningrum, S.Stat., M.Si.",
    "deskripsi": "Mata kuliah ini membekali mahasiswa Teknik Informatika dengan metode statistika deskriptif, inferensial, dan pemodelan data secara komputasional menggunakan bahasa R. Fokus diarahkan pada analisis data eksploratif, estimasi parameter, pengujian hipotesis, ANOVA, regresi linear dan logistik, metode non-parametrik, serta eksperimen A/B untuk mendukung riset dan peminatan sains data.",
    "prasyarat": [
      {
        "kode": "IF2102",
        "status": "Wajib Lulus (Min. C)"
      },
      {
        "kode": "IF1201",
        "status": "Wajib Lulus (Min. C)"
      }
    ],
    "catatan_prasyarat": "Membutuhkan pemahaman distribusi peluang (Teori Peluang & Proses Stokastik) serta operasi matriks (Aljabar Linear).",
    "capaian_pembelajaran": [
      {
        "kode": "CPMK-1",
        "cpl": "CPL-1",
        "deskripsi": "Mampu melakukan analisis data eksploratif (EDA), pembersihan data, dan visualisasi statistik yang informatif serta bebas bias menggunakan bahasa R."
      },
      {
        "kode": "CPMK-2",
        "cpl": "CPL-2",
        "deskripsi": "Mampu menerapkan teori estimasi titik (MLE, metode momen) dan selang kepercayaan serta menginterpretasikan distribusi sampling."
      },
      {
        "kode": "CPMK-3",
        "cpl": "CPL-2",
        "deskripsi": "Mampu merancang dan mengevaluasi pengujian hipotesis parametrik dan non-parametrik (uji t, chi-square, ANOVA, Wilcoxon, pengujian A/B) beserta analisis kekuatan uji (power)."
      },
      {
        "kode": "CPMK-4",
        "cpl": "CPL-3",
        "deskripsi": "Mampu membangun, mendiagnosis, dan memvalidasi model regresi linear berganda dan regresi logistik pada data nyata dalam bentuk laporan ilmiah reprodusibel."
      }
    ],
    "silabus": [
      {
        "minggu": 1,
        "topik": "Statistika dalam Informatika & Dasar Bahasa R",
        "submateri": "Populasi vs sampel, skala pengukuran data, struktur data R (vector, data frame, tibble), dan alur kerja RStudio.",
        "metode": "Kuliah & Praktikum R"
      },
      {
        "minggu": 2,
        "topik": "Analisis Data Eksploratif (EDA) & Visualisasi",
        "submateri": "Ukuran pemusatan/penyebaran, deteksi pencilan, tata bahasa grafik (ggplot2), dan manipulasi data dengan dplyr/tidyverse.",
        "metode": "Kuliah & Praktikum R"
      },
      {
        "minggu": 3,
        "topik": "Distribusi Sampling & Teorema Limit Pusat Terapan",
        "submateri": "Distribusi t-Student, Chi-Square, dan F; sifat estimator (tak bias, konsisten, efisien); serta simulasi sampling di R.",
        "metode": "Kuliah & Praktikum R"
      },
      {
        "minggu": 4,
        "topik": "Estimasi Parameter: MLE & Selang Kepercayaan",
        "submateri": "Maximum Likelihood Estimation (MLE), metode momen, konstruksi selang kepercayaan rata-rata dan proporsi.",
        "metode": "Kuliah & Tutorial"
      },
      {
        "minggu": 5,
        "topik": "Pengujian Hipotesis Satu & Dua Populasi",
        "submateri": "Hipotesis nol/alternatif, galat Tipe I & II, p-value, uji z, uji t berpasangan/independen, serta uji proporsi.",
        "metode": "Kuliah & Praktikum R"
      },
      {
        "minggu": 6,
        "topik": "Desain Eksperimen, Uji A/B, & Multiple Testing",
        "submateri": "Ukuran efek (effect size), analisis daya uji (statistical power), ukuran sampel uji A/B, koreksi Bonferroni & FDR.",
        "metode": "Kuliah & Kuis 1"
      },
      {
        "minggu": 7,
        "topik": "Analisis Data Kategorik & Uji Chi-Square",
        "submateri": "Uji kecocokan distribusi (goodness-of-fit), tabel kontingensi, uji independensi, dan uji eksak Fisher.",
        "metode": "Kuliah & Praktikum R"
      },
      {
        "minggu": 8,
        "topik": "Ujian Tengah Semester (UTS)",
        "submateri": "Evaluasi EDA, estimasi parameter, pengujian hipotesis, eksperimen A/B, dan analisis data kategorik.",
        "metode": "Ujian Tertulis & Praktik R"
      },
      {
        "minggu": 9,
        "topik": "Analisis Variansi (ANOVA) Satu & Dua Arah",
        "submateri": "Dekomposisi jumlah kuadrat, uji F, asumsi homogenitas variansi, dan perbandingan berganda pasca-uji (Tukey HSD).",
        "metode": "Kuliah & Praktikum R"
      },
      {
        "minggu": 10,
        "topik": "Korelasi & Regresi Linear Sederhana",
        "submateri": "Estimasi OLS, koefisien determinasi R², uji signifikansi koefisien, dan interval prediksi.",
        "metode": "Kuliah & Praktikum R"
      },
      {
        "minggu": 11,
        "topik": "Regresi Linear Berganda & Diagnostik Model",
        "submateri": "Formulasi matriks regresi, variabel dummy, pemeriksaan residual, multikolinearitas (VIF), heteroskedastisitas, dan seleksi fitur (AIC/BIC).",
        "metode": "Kuliah & Praktikum R"
      },
      {
        "minggu": 12,
        "topik": "Regresi Logistik & Model Linear Tergeneralisasi (GLM)",
        "submateri": "Fungsi logit, rasio peluang (odds ratio), estimasi MLE pada klasifikasi biner, dan evaluasi kurva ROC-AUC.",
        "metode": "Kuliah & Kuis 2"
      },
      {
        "minggu": 13,
        "topik": "Statistika Non-Parametrik & Resampling (Bootstrap)",
        "submateri": "Uji Mann-Whitney U, Wilcoxon, Kruskal-Wallis, uji permutasi, dan estimasi selang kepercayaan Bootstrap.",
        "metode": "Kuliah & Praktikum R"
      },
      {
        "minggu": 14,
        "topik": "Pengantar Inferensi Bayesian & Deret Waktu Dasar",
        "submateri": "Prior, likelihood, posterior konjugat, kredibel interval, serta dekomposisi tren dan musiman pada data deret waktu.",
        "metode": "Kuliah & Praktikum R"
      },
      {
        "minggu": 15,
        "topik": "Presentasi Proyek Analisis Data Reprodusibel",
        "submateri": "Pemaparan hasil riset empiris dataset nyata menggunakan laporan terotomasi R Markdown / Quarto.",
        "metode": "Presentasi Proyek"
      },
      {
        "minggu": 16,
        "topik": "Ujian Akhir Semester (UAS)",
        "submateri": "Evaluasi komprehensif ANOVA, regresi linear/logistik, non-parametrik, bootstrap, dan interpretasi hasil statistik.",
        "metode": "Ujian Tertulis & Praktik R"
      }
    ],
    "tech_stack": [
      {
        "nama": "Bahasa R (R 4.x)",
        "kategori": "Bahasa Utama",
        "peran": "Bahasa utama komputasi statistik, pengujian hipotesis, ANOVA, dan pemodelan regresi"
      },
      {
        "nama": "RStudio",
        "kategori": "IDE Statistik",
        "peran": "Lingkungan pengembangan terpadu untuk skrip R, eksplorasi dataset, dan grafik"
      },
      {
        "nama": "tidyverse (dplyr & tidyr)",
        "kategori": "Pustaka R",
        "peran": "Transformasi, pembersihan, dan agregasi data tabular secara deklaratif"
      },
      {
        "nama": "ggplot2",
        "kategori": "Visualisasi R",
        "peran": "Pembuatan grafik statistik berkualitas publikasi berbasis Grammar of Graphics"
      },
      {
        "nama": "R Markdown / Quarto",
        "kategori": "Pelaporan Reprodusibel",
        "peran": "Penyusunan laporan analisis statistik yang menyatukan narasi, kode R, dan keluaran"
      },
      {
        "nama": "Python (statsmodels)",
        "kategori": "Pendukung",
        "peran": "Perbandingan lintas ekosistem untuk integrasi statistik ke pipeline aplikasi"
      }
    ],
    "evaluasi": [
      {
        "komponen": "Praktikum Analisis Data di R",
        "bobot": "25%"
      },
      {
        "komponen": "Proyek Akhir Reprodusibel (R Markdown)",
        "bobot": "25%"
      },
      {
        "komponen": "Ujian Tengah Semester (UTS)",
        "bobot": "25%"
      },
      {
        "komponen": "Ujian Akhir Semester (UAS)",
        "bobot": "25%"
      }
    ],
    "referensi": [
      "Walpole, R. E., Myers, R. H., Myers, S. L., & Ye, K. (2017). Probability & Statistics for Engineers & Scientists (9th ed.). Pearson.",
      "Wickham, H., Çetinkaya-Rundel, M., & Grolemund, G. (2023). R for Data Science (2nd ed.). O'Reilly Media.",
      "James, G., Witten, D., Hastie, T., & Tibshirani, R. (2021). An Introduction to Statistical Learning with Applications in R (2nd ed.). Springer."
    ],
    "pdf_filename": "IF2203-Silabus-Statistika.pdf",
    "pdf_url": "silabus/IF2203-Silabus-Statistika.pdf",
    "membuka_mk": [
      "IF3101",
      "IF3102",
      "IF3201"
    ],
    "pdf_size_kb": 88
  },
  {
    "kode": "IF3101",
    "nama": "Pembelajaran Mesin",
    "nama_inggris": "Machine Learning",
    "kategori": "peminatan",
    "tambahan_prasyarat": false,
    "semester": 5,
    "sks": 3,
    "rumpun": "Peminatan Kecerdasan Buatan & Sains Data",
    "koordinator": "Dr. Eng. Arief Budiman, S.T., M.Sc.",
    "deskripsi": "Mata kuliah peminatan ini membahas landasan teoritis dan praktik rekayasa sistem pembelajaran mesin yang mampu belajar pola dari data. Meliputi pembelajaran terawasi (regresi, klasifikasi, SVM, ensemble), pembelajaran tak terawasi (klasterisasi, reduksi dimensi), jaringan saraf tiruan dan dasar deep learning, serta metodologi evaluasi, generalisasi, dan etika AI.",
    "prasyarat": [
      {
        "kode": "IF1201",
        "status": "Wajib Lulus (Min. C)"
      },
      {
        "kode": "IF1202",
        "status": "Wajib Lulus (Min. C)"
      },
      {
        "kode": "IF2203",
        "status": "Wajib Lulus (Min. C)"
      },
      {
        "kode": "IF1203",
        "status": "Wajib Lulus (Min. C)"
      }
    ],
    "catatan_prasyarat": "Membutuhkan fondasi kuat Aljabar Linear, Kalkulus Multivariabel (optimasi gradien), Statistika, dan Algoritma & Struktur Data.",
    "capaian_pembelajaran": [
      {
        "kode": "CPMK-1",
        "cpl": "CPL-2",
        "deskripsi": "Mampu memformulasikan permasalahan dunia nyata menjadi tugas pembelajaran mesin (regresi, klasifikasi, klasterisasi, atau deteksi anomali) beserta pipeline prapemrosesan data yang valid."
      },
      {
        "kode": "CPMK-2",
        "cpl": "CPL-3",
        "deskripsi": "Mampu menurunkan fungsi objektif dan mengimplementasikan algoritma pembelajaran terawasi (regresi terregularisasi, pohon keputusan, ensemble, SVM) serta mendiagnosis bias-variance tradeoff."
      },
      {
        "kode": "CPMK-3",
        "cpl": "CPL-3",
        "deskripsi": "Mampu menerapkan algoritma pembelajaran tak terawasi (K-Means, DBSCAN, GMM, PCA, t-SNE) dan jaringan saraf tiruan dengan mekanisme backpropagation."
      },
      {
        "kode": "CPMK-4",
        "cpl": "CPL-4",
        "deskripsi": "Mampu mengevaluasi model secara rigor (cross-validation, metrik klasifikasi/regresi, keterjelasan model/SHAP) serta mengidentifikasi potensi bias data dan risiko etis."
      }
    ],
    "silabus": [
      {
        "minggu": 1,
        "topik": "Konsep Pembelajaran Mesin & Alur Rekayasa Data",
        "submateri": "Taksonomi ML (supervised, unsupervised, reinforcement), fitur, label, data leakage, dan pemisahan train/validation/test.",
        "metode": "Kuliah & Eksplorasi"
      },
      {
        "minggu": 2,
        "topik": "Regresi Linear, Polinomial, & Regularisasi",
        "submateri": "Fungsi rugi MSE, gradient descent (batch/mini-batch/SGD), regularisasi Ridge (L2), Lasso (L1), dan ElasticNet.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 3,
        "topik": "Model Klasifikasi Linear & Probabilistik",
        "submateri": "Regresi logistik multikelas (Softmax), fungsi rugi cross-entropy, Naive Bayes, dan Linear Discriminant Analysis.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 4,
        "topik": "Evaluasi Model & Bias-Variance Tradeoff",
        "submateri": "Kurva pembelajaran, k-fold & stratified cross-validation, confusion matrix, precision-recall, F1, ROC-AUC, dan data tak seimbang.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 5,
        "topik": "Pohon Keputusan & k-Nearest Neighbors",
        "submateri": "Entropi, Information Gain, Gini Impurity, pemangkasan pohon (pruning), metrik jarak, dan kutukan dimensi.",
        "metode": "Kuliah & Kuis 1"
      },
      {
        "minggu": 6,
        "topik": "Metode Ensemble: Bagging & Boosting",
        "submateri": "Random Forest, AdaBoost, Gradient Boosted Decision Trees (XGBoost/LightGBM), serta stacking model.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 7,
        "topik": "Support Vector Machines (SVM) & Trik Kernel",
        "submateri": "Klasifikasi margin maksimum, soft-margin SVM, dualitas Lagrange, serta kernel polinomial dan RBF.",
        "metode": "Kuliah & Tutorial"
      },
      {
        "minggu": 8,
        "topik": "Ujian Tengah Semester (UTS)",
        "submateri": "Evaluasi teoritis dan studi kasus pembelajaran terawasi, evaluasi model, ensemble, dan SVM.",
        "metode": "Ujian Tertulis"
      },
      {
        "minggu": 9,
        "topik": "Pembelajaran Tak Terawasi: Klasterisasi",
        "submateri": "K-Means, pemilihan k (Elbow & Silhouette), Hierarchical Clustering, DBSCAN, dan Gaussian Mixture Models (EM).",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 10,
        "topik": "Reduksi Dimensi & Pembelajaran Manifold",
        "submateri": "Principal Component Analysis (PCA), Kernel PCA, t-SNE, UMAP, dan aplikasinya pada visualisasi fitur berdimensi tinggi.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 11,
        "topik": "Jaringan Saraf Tiruan (MLP) & Backpropagation",
        "submateri": "Perceptron, fungsi aktivasi (ReLU, GELU), aturan rantai pada backpropagation, inisialisasi bobot, dan optimizer Adam.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 12,
        "topik": "Pengantar Deep Learning: CNN & Sequence Models",
        "submateri": "Lapisan konvolusi dan pooling untuk citra, regularisasi Dropout & BatchNorm, serta pengantar arsitektur sekuens/Transformer.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 13,
        "topik": "Feature Engineering, Hyperparameter Tuning, & Pelacakan Eksperimen",
        "submateri": "Pipeline scikit-learn, Grid/Random/Bayesian search (Optuna), dan pencatatan eksperimen dengan MLflow.",
        "metode": "Kuliah & Kuis 2"
      },
      {
        "minggu": 14,
        "topik": "Explainable AI (XAI), Fairness, & Pengantar MLOps",
        "submateri": "Interpretasi model (Permutation Importance, SHAP), audit keadilan algoritmik, drift data, dan pengemasan model.",
        "metode": "Kuliah & Diskusi"
      },
      {
        "minggu": 15,
        "topik": "Presentasi Proyek Akhir Pembelajaran Mesin",
        "submateri": "Pemaparan solusi ML end-to-end pada dataset dunia nyata lengkap dengan eksperimen ablasi dan evaluasi metrik.",
        "metode": "Presentasi Proyek"
      },
      {
        "minggu": 16,
        "topik": "Ujian Akhir Semester (UAS)",
        "submateri": "Evaluasi menyeluruh pembelajaran tak terawasi, jaringan saraf, deep learning dasar, XAI, dan desain sistem ML.",
        "metode": "Ujian Tertulis"
      }
    ],
    "tech_stack": [
      {
        "nama": "Python 3",
        "kategori": "Bahasa Pemrograman",
        "peran": "Bahasa standar industri dan riset untuk seluruh eksperimen pembelajaran mesin"
      },
      {
        "nama": "scikit-learn",
        "kategori": "Pustaka ML Klasik",
        "peran": "Implementasi pipeline prapemrosesan, regresi, klasifikasi, klasterisasi, dan evaluasi"
      },
      {
        "nama": "PyTorch",
        "kategori": "Framework Deep Learning",
        "peran": "Pembuatan jaringan saraf tiruan, diferensiasi otomatis (autograd), dan model CNN"
      },
      {
        "nama": "Pandas & NumPy",
        "kategori": "Pengolahan Data",
        "peran": "Manipulasi data tabular, ekstraksi fitur, dan komputasi tensor numerik"
      },
      {
        "nama": "JupyterLab & MLflow",
        "kategori": "Eksperimen & Pelacakan",
        "peran": "Eksplorasi interaktif, visualisasi kurva belajar, dan pencatatan hiperparameter model"
      }
    ],
    "evaluasi": [
      {
        "komponen": "Praktikum & Kompetisi Mini (Notebook)",
        "bobot": "25%"
      },
      {
        "komponen": "Proyek Akhir End-to-End ML",
        "bobot": "30%"
      },
      {
        "komponen": "Ujian Tengah Semester (UTS)",
        "bobot": "20%"
      },
      {
        "komponen": "Ujian Akhir Semester (UAS)",
        "bobot": "25%"
      }
    ],
    "referensi": [
      "Géron, A. (2022). Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow (3rd ed.). O'Reilly Media.",
      "Bishop, C. M., & Bishop, H. (2024). Deep Learning: Foundations and Concepts. Springer.",
      "Murphy, K. P. (2022). Probabilistic Machine Learning: An Introduction. MIT Press."
    ],
    "pdf_filename": "IF3101-Silabus-Pembelajaran-Mesin.pdf",
    "pdf_url": "silabus/IF3101-Silabus-Pembelajaran-Mesin.pdf",
    "membuka_mk": [],
    "pdf_size_kb": 89
  },
  {
    "kode": "IF3102",
    "nama": "Geoinformatika",
    "nama_inggris": "Geoinformatics and Spatial Computing",
    "kategori": "peminatan",
    "tambahan_prasyarat": false,
    "semester": 5,
    "sks": 3,
    "rumpun": "Peminatan Sistem Informasi Spasial & Komputasi",
    "koordinator": "Dr. Ir. Ratih Kusumawati, M.T.",
    "deskripsi": "Mata kuliah peminatan ini memadukan ilmu komputer dengan informasi geografis untuk akuisisi, penyimpanan, pemrosesan, analisis, dan visualisasi data bereferensi spasial. Mahasiswa mempelajari sistem koordinat & proyeksi peta, model data vektor dan raster, basis data spasial (PostGIS), analisis penginderaan jauh (citra satelit), geostatistika, hingga pengembangan WebGIS interaktif.",
    "prasyarat": [
      {
        "kode": "IF2103",
        "status": "Wajib Lulus (Min. C)"
      },
      {
        "kode": "IF1201",
        "status": "Wajib Lulus (Min. C)"
      },
      {
        "kode": "IF2203",
        "status": "Wajib Lulus (Min. C)"
      }
    ],
    "catatan_prasyarat": "Membutuhkan Basis Data (untuk SQL spasial PostGIS), Aljabar Linear (transformasi proyeksi), dan Statistika (analisis spasial).",
    "capaian_pembelajaran": [
      {
        "kode": "CPMK-1",
        "cpl": "CPL-2",
        "deskripsi": "Mampu memodelkan data geospasial vektor dan raster serta melakukan transformasi Sistem Referensi Koordinat (CRS) dan proyeksi peta secara akurat."
      },
      {
        "kode": "CPMK-2",
        "cpl": "CPL-3",
        "deskripsi": "Mampu merancang basis data spasial dan mengeksekusi kueri topologi, kedekatan, serta indeksasi spasial (R-Tree/GiST) menggunakan PostgreSQL/PostGIS."
      },
      {
        "kode": "CPMK-3",
        "cpl": "CPL-3",
        "deskripsi": "Mampu melakukan analisis geospasial terotomasi, pemrosesan citra penginderaan jauh (NDVI, klasifikasi tutupan lahan), dan analisis autokorelasi/interpolasi spasial."
      },
      {
        "kode": "CPMK-4",
        "cpl": "CPL-4",
        "deskripsi": "Mampu membangun prototipe aplikasi pemetaan web (WebGIS) interaktif berstandar terbuka (OGC/GeoJSON) untuk mendukung pengambilan keputusan kewilayahan."
      }
    ],
    "silabus": [
      {
        "minggu": 1,
        "topik": "Pengantar Geoinformatika & Ekosistem Data Spasial",
        "submateri": "Definisi SIG/Geoinformatika, aplikasi kebencanaan, tata ruang, logistik, dan standar terbuka OGC.",
        "metode": "Kuliah & Demo"
      },
      {
        "minggu": 2,
        "topik": "Geodesi Dasar, Datum, & Proyeksi Peta (CRS)",
        "submateri": "Ellipsoid WGS84, kode EPSG, proyeksi UTM & Web Mercator, distorsi peta, dan transformasi koordinat matriks.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 3,
        "topik": "Model Data Vektor & Format Geospasial",
        "submateri": "Titik, garis, poligon (Simple Features), topologi spasial, GeoJSON, GeoPackage, Shapefile, dan validasi geometri.",
        "metode": "Kuliah & Praktikum QGIS"
      },
      {
        "minggu": 4,
        "topik": "Model Data Raster & Analisis Medan (DEM)",
        "submateri": "Resolusi spasial/spektral, GeoTIFF, aljabar peta raster, perhitungan kemiringan lereng (slope), aspek, dan daerah aliran sungai.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 5,
        "topik": "Basis Data Spasial dengan PostgreSQL & PostGIS",
        "submateri": "Tipe data Geometry vs Geography, fungsi ST_Intersects, ST_Buffer, ST_DWithin, ST_Union, dan relasi topologi DE-9IM.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 6,
        "topik": "Indeksasi Spasial & Optimasi Kueri Geografis",
        "submateri": "Struktur data R-Tree, Quadtree, Geohash/H3 Hexagonal Grid, indeks GiST pada PostGIS, dan penyetelan kueri spasial.",
        "metode": "Kuliah & Kuis 1"
      },
      {
        "minggu": 7,
        "topik": "Otomasi Geoproses dengan Python Geospasial",
        "submateri": "Pemrosesan vektor dengan GeoPandas & Shapely, pemrosesan raster dengan Rasterio & GDAL.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 8,
        "topik": "Ujian Tengah Semester (UTS)",
        "submateri": "Evaluasi sistem proyeksi, model vektor/raster, kueri PostGIS, dan otomasi geoproses Python.",
        "metode": "Ujian Tertulis & Praktik"
      },
      {
        "minggu": 9,
        "topik": "Penginderaan Jauh & Pengolahan Citra Satelit",
        "submateri": "Spektrum elektromagnetik, citra Sentinel-2 & Landsat, komposit kanal, serta indeks vegetasi (NDVI) dan air (NDWI).",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 10,
        "topik": "Komputasi Awan Geospasial (Google Earth Engine)",
        "submateri": "Katalog citra multi-temporal, deteksi perubahan tutupan lahan (land cover change), dan klasifikasi citra satelit.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 11,
        "topik": "Analisis Jaringan Spasial & Routing",
        "submateri": "Graf jaringan jalan (OpenStreetMap), pencarian rute optimal (pgRouting / OSMnx), area layanan (isochrone), dan lokasi fasilitas.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 12,
        "topik": "Statistika Spasial & Interpolasi Geostatistik",
        "submateri": "Hukum Tobler, autokorelasi spasial (Moran's I), analisis hotspot (Getis-Ord), interpolasi IDW, dan pengantar Kriging.",
        "metode": "Kuliah & Kuis 2"
      },
      {
        "minggu": 13,
        "topik": "Kartografi Digital & Visualisasi Tematik",
        "submateri": "Prinsip desain peta, klasifikasi data (Quantile, Jenks Natural Breaks), peta koroplet, dan simbolisasi multiskala.",
        "metode": "Kuliah & Studio Peta"
      },
      {
        "minggu": 14,
        "topik": "Arsitektur WebGIS & Layanan Peta (WMS/WFS/Vector Tiles)",
        "submateri": "Pembangunan antarmuka peta interaktif menggunakan Leaflet.js, layer GeoJSON, dan penyajian tile spasial.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 15,
        "topik": "Presentasi Proyek Akhir Aplikasi Geoinformatika",
        "submateri": "Pemaparan aplikasi/analisis geospasial (mis. pemetaan risiko banjir, aksesibilitas layanan publik, atau pemantauan ruang hijau).",
        "metode": "Presentasi Proyek"
      },
      {
        "minggu": 16,
        "topik": "Ujian Akhir Semester (UAS)",
        "submateri": "Evaluasi menyeluruh penginderaan jauh, analisis jaringan, statistika spasial, kartografi, dan arsitektur WebGIS.",
        "metode": "Ujian Tertulis"
      }
    ],
    "tech_stack": [
      {
        "nama": "QGIS",
        "kategori": "Perangkat SIG Desktop",
        "peran": "Eksplorasi data vektor/raster, validasi topologi, dan tata letak kartografi"
      },
      {
        "nama": "PostgreSQL + PostGIS",
        "kategori": "Basis Data Spasial",
        "peran": "Penyimpanan geometri, indeks spasial GiST/R-Tree, dan kueri analitik spasial SQL"
      },
      {
        "nama": "Python (GeoPandas, Rasterio, GDAL)",
        "kategori": "Pustaka Geospasial",
        "peran": "Otomasi pengolahan data vektor, manipulasi citra raster, dan geostatistika"
      },
      {
        "nama": "Google Earth Engine",
        "kategori": "Platform Cloud Spasial",
        "peran": "Analisis citra satelit multitemporal skala besar (Sentinel-2 / Landsat)"
      },
      {
        "nama": "Leaflet.js & GeoJSON",
        "kategori": "WebGIS",
        "peran": "Penyajian peta tematik interaktif berbasis peramban web"
      }
    ],
    "evaluasi": [
      {
        "komponen": "Praktikum QGIS, PostGIS, & Python Spasial",
        "bobot": "25%"
      },
      {
        "komponen": "Proyek Akhir Sistem/Analisis Geoinformatika",
        "bobot": "30%"
      },
      {
        "komponen": "Ujian Tengah Semester (UTS)",
        "bobot": "20%"
      },
      {
        "komponen": "Ujian Akhir Semester (UAS)",
        "bobot": "25%"
      }
    ],
    "referensi": [
      "Longley, P. A., Goodchild, M. F., Maguire, D. J., & Rhind, D. W. (2015). Geographic Information Science and Systems (4th ed.). Wiley.",
      "Obe, R. O., & Hsu, L. S. (2021). PostGIS in Action (3rd ed.). Manning Publications.",
      "Dorman, M., Graser, A., Nowosad, J., & Lovelace, R. (2025). Geocomputation with Python. CRC Press."
    ],
    "pdf_filename": "IF3102-Silabus-Geoinformatika.pdf",
    "pdf_url": "silabus/IF3102-Silabus-Geoinformatika.pdf",
    "membuka_mk": [],
    "pdf_size_kb": 88
  },
  {
    "kode": "IF3103",
    "nama": "Komputasi Paralel",
    "nama_inggris": "Parallel Computing",
    "kategori": "peminatan",
    "tambahan_prasyarat": false,
    "semester": 5,
    "sks": 3,
    "rumpun": "Peminatan Sistem & Infrastruktur Komputasi",
    "koordinator": "Dr. Ir. Bagus Prakoso, M.Eng.",
    "deskripsi": "Mata kuliah peminatan ini mempelajari teori, desain algoritma, dan pemrograman paralel berkinerja tinggi (High-Performance Computing) pada arsitektur modern: prosesor multicore bermemori bersama, klaster bermemori terdistribusi, serta akselerator GPU. Mahasiswa menguasai OpenMP, MPI, dan CUDA beserta teknik profiling, skalabilitas, dan optimasi memori paralel.",
    "prasyarat": [
      {
        "kode": "IF2101",
        "status": "Wajib Lulus (Min. C)"
      },
      {
        "kode": "IF2202",
        "status": "Wajib Lulus (Min. C)"
      },
      {
        "kode": "IF2201",
        "status": "Wajib Lulus (Min. C)"
      }
    ],
    "catatan_prasyarat": "Membutuhkan Arsitektur Komputer (cache, SIMD), Sistem Operasi (thread, sinkronisasi), dan Analisis Algoritma.",
    "capaian_pembelajaran": [
      {
        "kode": "CPMK-1",
        "cpl": "CPL-2",
        "deskripsi": "Mampu menganalisis potensi paralelisme, speedup, efisiensi, dan batas skalabilitas program menggunakan Hukum Amdahl, Hukum Gustafson, serta model Roofline."
      },
      {
        "kode": "CPMK-2",
        "cpl": "CPL-3",
        "deskripsi": "Mampu merancang dan mengimplementasikan program paralel memori bersama menggunakan OpenMP dengan menghindari race condition dan false sharing."
      },
      {
        "kode": "CPMK-3",
        "cpl": "CPL-3",
        "deskripsi": "Mampu membangun aplikasi paralel memori terdistribusi menggunakan Message Passing Interface (MPI) dengan komunikasi point-to-point dan kolektif yang efisien."
      },
      {
        "kode": "CPMK-4",
        "cpl": "CPL-3",
        "deskripsi": "Mampu mengembangkan dan mengoptimalkan kernel komputasi paralel pada GPU menggunakan NVIDIA CUDA (shared memory, coalescing, dan pengurangan warp divergence)."
      }
    ],
    "silabus": [
      {
        "minggu": 1,
        "topik": "Motivasi HPC & Arsitektur Komputer Paralel",
        "submateri": "Batas frekuensi prosesor, arsitektur multicore, NUMA, klaster terdistribusi, dan heterogen CPU-GPU.",
        "metode": "Kuliah & Diskusi"
      },
      {
        "minggu": 2,
        "topik": "Metrik Kinerja & Metodologi Desain Algoritma Paralel",
        "submateri": "Speedup, efisiensi, Hukum Amdahl vs Gustafson, strong/weak scaling, dan metodologi PCAM Foster.",
        "metode": "Kuliah & Tutorial"
      },
      {
        "minggu": 3,
        "topik": "Pemrograman Memori Bersama dengan OpenMP Dasar",
        "submateri": "Model fork-join, direktif parallel for, ruang lingkup variabel (shared/private), dan operasi reduksi paralel.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 4,
        "topik": "OpenMP Lanjut: Penjadwalan, Tasking, & False Sharing",
        "submateri": "Schedule static/dynamic/guided, paralelisme berbasis task untuk struktur tak beraturan, efek koherensi cache & padding.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 5,
        "topik": "Vektorisasi SIMD & Optimasi Memori CPU",
        "submateri": "Auto-vektorisasi kompiler, instruksi AVX/NEON, loop tiling/blocking untuk meningkatkan lokalitas cache.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 6,
        "topik": "Algoritma Paralel Fundamental: Prefix Sum & Parallel Sort",
        "submateri": "Model PRAM, work-span analysis (Hukum Brent), parallel reduction, Blelloch scan, dan parallel merge/bitonic sort.",
        "metode": "Kuliah & Kuis 1"
      },
      {
        "minggu": 7,
        "topik": "Pemrograman Memori Terdistribusi: MPI Dasar",
        "submateri": "Model SPMD, komunikator, rank, komunikasi point-to-point blocking (MPI_Send/Recv), dan pencegahan deadlock komunikasi.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 8,
        "topik": "Ujian Tengah Semester (UTS)",
        "submateri": "Evaluasi teori skalabilitas, OpenMP, optimasi cache/SIMD, algoritma paralel fundamental, dan dasar MPI.",
        "metode": "Ujian Tertulis & Praktik"
      },
      {
        "minggu": 9,
        "topik": "MPI Lanjut: Komunikasi Kolektif & Non-Blocking",
        "submateri": "MPI_Bcast, Scatter, Gather, Allreduce; komunikasi non-blocking (Isend/Irecv) untuk tumpang tindih komputasi-komunikasi.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 10,
        "topik": "Dekomposisi Domain & Penyeimbangan Beban (Load Balancing)",
        "submateri": "Partisi 1D/2D, halo exchange (ghost cells) pada simulasi stencil, dan penyeimbangan beban dinamis pada klaster.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 11,
        "topik": "Arsitektur GPU & Dasar Pemrograman CUDA",
        "submateri": "Model eksekusi SIMT, hierarki grid-block-thread, peluncuran kernel, dan manajemen transfer memori host-device.",
        "metode": "Kuliah & Praktikum GPU"
      },
      {
        "minggu": 12,
        "topik": "Hierarki Memori GPU & Optimasi Kernel CUDA",
        "submateri": "Global memory coalescing, penggunaan shared memory untuk perkalian matriks tiled, bank conflict, dan warp divergence.",
        "metode": "Kuliah & Kuis 2"
      },
      {
        "minggu": 13,
        "topik": "Pola Paralel GPU: Reduksi, Histogram, & Konvolusi",
        "submateri": "Tree-based parallel reduction bebas divergensi, operasi atomik, constant memory, dan aliran asinkron (CUDA Streams).",
        "metode": "Kuliah & Praktikum GPU"
      },
      {
        "minggu": 14,
        "topik": "Profiling Kinerja & Paralelisme Hibrida (MPI + OpenMP/CUDA)",
        "submateri": "Analisis bottleneck dengan model Roofline, NVIDIA Nsight Compute, gprof, serta komputasi paralel hibrida multi-node.",
        "metode": "Kuliah & Demo Klaster"
      },
      {
        "minggu": 15,
        "topik": "Presentasi Proyek Besar Akselerasi Komputasi",
        "submateri": "Pemaparan paralelisasi masalah komputasi berat (simulasi N-body, citra, graf, atau matriks) beserta grafik speedup.",
        "metode": "Presentasi Proyek"
      },
      {
        "minggu": 16,
        "topik": "Ujian Akhir Semester (UAS)",
        "submateri": "Evaluasi menyeluruh MPI lanjut, dekomposisi domain, arsitektur & optimasi CUDA, serta analisis bottleneck HPC.",
        "metode": "Ujian Tertulis"
      }
    ],
    "tech_stack": [
      {
        "nama": "C / C++ (GCC & Clang)",
        "kategori": "Bahasa Pemrograman",
        "peran": "Bahasa utama pengembangan aplikasi HPC dengan kontrol kinerja mendekati perangkat keras"
      },
      {
        "nama": "OpenMP",
        "kategori": "API Memori Bersama",
        "peran": "Paralelisasi loop dan task berbasis direktif pada prosesor multicore"
      },
      {
        "nama": "OpenMPI",
        "kategori": "API Memori Terdistribusi",
        "peran": "Komunikasi antar-proses pada lingkungan klaster multi-node"
      },
      {
        "nama": "NVIDIA CUDA Toolkit",
        "kategori": "Komputasi GPU",
        "peran": "Pengembangan kernel paralel masif (nvcc) dan optimasi memori pada GPU"
      },
      {
        "nama": "NVIDIA Nsight & Linux perf",
        "kategori": "Profiling HPC",
        "peran": "Pengukuran occupancy GPU, bandwidth memori, cache miss, dan analisis skalabilitas"
      }
    ],
    "evaluasi": [
      {
        "komponen": "Tugas Praktikum (OpenMP, MPI, CUDA)",
        "bobot": "30%"
      },
      {
        "komponen": "Proyek Akhir Akselerasi & Laporan Benchmark",
        "bobot": "25%"
      },
      {
        "komponen": "Ujian Tengah Semester (UTS)",
        "bobot": "20%"
      },
      {
        "komponen": "Ujian Akhir Semester (UAS)",
        "bobot": "25%"
      }
    ],
    "referensi": [
      "Pacheco, P. S., & Malensek, M. (2022). An Introduction to Parallel Programming (2nd ed.). Morgan Kaufmann.",
      "Hwu, W. W., Kirk, D. B., & El Hajj, I. (2022). Programming Massively Parallel Processors (4th ed.). Morgan Kaufmann.",
      "Grama, A., Gupta, A., Karypis, G., & Kumar, V. (2003). Introduction to Parallel Computing (2nd ed.). Addison-Wesley."
    ],
    "pdf_filename": "IF3103-Silabus-Komputasi-Paralel.pdf",
    "pdf_url": "silabus/IF3103-Silabus-Komputasi-Paralel.pdf",
    "membuka_mk": [],
    "pdf_size_kb": 88
  },
  {
    "kode": "IF3104",
    "nama": "Rekayasa Perangkat Lunak",
    "nama_inggris": "Software Engineering",
    "kategori": "peminatan",
    "tambahan_prasyarat": false,
    "semester": 5,
    "sks": 4,
    "rumpun": "Peminatan Rekayasa Perangkat Lunak",
    "koordinator": "Dr. Ir. Lestari Handayani, M.T.",
    "deskripsi": "Mata kuliah peminatan ini mengajarkan pendekatan rekayasa yang sistematis, terukur, dan kolaboratif dalam membangun serta memelihara sistem perangkat lunak berkualitas industri. Mencakup siklus hidup pengembangan (Agile/Scrum), rekayasa kebutuhan, arsitektur perangkat lunak, penjaminan kualitas dan pengujian berlapis, manajemen konfigurasi, CI/CD, hingga praktik DevOps.",
    "prasyarat": [
      {
        "kode": "IF2104",
        "status": "Wajib Lulus (Min. C)"
      },
      {
        "kode": "IF2103",
        "status": "Wajib Lulus (Min. C)"
      },
      {
        "kode": "IF1203",
        "status": "Wajib Lulus (Min. C)"
      }
    ],
    "catatan_prasyarat": "Membutuhkan Pemrograman Berorientasi Objek (SOLID & pola desain), Basis Data, serta Algoritma & Struktur Data.",
    "capaian_pembelajaran": [
      {
        "kode": "CPMK-1",
        "cpl": "CPL-3",
        "deskripsi": "Mampu melakukan elisitasi, analisis, spesifikasi, dan validasi kebutuhan perangkat lunak (fungsional & non-fungsional) dalam bentuk dokumen SRS maupun Product Backlog."
      },
      {
        "kode": "CPMK-2",
        "cpl": "CPL-3",
        "deskripsi": "Mampu merancang arsitektur perangkat lunak yang skalabel dan terpelihara (Layered, Clean Architecture, Microservices, REST API) menggunakan pemodelan C4 & UML."
      },
      {
        "kode": "CPMK-3",
        "cpl": "CPL-4",
        "deskripsi": "Mampu menerapkan praktik rekayasa modern meliputi pengujian berlapis (unit, integrasi, E2E), tinjauan kode, analisis kualitas statis, serta pipeline CI/CD berbasis kontainer."
      },
      {
        "kode": "CPMK-4",
        "cpl": "CPL-5",
        "deskripsi": "Mampu berkolaborasi dalam tim pengembangan perangkat lunak menggunakan kerangka kerja Agile/Scrum dengan manajemen risiko, estimasi upaya, dan etika profesi rekayasa."
      }
    ],
    "silabus": [
      {
        "minggu": 1,
        "topik": "Hakikat Rekayasa Perangkat Lunak & Model Proses",
        "submateri": "Krisis perangkat lunak, proses Waterfall, Incremental, Spiral, Agile Manifesto, serta perbandingan Scrum dan Kanban.",
        "metode": "Kuliah & Diskusi"
      },
      {
        "minggu": 2,
        "topik": "Rekayasa Kebutuhan (Requirements Engineering)",
        "submateri": "Teknik elisitasi pemangku kepentingan, kebutuhan fungsional vs atribut kualitas (NFR), user stories, dan kriteria penerimaan.",
        "metode": "Kuliah & Workshop"
      },
      {
        "minggu": 3,
        "topik": "Spesifikasi Kebutuhan & Pemodelan Sistem",
        "submateri": "Standar IEEE SRS, Use Case Diagram, Activity & Sequence Diagram, serta validasi prototipe antarmuka.",
        "metode": "Kuliah & Studio Desain"
      },
      {
        "minggu": 4,
        "topik": "Arsitektur Perangkat Lunak & Model C4",
        "submateri": "Gaya arsitektur (Monolit Modular, Layered, Event-Driven, Microservices), Architectural Decision Records (ADR), dan diagram C4.",
        "metode": "Kuliah & Studio Desain"
      },
      {
        "minggu": 5,
        "topik": "Perancangan Rinci, Clean Architecture, & Desain API",
        "submateri": "Kohesi tinggi dan kopling rendah, prinsip desain RESTful API (OpenAPI/Swagger), dan pengelolaan skema migrasi basis data.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 6,
        "topik": "Manajemen Proyek Perangkat Lunak & Estimasi",
        "submateri": "Sprint planning, story points, velocity, manajemen risiko, burndown chart, dan pengendalian ruang lingkup proyek.",
        "metode": "Kuliah & Kuis 1"
      },
      {
        "minggu": 7,
        "topik": "Sprint Review 1: Evaluasi Desain & MVP Awal",
        "submateri": "Presentasi rancangan arsitektur, backlog proyek tim, dan demonstrasi inkremen pertama perangkat lunak.",
        "metode": "Review Proyek"
      },
      {
        "minggu": 8,
        "topik": "Ujian Tengah Semester (UTS)",
        "submateri": "Evaluasi model proses, rekayasa kebutuhan, pemodelan arsitektur, dan manajemen proyek perangkat lunak.",
        "metode": "Ujian Tertulis"
      },
      {
        "minggu": 9,
        "topik": "Verifikasi, Validasi, & Pengujian Perangkat Lunak",
        "submateri": "Piramida pengujian, black-box (equivalence partitioning, boundary value) vs white-box (cakupan cabang/jalur), dan pengujian integrasi.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 10,
        "topik": "Pengujian Otomatis E2E & Kualitas Kode Statis",
        "submateri": "Pengujian antarmuka otomatis (Playwright), deteksi code smell & technical debt (SonarQube), serta disiplin code review.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 11,
        "topik": "Manajemen Konfigurasi & Pipeline CI/CD",
        "submateri": "Strategi percabangan Git (Trunk-Based / GitFlow), Semantic Versioning, dan otomasi build-test-lint di GitHub Actions.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 12,
        "topik": "Kontainerisasi, Deployment, & Praktik DevOps",
        "submateri": "Docker multi-stage build, Docker Compose, manajemen konfigurasi lingkungan, observability (logging & monitoring), serta rollback.",
        "metode": "Kuliah & Kuis 2"
      },
      {
        "minggu": 13,
        "topik": "Keamanan Perangkat Lunak (Secure SDLC)",
        "submateri": "Ancaman OWASP Top 10, pemodelan ancaman (STRIDE), manajemen rahasia (secrets), dan pemindaian kerentanan dependensi.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 14,
        "topik": "Evolusi, Pemeliharaan, & Etika Profesi RPL",
        "submateri": "Refactoring sistem warisan (legacy), hukum Lehman tentang evolusi perangkat lunak, lisensi open-source, dan kode etik ACM/IEEE.",
        "metode": "Kuliah & Studi Kasus"
      },
      {
        "minggu": 15,
        "topik": "Sprint Review Final & Evaluasi Sistem Terintegrasi",
        "submateri": "Demonstrasi produk akhir tim, audit laporan cakupan uji, evaluasi kualitas SonarQube, dan retrospektif tim.",
        "metode": "Presentasi Proyek"
      },
      {
        "minggu": 16,
        "topik": "Ujian Akhir Semester (UAS)",
        "submateri": "Evaluasi menyeluruh pengujian, penjaminan kualitas, CI/CD, keamanan SDLC, dan pemeliharaan perangkat lunak.",
        "metode": "Ujian Tertulis"
      }
    ],
    "tech_stack": [
      {
        "nama": "TypeScript & Node.js / Java",
        "kategori": "Bahasa & Runtime",
        "peran": "Pengembangan layanan backend/frontend bertipe kuat pada proyek tim"
      },
      {
        "nama": "Git & GitHub Actions",
        "kategori": "VCS & CI/CD",
        "peran": "Kolaborasi pull request, code review, serta pipeline build dan pengujian otomatis"
      },
      {
        "nama": "Docker & Docker Compose",
        "kategori": "DevOps & Kontainer",
        "peran": "Pengemasan lingkungan aplikasi dan basis data secara konsisten"
      },
      {
        "nama": "Jest & Playwright",
        "kategori": "Pengujian Otomatis",
        "peran": "Pengujian unit, integrasi API, dan pengujian end-to-end berbasis peramban"
      },
      {
        "nama": "SonarQube",
        "kategori": "Kualitas Kode",
        "peran": "Analisis statis untuk pelacakan bug, kerentanan keamanan, dan technical debt"
      },
      {
        "nama": "PlantUML, OpenAPI, & Jira",
        "kategori": "Desain & Manajemen",
        "peran": "Dokumentasi arsitektur C4/UML, kontrak REST API, serta pengelolaan papan Scrum"
      }
    ],
    "evaluasi": [
      {
        "komponen": "Proyek Rekayasa Tim (3 Sprint & Dokumentasi)",
        "bobot": "40%"
      },
      {
        "komponen": "Praktikum Pengujian, CI/CD, & Kualitas",
        "bobot": "20%"
      },
      {
        "komponen": "Ujian Tengah Semester (UTS)",
        "bobot": "20%"
      },
      {
        "komponen": "Ujian Akhir Semester (UAS)",
        "bobot": "20%"
      }
    ],
    "referensi": [
      "Sommerville, I. (2016). Software Engineering (10th ed.). Pearson.",
      "Pressman, R. S., & Maxim, B. R. (2020). Software Engineering: A Practitioner's Approach (9th ed.). McGraw-Hill.",
      "Winters, T., Manshreck, T., & Wright, H. (2020). Software Engineering at Google. O'Reilly Media."
    ],
    "pdf_filename": "IF3104-Silabus-Rekayasa-Perangkat-Lunak.pdf",
    "pdf_url": "silabus/IF3104-Silabus-Rekayasa-Perangkat-Lunak.pdf",
    "membuka_mk": [],
    "pdf_size_kb": 89
  },
  {
    "kode": "IF3201",
    "nama": "Bioinformatika",
    "nama_inggris": "Bioinformatics and Computational Biology",
    "kategori": "peminatan",
    "tambahan_prasyarat": false,
    "semester": 6,
    "sks": 3,
    "rumpun": "Peminatan Sains Komputasional",
    "koordinator": "Dr. Indah Permata Sari, S.Si., M.Kom.",
    "deskripsi": "Mata kuliah peminatan interdisipliner ini menerapkan teknik algoritma, pemodelan probabilistik, dan statistika untuk menganalisis data biologis berskala genomik dan proteomik. Mahasiswa mempelajari penjajaran sekuens DNA/protein, perakitan genom berbasis graf, rekonstruksi pohon filogenetik, analisis ekspresi gen (RNA-Seq), hingga prediksi struktur protein komputasional.",
    "prasyarat": [
      {
        "kode": "IF2201",
        "status": "Wajib Lulus (Min. C)"
      },
      {
        "kode": "IF2102",
        "status": "Wajib Lulus (Min. C)"
      },
      {
        "kode": "IF2203",
        "status": "Wajib Lulus (Min. C)"
      }
    ],
    "catatan_prasyarat": "Membutuhkan Analisis Algoritma (DP & graf), Teori Peluang (HMM), serta Statistika (pengujian ekspresi diferensial).",
    "capaian_pembelajaran": [
      {
        "kode": "CPMK-1",
        "cpl": "CPL-2",
        "deskripsi": "Mampu mengakses, memvalidasi, dan memproses format data biologis standar (FASTA, FASTQ, GenBank, PDB) dari repositori genomik internasional secara terprogram."
      },
      {
        "kode": "CPMK-2",
        "cpl": "CPL-3",
        "deskripsi": "Mampu mengimplementasikan dan menganalisis algoritma penjajaran sekuens (Needleman-Wunsch, Smith-Waterman), pencarian heuristik (BLAST), serta perakitan genom menggunakan graf de Bruijn."
      },
      {
        "kode": "CPMK-3",
        "cpl": "CPL-3",
        "deskripsi": "Mampu memodelkan motif biologis dan anotasi gen menggunakan Profile Hidden Markov Model (HMM) serta merekonstruksi pohon evolusi (filogenetika)."
      },
      {
        "kode": "CPMK-4",
        "cpl": "CPL-4",
        "deskripsi": "Mampu merancang pipeline analisis transkriptomik (ekspresi gen diferensial dengan koreksi uji berganda) dan mengeksplorasi bioinformatika struktural secara reprodusibel."
      }
    ],
    "silabus": [
      {
        "minggu": 1,
        "topik": "Dogma Sentral Biologi Molekuler & Data Biologis",
        "submateri": "DNA, RNA, kode genetik, protein, basis data NCBI/UniProt, serta format berkas FASTA dan FASTQ.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 2,
        "topik": "Penjajaran Sekuens Global (Needleman-Wunsch)",
        "submateri": "Formulasi pemrograman dinamis, matriks substitusi (PAM & BLOSUM), penalti gap linear & affine.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 3,
        "topik": "Penjajaran Sekuens Lokal (Smith-Waterman) & Ruang Linear",
        "submateri": "Penyelarasan sub-sekuens terkonservasi, optimasi memori algoritma Hirschberg, dan skor signifikansi.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 4,
        "topik": "Pencarian Basis Data Skala Besar: BLAST & FASTA",
        "submateri": "Strategi seed-and-extend, indeks k-mer, interpretasi statistik E-value dan bit-score menggunakan BLAST+.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 5,
        "topik": "Penjajaran Sekuens Berganda (Multiple Sequence Alignment)",
        "submateri": "Skor Sum-of-Pairs, metode progresif (Clustal Omega), penyelarasan iteratif (MUSCLE), dan identifikasi daerah terkonservasi.",
        "metode": "Kuliah & Kuis 1"
      },
      {
        "minggu": 6,
        "topik": "Indeksasi Genom & Pemetaan Read (BWT & FM-Index)",
        "submateri": "Suffix Array, Burrows-Wheeler Transform (BWT), pemetaan sekuens pendek hasil Next-Generation Sequencing (NGS).",
        "metode": "Kuliah & Tutorial"
      },
      {
        "minggu": 7,
        "topik": "Perakitan Genom (Genome Assembly)",
        "submateri": "Masalah perakitan shotgun, graf Overlap-Layout-Consensus (OLC), graf de Bruijn, dan lintasan Euler untuk kontig.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 8,
        "topik": "Ujian Tengah Semester (UTS)",
        "submateri": "Evaluasi penjajaran sekuens, matriks skor, BLAST, MSA, BWT, dan perakitan genom.",
        "metode": "Ujian Tertulis"
      },
      {
        "minggu": 9,
        "topik": "Hidden Markov Model dalam Bioinformatika",
        "submateri": "Identifikasi pulau CpG, pencarian gen (gene finding), Profile HMM, serta algoritma Viterbi & Baum-Welch.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 10,
        "topik": "Pencarian Motif DNA & Regulasi Gen",
        "submateri": "Position Weight Matrix (PWM), algoritma Gibbs Sampling, dan Expectation-Maximization (MEME) untuk menemukan situs ikat.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 11,
        "topik": "Rekonstruksi Pohon Filogenetik",
        "submateri": "Model substitusi evolusi (Jukes-Cantor, Kimura), metode jarak (UPGMA, Neighbor-Joining), Maximum Parsimony, dan Maximum Likelihood.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 12,
        "topik": "Analisis Ekspresi Gen & Transkriptomik (RNA-Seq)",
        "submateri": "Normalisasi jumlah pembacaan, pengujian ekspresi diferensial di R/Bioconductor, volcano plot, dan pengayaan jalur biologis.",
        "metode": "Kuliah & Kuis 2"
      },
      {
        "minggu": 13,
        "topik": "Bioinformatika Struktural & Prediksi Struktur Protein",
        "submateri": "Struktur sekunder/tersier protein, berkas PDB, superposisi struktur, pemodelan homologi, dan pengantar AlphaFold.",
        "metode": "Kuliah & Demo"
      },
      {
        "minggu": 14,
        "topik": "Alur Kerja Reprodusibel (Snakemake) & Etika Data Genomik",
        "submateri": "Otomasi pipeline analisis NGS dengan Snakemake, privasi data genetik, dan bioetika komputasional.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 15,
        "topik": "Presentasi Proyek Akhir Analisis Bioinformatika",
        "submateri": "Pemaparan studi kasus genomik/filogenetik/ekspresi gen menggunakan pipeline otomatis dan visualisasi ilmiah.",
        "metode": "Presentasi Proyek"
      },
      {
        "minggu": 16,
        "topik": "Ujian Akhir Semester (UAS)",
        "submateri": "Evaluasi komprehensif HMM biologis, pencarian motif, filogenetika, transkriptomik, dan bioinformatika struktural.",
        "metode": "Ujian Tertulis"
      }
    ],
    "tech_stack": [
      {
        "nama": "Python 3 & Biopython",
        "kategori": "Bahasa & Pustaka Utama",
        "peran": "Akses API NCBI Entrez, parsing FASTA/GenBank, dan implementasi algoritma sekuens"
      },
      {
        "nama": "Bahasa R & Bioconductor",
        "kategori": "Statistika Genomik",
        "peran": "Analisis ekspresi gen diferensial (DESeq2/edgeR) dan visualisasi heatmap/volcano plot"
      },
      {
        "nama": "BLAST+ & Clustal Omega",
        "kategori": "Perangkat Bioinformatika",
        "peran": "Pencarian homologi basis data sekuens dan penjajaran sekuens berganda (MSA)"
      },
      {
        "nama": "Snakemake",
        "kategori": "Workflow Engine",
        "peran": "Otomasi pipeline analisis bioinformatika yang skalabel dan reprodusibel"
      },
      {
        "nama": "Jupyter Notebook",
        "kategori": "Lingkungan Riset",
        "peran": "Integrasi eksperimen komputasi, interpretasi biologis, dan visualisasi pohon filogenetik"
      }
    ],
    "evaluasi": [
      {
        "komponen": "Praktikum Algoritma & Pipeline Bioinformatika",
        "bobot": "25%"
      },
      {
        "komponen": "Proyek Akhir Riset Genomik/Transkriptomik",
        "bobot": "30%"
      },
      {
        "komponen": "Ujian Tengah Semester (UTS)",
        "bobot": "20%"
      },
      {
        "komponen": "Ujian Akhir Semester (UAS)",
        "bobot": "25%"
      }
    ],
    "referensi": [
      "Compeau, P., & Pevzner, P. (2018). Bioinformatics Algorithms: An Active Learning Approach (3rd ed.). Active Learning Publishers.",
      "Durbin, R., Eddy, S., Krogh, A., & Mitchison, G. (1998). Biological Sequence Analysis: Probabilistic Models of Proteins and Nucleic Acids. Cambridge University Press.",
      "Pevsner, J. (2015). Bioinformatics and Functional Genomics (3rd ed.). Wiley-Blackwell."
    ],
    "pdf_filename": "IF3201-Silabus-Bioinformatika.pdf",
    "pdf_url": "silabus/IF3201-Silabus-Bioinformatika.pdf",
    "membuka_mk": [],
    "pdf_size_kb": 89
  },
  {
    "kode": "IF3202",
    "nama": "Logika Samar",
    "nama_inggris": "Fuzzy Logic and Soft Computing",
    "kategori": "peminatan",
    "tambahan_prasyarat": false,
    "semester": 6,
    "sks": 3,
    "rumpun": "Peminatan Sistem Cerdas & Kendali",
    "koordinator": "Dr. Ir. Suryo Wibowo, M.T.",
    "deskripsi": "Mata kuliah peminatan ini mempelajari teori himpunan samar (fuzzy sets) dan sistem inferensi samar untuk memodelkan penalaran manusia yang mengandung ketidakpastian linguistik serta ketidaktepatan batas. Mencakup fungsi keanggotaan, relasi samar, metode inferensi Mamdani, Sugeno, dan Tsukamoto, sistem kendali samar, Fuzzy C-Means, hingga sistem hibrida neuro-fuzzy (ANFIS).",
    "prasyarat": [
      {
        "kode": "IF1101",
        "status": "Wajib Lulus (Min. C)"
      },
      {
        "kode": "IF1202",
        "status": "Wajib Lulus (Min. C)"
      },
      {
        "kode": "IF2102",
        "status": "Wajib Lulus (Min. C)"
      }
    ],
    "catatan_prasyarat": "Membutuhkan Matematika Diskrit (himpunan & logika klasik), Kalkulus Multivariabel (integrasi defuzzifikasi), dan Teori Peluang (komparasi ketidakpastian).",
    "capaian_pembelajaran": [
      {
        "kode": "CPMK-1",
        "cpl": "CPL-1",
        "deskripsi": "Mampu membedakan ketidakpastian probabilistik dengan kesamaran linguistik serta memformalkan operasi himpunan samar, alpha-cut, dan relasi samar."
      },
      {
        "kode": "CPMK-2",
        "cpl": "CPL-2",
        "deskripsi": "Mampu merancang variabel linguistik, fungsi keanggotaan, basis aturan (rule base), dan memilih metode defuzzifikasi yang sesuai dengan karakteristik masalah."
      },
      {
        "kode": "CPMK-3",
        "cpl": "CPL-3",
        "deskripsi": "Mampu membangun dan menyimulasikan Sistem Inferensi Samar (FIS) menggunakan metode Mamdani, Takagi-Sugeno-Kang (TSK), dan Tsukamoto untuk pendukung keputusan serta kendali otomatis."
      },
      {
        "kode": "CPMK-4",
        "cpl": "CPL-3",
        "deskripsi": "Mampu mengimplementasikan algoritma pengelompokan Fuzzy C-Means (FCM) serta arsitektur hibrida Adaptive Neuro-Fuzzy Inference System (ANFIS) untuk penyetelan aturan berbasis data."
      }
    ],
    "silabus": [
      {
        "minggu": 1,
        "topik": "Pengantar Ketidakpastian & Himpunan Samar",
        "submateri": "Himpunan tegas (crisp) vs himpunan samar (Zadeh), perbedaan fuzziness vs probabilitas, dan contoh aplikasi industri.",
        "metode": "Kuliah & Diskusi"
      },
      {
        "minggu": 2,
        "topik": "Fungsi Keanggotaan & Variabel Linguistik",
        "submateri": "Bentuk segitiga, trapesium, Gaussian, generalized bell, sigmoid; konsep support, core, height, dan alpha-cut.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 3,
        "topik": "Operasi Himpunan Samar & T-Norm / S-Norm",
        "submateri": "Operator standar Zadeh (min/max/komplemen), T-norm & T-conorm (algebraic, bounded, drastic), dan modifier linguistik (hedge).",
        "metode": "Kuliah & Tutorial"
      },
      {
        "minggu": 4,
        "topik": "Relasi Samar & Prinsip Ekstensi Zadeh",
        "submateri": "Komposisi relasi samar (max-min dan max-product), sifat refleksif/simetris/transitif samar, dan aritmetika bilangan samar.",
        "metode": "Kuliah & Latihan"
      },
      {
        "minggu": 5,
        "topik": "Penalaran Aproksimatif & Implikasi Samar",
        "submateri": "Aturan IF-THEN samar, Generalized Modus Ponens (GMP), implikasi Mamdani, Larsen, Zadeh, dan Lukasiewicz.",
        "metode": "Kuliah & Kuis 1"
      },
      {
        "minggu": 6,
        "topik": "Arsitektur Sistem Inferensi Samar (FIS) & Fuzzifikasi",
        "submateri": "Alur fuzzifikasi, mesin inferensi, agregasi keluaran aturan, serta analisis kelengkapan dan konsistensi basis aturan.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 7,
        "topik": "Metode Defuzzifikasi",
        "submateri": "Centroid of Area (CoA), Bisector, Mean of Maximum (MoM), Smallest/Largest of Maximum, dan evaluasi sensitivitas.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 8,
        "topik": "Ujian Tengah Semester (UTS)",
        "submateri": "Evaluasi himpunan samar, fungsi keanggotaan, relasi samar, penalaran aproksimatif, dan defuzzifikasi.",
        "metode": "Ujian Tertulis"
      },
      {
        "minggu": 9,
        "topik": "Sistem Inferensi Mamdani & Tsukamoto",
        "submateri": "Perancangan lengkap FIS Mamdani dan fungsi monotonik Tsukamoto untuk sistem pendukung keputusan multikriteria.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 10,
        "topik": "Sistem Inferensi Takagi-Sugeno-Kang (TSK)",
        "submateri": "Konsekuen konstanta (orde-0) dan linear (orde-1), rata-rata terbobot, efisiensi komputasi, dan perbandingan dengan Mamdani.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 11,
        "topik": "Sistem Kendali Logika Samar (Fuzzy Logic Controller)",
        "submateri": "Kontroler samar lingkar tertutup (PID-Fuzzy), permukaan kendali (control surface), studi kasus suhu, robotika, dan lalu lintas.",
        "metode": "Kuliah & Simulasi"
      },
      {
        "minggu": 12,
        "topik": "Pengelompokan Data dengan Fuzzy C-Means (FCM)",
        "submateri": "Partisi keras vs lunak, fungsi objektif FCM, parameter fuzzifier m, iterasi pembaruan sentroid, dan indeks validitas klaster.",
        "metode": "Kuliah & Kuis 2"
      },
      {
        "minggu": 13,
        "topik": "Sistem Hibrida Neuro-Fuzzy: ANFIS",
        "submateri": "Arsitektur 5-lapisan ANFIS, algoritma pembelajaran hibrida (Least Squares + Backpropagation), dan ekstraksi aturan dari data.",
        "metode": "Kuliah & Praktikum"
      },
      {
        "minggu": 14,
        "topik": "Himpunan Samar Tipe-2 & Optimasi Basis Aturan",
        "submateri": "Footprint of Uncertainty (FOU) pada Interval Type-2 Fuzzy, serta pengantar optimasi parameter samar dengan algoritma genetika.",
        "metode": "Kuliah & Diskusi"
      },
      {
        "minggu": 15,
        "topik": "Presentasi Proyek Akhir Sistem Inferensi Samar",
        "submateri": "Demonstrasi aplikasi pendukung keputusan, kendali cerdas, atau klasterisasi FCM/ANFIS lengkap dengan analisis permukaan keluaran.",
        "metode": "Presentasi Proyek"
      },
      {
        "minggu": 16,
        "topik": "Ujian Akhir Semester (UAS)",
        "submateri": "Evaluasi menyeluruh FIS Mamdani/Sugeno/Tsukamoto, kendali samar, Fuzzy C-Means, dan ANFIS.",
        "metode": "Ujian Tertulis"
      }
    ],
    "tech_stack": [
      {
        "nama": "Python 3 & scikit-fuzzy",
        "kategori": "Bahasa & Pustaka Utama",
        "peran": "Perancangan fungsi keanggotaan, basis aturan FIS, defuzzifikasi, dan Fuzzy C-Means"
      },
      {
        "nama": "MATLAB Fuzzy Logic Toolbox",
        "kategori": "Perangkat Simulasi",
        "peran": "Pemodelan visual sistem Mamdani/Sugeno, analisis permukaan kendali, dan pelatihan ANFIS"
      },
      {
        "nama": "GNU Octave",
        "kategori": "Alternatif Open-Source",
        "peran": "Simulasi skrip kendali samar dan verifikasi perhitungan matriks relasi samar"
      },
      {
        "nama": "NumPy & Matplotlib",
        "kategori": "Komputasi & Visualisasi",
        "peran": "Plot kurva derajat keanggotaan, daerah agregasi, dan permukaan respons 3D"
      },
      {
        "nama": "Jupyter Notebook",
        "kategori": "Lingkungan Kerja",
        "peran": "Eksperimen interaktif penyetelan parameter aturan dan pelaporan uji kasus"
      }
    ],
    "evaluasi": [
      {
        "komponen": "Tugas Perhitungan & Praktikum Simulasi",
        "bobot": "25%"
      },
      {
        "komponen": "Proyek Akhir Sistem Cerdas Berbasis Samar",
        "bobot": "30%"
      },
      {
        "komponen": "Ujian Tengah Semester (UTS)",
        "bobot": "20%"
      },
      {
        "komponen": "Ujian Akhir Semester (UAS)",
        "bobot": "25%"
      }
    ],
    "referensi": [
      "Ross, T. J. (2017). Fuzzy Logic with Engineering Applications (4th ed.). Wiley.",
      "Klir, G. J., & Yuan, B. (1995). Fuzzy Sets and Fuzzy Logic: Theory and Applications. Prentice Hall.",
      "Jang, J.-S. R., Sun, C.-T., & Mizutani, E. (1997). Neuro-Fuzzy and Soft Computing. Prentice Hall."
    ],
    "pdf_filename": "IF3202-Silabus-Logika-Samar.pdf",
    "pdf_url": "silabus/IF3202-Silabus-Logika-Samar.pdf",
    "membuka_mk": [],
    "pdf_size_kb": 89
  }
];
