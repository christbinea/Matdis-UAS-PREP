import type { ExamPaper, SetIdentityGroup, SubCpmkMeta } from '../types/exam';

export const SUB_CPMK_LIST: SubCpmkMeta[] = [
  {
    id: 'sub-cpmk-9',
    code: 'Sub-CPMK 9',
    shortTitle: 'Himpunan & Operasi',
    description:
      'Mahasiswa mampu menyatakan himpunan dengan beragam cara, menentukan hubungan dua buah himpunan, dan menggunakan operasi-operasi pada himpunan untuk memecahkan permasalahan.',
  },
  {
    id: 'sub-cpmk-10',
    code: 'Sub-CPMK 10',
    shortTitle: 'Fungsi & Komposisi',
    description:
      'Mahasiswa mampu menjelaskan fungsi dan kaitannya dengan himpunan menentukan tipe fungsi, dan menerapkan operasi pada fungsi untuk memecahkan permasalahan.',
  },
  {
    id: 'sub-cpmk-11',
    code: 'Sub-CPMK 11',
    shortTitle: 'Barisan, Deret & Countability',
    description:
      'Mahasiswa mampu menjelaskan barisan dan kaitannya dengan fungsi, menyatakan deret dari suatu barisan dengan menggunakan notasi yang tepat, dan menerapkan konsep barisan untuk menentukan sifat countable dari suatu himpunan.',
  },
  {
    id: 'sub-cpmk-12',
    code: 'Sub-CPMK 12',
    shortTitle: 'Induksi Matematika',
    description:
      'Mahasiswa mampu menerapkan metode pembuktian induksi untuk membuktikan sebuah pernyataan.',
  },
  {
    id: 'sub-cpmk-13',
    code: 'Sub-CPMK 13',
    shortTitle: 'Aturan Berhitung & Pigeonhole',
    description:
      'Mahasiswa mampu menerapkan berbagai prinsip aturan dasar berhitung dan prinsip sarang merpati (pigeonhole principle).',
  },
  {
    id: 'sub-cpmk-14',
    code: 'Sub-CPMK 14',
    shortTitle: 'Permutasi & Kombinasi',
    description:
      'Mahasiswa mampu menerapkan berbagai konsep permutasi, kombinasi dan variasi dari permutasi dan kombinasi tersebut untuk memecahkan masalah berhitung.',
  },
  {
    id: 'sub-cpmk-15',
    code: 'Sub-CPMK 15',
    shortTitle: 'Koefisien Binomial',
    description:
      'Mahasiswa mampu menerapkan konsep koefisien binomial untuk memecahkan masalah.',
  },
];

export const SET_IDENTITIES_APPENDIX: SetIdentityGroup[] = [
  {
    name: 'Commutative Laws',
    identities: ['$A \\cup B = B \\cup A$', '$A \\cap B = B \\cap A$'],
  },
  {
    name: 'Identity Laws',
    identities: ['$A \\cup \\emptyset = A$', '$A \\cap U = A$'],
  },
  {
    name: 'Associative Laws',
    identities: [
      '$(A \\cup B) \\cup C = A \\cup (B \\cup C)$',
      '$(A \\cap B) \\cap C = A \\cap (B \\cap C)$',
    ],
  },
  {
    name: 'Complement Laws',
    identities: ["$A \\cup A' = U$", "$A \\cap A' = \\emptyset$"],
  },
  {
    name: 'Distributive Laws',
    identities: [
      '$A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)$',
      '$A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)$',
    ],
  },
  {
    name: 'Double Complement Law',
    identities: ["$(A')' = A$"],
  },
  {
    name: "De Morgan's Laws",
    identities: [
      "$(A \\cup B)' = A' \\cap B'$",
      "$(A \\cap B)' = A' \\cup B'$",
    ],
  },
  {
    name: 'Idempotent Laws',
    identities: ['$A \\cup A = A$', '$A \\cap A = A$'],
  },
  {
    name: 'Absorption Laws',
    identities: ['$A \\cup (A \\cap B) = A$', '$A \\cap (A \\cup B) = A$'],
  },
  {
    name: 'Universal Bound Laws',
    identities: ['$A \\cup U = U$', '$A \\cap \\emptyset = \\emptyset$'],
  },
  {
    name: 'Set Difference Law',
    identities: ["$A - B = A \\cap B'$"],
  },
  {
    name: 'Complements of U and ∅',
    identities: ["$U' = \\emptyset$", "$\\emptyset' = U$"],
  },
];

export const EXAM_PAPERS: ExamPaper[] = [
  {
    id: 'gasal-25-26',
    courseCode: 'CSGE601010',
    courseName: 'Matematika Diskret 1',
    semesterLabel: 'UAS Semester Gasal 2025/2026',
    shortYear: '2025/2026',
    dateLabel: '12 Desember 2025',
    timeLabel: '08.30–11.00',
    durationMinutes: 150,
    lecturers:
      'Ari Saptawijaya, Arlisa Yuliawati, Dina Chahyati, Ika Alfina, Syifa Nurhayati, Tusty Nadia Maghfira',
    totalQuestions: 7,
    totalPoints: 100,
    pdfUrl:
      '/assets/aistudio/Gasal_25-26_UAS_MD_1_Reguler_reordered_896963a2f904c98e6fbf41e889224b2a_5446cf1a.pdf',
    rulesSummary: [
      'Ujian bersifat tutup buku dan tanpa alat bantu hitung.',
      'Berkas ujian terdiri atas 6 lembar (7 soal).',
      'Dilengkapi Lampiran Set Identities pada halaman 2.',
    ],
    questions: [
      {
        id: '25-26-q1',
        paperId: 'gasal-25-26',
        paperShortLabel: 'Gasal 2025/2026',
        number: 1,
        headerTitle: 'Soal 1 (Sub CPMK 9) – 15 poin',
        points: 15,
        subCpmks: ['sub-cpmk-9'],
        pdfPage: 3,
        prompt:
          'Diberikan himpunan-himpunan sebagai berikut (untuk soal 1a-1c):\n$$A = \\{\\emptyset, \\{\\emptyset\\}, 1, \\{1\\}, \\{1, \\{\\emptyset\\}\\}\\}, \\qquad B = \\{1, \\{\\emptyset\\}\\}$$',
        subQuestions: [
          {
            label: 'a.',
            pointsLabel: '[3 poin]',
            body: 'Tentukan nilai kebenaran dari $\\{\\{\\emptyset\\}\\} \\subseteq \\wp(B)$. Jelaskan jawaban Anda.',
            solution:
              '**Salah (False).** Himpunan kuasa dari $B = \\{1, \\{\\emptyset\\}\\}$ adalah:\n$$\\wp(B) = \\{\\emptyset, \\{1\\}, \\{\\{\\emptyset\\}\\}, \\{1, \\{\\emptyset\\}\\}\\}$$\nAgar $\\{\\{\\emptyset\\}\\} \\subseteq \\wp(B)$ bernilai benar, setiap anggota $\\{\\{\\emptyset\\}\\}$—yaitu $\\{\\emptyset\\}$—harus merupakan anggota $\\wp(B)$. Namun $\\{\\emptyset\\} \\notin \\wp(B)$ karena $\\emptyset \\notin B$ (yang benar adalah $\\{\\{\\emptyset\\}\\} \\in \\wp(B)$).',
          },
          {
            label: 'b.',
            pointsLabel: '[3 poin]',
            body: 'Tentukan $A - (A \\cap B)$',
            solution:
              'Kedua anggota $B$ ($1$ dan $\\{\\emptyset\\}$) ada di $A$, sehingga:\n$$A \\cap B = \\{1, \\{\\emptyset\\}\\}$$\n$$A - (A \\cap B) = \\{\\emptyset, \\{1\\}, \\{1, \\{\\emptyset\\}\\}\\}$$\nElemen $\\{1, \\{\\emptyset\\}\\}$ tidak ikut terbuang karena ia adalah satu elemen $A$, bukan elemen $B$.',
          },
          {
            label: 'c.',
            pointsLabel: '[3 poin]',
            body: 'Tentukan $(A \\oplus B) \\cap B$',
            solution:
              'Perhatikan bahwa $A \\oplus B = (A - B) \\cup (B - A)$. Karena semua anggota $B$ ada di $A$, maka $B - A = \\emptyset$, sehingga:\n$$A - B = \\{\\emptyset, \\{1\\}, \\{1, \\{\\emptyset\\}\\}\\}$$\n$$A \\oplus B = (A - B) \\cup \\emptyset = \\{\\emptyset, \\{1\\}, \\{1, \\{\\emptyset\\}\\}\\}$$\nIrisan himpunan tersebut dengan $B = \\{1, \\{\\emptyset\\}\\}$ kosong karena tidak ada anggota $A \\oplus B$ yang sama dengan $1$ atau $\\{\\emptyset\\}$:\n$$(A \\oplus B) \\cap B = \\emptyset$$',
          },
          {
            label: 'd.',
            pointsLabel: '[6 poin]',
            body: 'Buktikan menggunakan identitas himpunan bahwa untuk sembarang himpunan $A$ dan $B$ berlaku:\n$$A - (A - B) = A \\cap B$$\nTuliskan hukum identitas himpunan yang digunakan pada **setiap langkah**.',
            solution:
              'Mulai dari ruas kiri (notasi $X\'$ menyatakan komplemen $X$):\n$$\\begin{aligned} A - (A - B) &= A \\cap (A - B)\' && \\text{(Set Difference Law)} \\\\ &= A \\cap (A \\cap B\')\' && \\text{(Set Difference Law)} \\\\ &= A \\cap (A\' \\cup (B\')\') && \\text{(De Morgan\'s Law)} \\\\ &= A \\cap (A\' \\cup B) && \\text{(Double Complement Law)} \\\\ &= (A \\cap A\') \\cup (A \\cap B) && \\text{(Distributive Law)} \\\\ &= \\emptyset \\cup (A \\cap B) && \\text{(Complement Law)} \\\\ &= (A \\cap B) \\cup \\emptyset && \\text{(Commutative Law)} \\\\ &= A \\cap B && \\text{(Identity Law)} \\end{aligned}$$\nTerbukti.',
          },
        ],
      },
      {
        id: '25-26-q2',
        paperId: 'gasal-25-26',
        paperShortLabel: 'Gasal 2025/2026',
        number: 2,
        headerTitle: 'Soal 2 (Sub CPMK 10 dan 11) – 17 poin',
        points: 17,
        subCpmks: ['sub-cpmk-10', 'sub-cpmk-11'],
        pdfPage: 4,
        subQuestions: [
          {
            label: 'a.',
            pointsLabel: '[4 poin]',
            body: 'Diberikan *summation* formula sebagai berikut:\n$$\\sum_{k=1}^{n} k = \\frac{n(n+1)}{2} \\qquad \\sum_{k=1}^{n} k^2 = \\frac{n(n+1)(2n+1)}{6}$$\nMenggunakan kedua formula di atas, tentukan hasil dari\n$$\\sum_{k=1}^{5} (3k^2 - 5k + 3)$$',
            solution:
              'Dengan sifat linearitas sigma untuk $n = 5$:\n$$\\begin{aligned} \\sum_{k=1}^{5} (3k^2 - 5k + 3) &= 3\\sum_{k=1}^{5} k^2 - 5\\sum_{k=1}^{5} k + \\sum_{k=1}^{5} 3 \\\\ &= 3 \\cdot \\frac{5(5+1)(2(5)+1)}{6} - 5 \\cdot \\frac{5(5+1)}{2} + 3(5) \\\\ &= 3 \\cdot \\frac{5 \\cdot 6 \\cdot 11}{6} - 5 \\cdot 15 + 15 \\\\ &= 3(55) - 75 + 15 = 165 - 75 + 15 = 105 \\end{aligned}$$',
          },
          {
            label: 'b.',
            pointsLabel: '[13 poin]',
            body: 'Diketahui fungsi $h: Z^+ \\to A$ dengan $h(x) = 8x - 4$',
            subItems: [
              {
                label: 'i.',
                body: 'Tentukan himpunan $A$ agar fungsi $h$ **bijektif**, dan buktikan bahwa fungsi $h$ **bijektif** dengan $A$ yang dipilih.',
              },
              {
                label: 'ii.',
                body: 'Apakah himpunan $A$ **countable**? Jelaskan jawaban Anda.',
              },
            ],
            solution:
              '**i.** Pilih kodomain $A$ sama dengan daerah hasil (range) dari $h$, yaitu:\n$$A = \\{8x - 4 \\mid x \\in \\mathbb{Z}^+\\} = \\{4, 12, 20, 28, \\ldots\\}$$\n*Bukti $h$ injektif (satu-ke-satu):*\nAmbil sembarang $x_1, x_2 \\in \\mathbb{Z}^+$ dengan $h(x_1) = h(x_2)$. Maka $8x_1 - 4 = 8x_2 - 4 \\implies 8x_1 = 8x_2 \\implies x_1 = x_2$. Jadi $h$ injektif.\n\n*Bukti $h$ surjektif (pada):*\nAmbil sembarang $y \\in A$. Berdasarkan definisi $A$, terdapat $x \\in \\mathbb{Z}^+$ sehingga $y = 8x - 4$, yakni $x = \\frac{y + 4}{8} \\in \\mathbb{Z}^+$. Substitusi memberikan $h(x) = 8\\left(\\frac{y+4}{8}\\right) - 4 = y$. Jadi $h$ surjektif.\nKarena $h$ injektif dan surjektif, maka $h$ bijektif.\n\n**ii.** **Ya**, himpunan $A$ adalah *countable* (tepatnya *countably infinite*) karena terdapat fungsi bijektif $h: \\mathbb{Z}^+ \\to A$ (sehingga kardinalitasnya sama dengan $\\mathbb{Z}^+$).',
          },
        ],
      },
      {
        id: '25-26-q3',
        paperId: 'gasal-25-26',
        paperShortLabel: 'Gasal 2025/2026',
        number: 3,
        headerTitle: 'Soal 3 (Sub CPMK 12) – 15 poin',
        points: 15,
        subCpmks: ['sub-cpmk-12'],
        pdfPage: 7,
        prompt:
          'Buktikan dengan induksi matematika bahwa untuk setiap bilangan bulat $n \\ge 3$ berlaku $n^2 + 5n \\le 3^n$.',
        solution:
          'Misalkan $P(n): n^2 + 5n \\le 3^n$ untuk setiap bilangan bulat $n \\ge 3$.\n\n**1. Langkah Basis ($n = 3$):**\n$$P(3): 3^2 + 5(3) = 9 + 15 = 24 \\le 27 = 3^3$$\n$P(3)$ terbukti benar.\n\n**2. Hipotesis Induksi:**\nAsumsikan $P(k)$ berlaku untuk suatu bilangan bulat $k \\ge 3$, yaitu:\n$$k^2 + 5k \\le 3^k$$\n\n**3. Langkah Induksi ($n = k + 1$):**\nPerlu ditunjukkan $P(k+1): (k+1)^2 + 5(k+1) \\le 3^{k+1}$.\n$$\\begin{aligned} (k+1)^2 + 5(k+1) &= k^2 + 2k + 1 + 5k + 5 \\\\ &= (k^2 + 5k) + (2k + 6) \\\\ &\\le 3^k + (2k + 6) && \\text{(hipotesis induksi)} \\\\ &\\le 3^k + (k^2 + 5k) && \\text{(karena } 2k + 6 \\le k^2 + 5k \\text{ untuk } k \\ge 3\\text{)} \\\\ &\\le 3^k + 3^k && \\text{(hipotesis induksi)} \\\\ &= 2 \\cdot 3^k < 3 \\cdot 3^k = 3^{k+1} \\end{aligned}$$\n*Justifikasi $2k + 6 \\le k^2 + 5k$:* ekuivalen dengan $k^2 + 3k - 6 \\ge 0$; untuk $k \\ge 3$ berlaku $k^2 + 3k - 6 \\ge 9 + 9 - 6 = 12 > 0$.\n\nTerbukti $P(k) \\to P(k+1)$, sehingga $n^2 + 5n \\le 3^n$ berlaku untuk setiap bilangan bulat $n \\ge 3$.',
      },
      {
        id: '25-26-q4',
        paperId: 'gasal-25-26',
        paperShortLabel: 'Gasal 2025/2026',
        number: 4,
        headerTitle: 'Soal 4 (Sub CPMK 14) – 16 poin',
        points: 16,
        subCpmks: ['sub-cpmk-14'],
        pdfPage: 8,
        prompt:
          'Sebuah *nursery* (kebun bibit tanaman) menjual lima jenis tanaman bunga, yaitu mawar, anggrek, melati, anyelir dan aster yang dijual dalam satuan pot tanaman. Setiap tanaman dari jenis bunga yang sama dianggap identik dan persediaan tanaman bunga di *nursery* tersebut tidak terbatas. Anda diminta Ibu Anda untuk membeli 10 pot tanaman bunga di *nursery* tersebut.',
        subQuestions: [
          {
            label: 'a.',
            pointsLabel: '[10 poin]',
            body: 'Berapa cara memilih 10 pot tanaman bunga tersebut jika Ibu Anda meminta paling sedikit 3 bunga mawar dan paling banyak 2 bunga anggrek?',
            solution:
              'Misalkan $x_1, x_2, x_3, x_4, x_5 \\ge 0$ berturut-turut adalah jumlah pot mawar, anggrek, melati, anyelir, dan aster.\nDiperlukan solusi bulat non-negatif dari:\n$$x_1 + x_2 + x_3 + x_4 + x_5 = 10 \\quad \\text{dengan } x_1 \\ge 3 \\text{ dan } x_2 \\le 2$$\nSubstitusi $y_1 = x_1 - 3 \\ge 0$, sehingga:\n$$y_1 + x_2 + x_3 + x_4 + x_5 = 7 \\quad \\text{dengan } x_2 \\le 2$$\nGunakan komplemen (atau penjumlahan kasus $x_2 = 0, 1, 2$):\n- Total solusi tanpa batas atas $x_2$: $\\binom{7 + 5 - 1}{7} = \\binom{11}{7} = \\frac{11!}{7!\\,4!} = 330$.\n- Solusi pelanggaran ($x_2 \\ge 3$): substitusi $y_2 = x_2 - 3 \\ge 0 \\implies y_1 + y_2 + x_3 + x_4 + x_5 = 4$, banyaknya $\\binom{4 + 5 - 1}{4} = \\binom{8}{4} = \\frac{8!}{4!\\,4!} = 70$.\n\nBanyaknya cara memilih:\n$$\\binom{11}{7} - \\binom{8}{4} = \\frac{11!}{7!\\,4!} - \\frac{8!}{4!\\,4!} = 330 - 70 = 260 \\text{ cara}$$',
          },
          {
            label: 'b.',
            pointsLabel: '[6 poin]',
            body: 'Seandainya terpilih 10 pot bunga yang terdiri dari 4 bunga mawar, 2 bunga anggrek, 3 bunga melati dan 1 bunga aster, ada berapa cara menyusun kesepuluh pot di teras rumah Anda dalam suatu barisan?',
            solution:
              'Karena tanaman dengan jenis bunga yang sama dianggap identik, ini adalah permutasi dengan objek yang tidak dapat dibedakan (multiset):\n$$\\frac{10!}{4!\\,2!\\,3!\\,1!} = 12.600 \\text{ cara}$$',
          },
        ],
        footerNote:
          'Untuk setiap sub soal, jelaskan jawaban Anda, jangan hanya menulis hasil akhir. Hasil akhir minimal diselesaikan sampai bentuk faktorial atau perkaliannya.',
      },
      {
        id: '25-26-q5',
        paperId: 'gasal-25-26',
        paperShortLabel: 'Gasal 2025/2026',
        number: 5,
        headerTitle: 'Soal 5 (Sub CPMK 11 dan 12) – 15 poin',
        points: 15,
        subCpmks: ['sub-cpmk-11', 'sub-cpmk-12'],
        pdfPage: 9,
        prompt:
          'Diberikan sebuah barisan $a_n$ yang direpresentasikan ke dalam relasi rekurensi sebagai berikut.\n$$a_n = a_{n-1} + 2a_{n-3} \\text{ dengan } a_0 = 0, \\, a_1 = 1, \\, a_2 = 3 \\text{ dan } n \\ge 3$$',
        subQuestions: [
          {
            label: 'a.',
            pointsLabel: '[3 poin]',
            body: 'Tuliskan enam suku pertama dari barisan $a_n$ dengan melengkapi nilai dari $a_3$ hingga $a_5$ berikut.\n$$a_0 = 0; \\quad a_1 = 1; \\quad a_2 = 3; \\quad a_3 = \\underline{\\hspace{2.2em}}; \\quad a_4 = \\underline{\\hspace{2.2em}}; \\quad a_5 = \\underline{\\hspace{2.2em}};$$',
            solution:
              '- $a_3 = a_2 + 2a_0 = 3 + 2(0) = 3$\n- $a_4 = a_3 + 2a_1 = 3 + 2(1) = 5$\n- $a_5 = a_4 + 2a_2 = 5 + 2(3) = 11$\nJadi: $a_0 = 0;\\; a_1 = 1;\\; a_2 = 3;\\; a_3 = 3;\\; a_4 = 5;\\; a_5 = 11.$',
          },
          {
            label: 'b.',
            pointsLabel: '[12 poin]',
            body: 'Menggunakan *strong induction*, buktikan bahwa **$a_n + a_{n-1}$ merupakan bilangan genap untuk semua bilangan bulat $n \\ge 2$**. *Petunjuk: Didefinisikan $P(n): a_n + a_{n-1} = 2p$; untuk semua bilangan bulat $n \\ge 2$ dan suatu bilangan bulat $p$.*',
            solution:
              'Definisikan $P(n): a_n + a_{n-1} = 2p$ untuk suatu bilangan bulat $p$, bagi setiap bilangan bulat $n \\ge 2$.\n\n**1. Langkah Basis ($n = 2$ dan $n = 3$):**\n*(Relasi rekurensi berlaku mulai $n \\ge 3$, sehingga langkah induktif dimulai dari $k \\ge 3$.)*\n- $P(2)$: $a_2 + a_1 = 3 + 1 = 4 = 2(2)$ (terbukti benar).\n- $P(3)$: $a_3 + a_2 = 3 + 3 = 6 = 2(3)$ (terbukti benar).\n\n**2. Hipotesis Induksi Kuat:**\nAsumsikan $P(j)$ berlaku untuk setiap $2 \\le j \\le k$ dengan $k \\ge 3$, yaitu $a_j + a_{j-1} = 2p$ untuk suatu bilangan bulat $p$.\n\n**3. Langkah Induksi ($n = k + 1$):**\nPerlu dibuktikan $P(k+1): a_{k+1} + a_k = 2p\'$ untuk suatu bilangan bulat $p\'$.\nKarena $k + 1 \\ge 4$ dan $k \\ge 3$, gunakan rumus rekurensi untuk $a_{k+1}$ dan $a_k$:\n$$\\begin{aligned} a_{k+1} + a_k &= (a_k + 2a_{k-2}) + (a_{k-1} + 2a_{k-3}) && \\text{(rumus rekurensi)} \\\\ &= (a_k + a_{k-1}) + 2(a_{k-2} + a_{k-3}) && \\text{(kelompokkan suku)} \\\\ &= 2p + 2(a_{k-2} + a_{k-3}) && \\text{(hipotesis induksi } P(k)\\text{)} \\\\ &= 2(p + a_{k-2} + a_{k-3}) && \\text{(faktorkan 2)} \\end{aligned}$$\nKarena semua suku barisan merupakan bilangan bulat, $p\' = p + a_{k-2} + a_{k-3} \\in \\mathbb{Z}$, sehingga $a_{k+1} + a_k$ genap ($P(k+1)$ benar). Terbukti dengan *strong induction*.',
          },
        ],
      },
      {
        id: '25-26-q6',
        paperId: 'gasal-25-26',
        paperShortLabel: 'Gasal 2025/2026',
        number: 6,
        headerTitle: 'Soal 6 (Sub CPMK 15) - 7 poin',
        points: 7,
        subCpmks: ['sub-cpmk-15'],
        pdfPage: 10,
        prompt:
          'Tentukan koefisien $x^{98}y^{48}$ pada ekspansi $\\left(\\frac{3}{2}x^2 - 3y^3\\right)^{65}$ menggunakan teorema binomial berikut.\n$$(x + y)^n = \\sum_{i=0}^{n} \\binom{n}{i} x^{n-i} y^i$$',
        footerNote:
          'Tuliskan langkah-langkah pengerjaan Anda, jawaban minimal sampai bentuk faktorial atau perkaliannya.',
        solution:
          'Dengan teorema binomial untuk $a = \\frac{3}{2}x^2$, $b = -3y^3$, dan $n = 65$, suku ke-$i$ adalah:\n$$\\binom{65}{i} \\left(\\frac{3}{2}x^2\\right)^{65-i} (-3y^3)^i = \\binom{65}{i} \\left(\\frac{3}{2}\\right)^{65-i} (-3)^i \\, x^{2(65-i)} y^{3i}$$\nCocokkan pangkat variabel:\n- $3i = 48 \\implies i = 16$\n- Cek pangkat $x$: $2(65 - 16) = 2(49) = 98$ (cocok).\n\nMaka koefisien $x^{98}y^{48}$ adalah:\n$$\\binom{65}{16} \\left(\\frac{3}{2}\\right)^{49} (-3)^{16} = \\frac{65!}{16!\\,49!} \\cdot \\frac{3^{49}}{2^{49}} \\cdot 3^{16} = \\frac{65!}{16!\\,49!} \\cdot \\frac{3^{65}}{2^{49}}$$',
      },
      {
        id: '25-26-q7',
        paperId: 'gasal-25-26',
        paperShortLabel: 'Gasal 2025/2026',
        number: 7,
        headerTitle: 'Soal 7 (Sub CPMK 13) - 15 poin',
        points: 15,
        subCpmks: ['sub-cpmk-13'],
        pdfPage: 11,
        prompt:
          'Suatu sistem mengharuskan penggunanya untuk membuat PIN. PIN dianggap valid jika panjangnya 6, tersusun dari angka 0-9 dan memuat minimal 5 angka berbeda. Sebagai contoh, “123123” tidak valid karena hanya terdiri dari 3 angka berbeda yaitu 1,2,3 saja, sedangkan “123455” merupakan PIN yang valid.',
        subQuestions: [
          {
            label: 'a.',
            pointsLabel: '[10 poin]',
            body: 'Berapa banyak PIN valid yang dapat dibuat?',
            solution:
              'PIN valid panjang 6 dengan minimal 5 angka berbeda terbagi menjadi dua kasus saling lepas:\n\n**Kasus 1: Tepat 6 angka berbeda.**\n$$P(10, 6) = \\frac{10!}{4!} = 10 \\times 9 \\times 8 \\times 7 \\times 6 \\times 5 = 151.200$$\n\n**Kasus 2: Tepat 5 angka berbeda** (1 angka muncul 2 kali, 4 angka lainnya muncul masing-masing 1 kali).\n- Pilih 5 angka dari 10 angka: $\\binom{10}{5} = 252$.\n- Pilih 1 dari 5 angka tersebut yang muncul dua kali: $\\binom{5}{1} = 5$.\n- Susun 6 digit dengan 1 digit berulang dua kali: $\\frac{6!}{2!} = 360$.\nTotal Kasus 2: $\\binom{10}{5} \\cdot 5 \\cdot \\frac{6!}{2!} = 252 \\times 5 \\times 360 = 453.600$.\n\n**Total PIN valid:**\n$$N = \\frac{10!}{4!} + \\binom{10}{5} \\cdot 5 \\cdot \\frac{6!}{2!} = 151.200 + 453.600 = 604.800$$',
          },
          {
            label: 'b.',
            pointsLabel: '[5 poin]',
            body: 'Berapa **minimal** pengguna sistem tersebut agar dapat dipastikan bahwa **setidaknya** 3 di antaranya memiliki PIN valid yang sama?',
            solution:
              'Berdasarkan *Generalized Pigeonhole Principle*, dengan $N = 604.800$ PIN valid sebagai sarang (*pigeonholes*), agar dipastikan terdapat setidaknya $k = 3$ pengguna (*pigeons*) dengan PIN sama:\n$$\\left\\lceil \\frac{M}{N} \\right\\rceil \\ge 3 \\implies M_{\\min} = 2N + 1 = 2(604.800) + 1 = 1.209.601 \\text{ pengguna}$$',
          },
        ],
        footerNote:
          'Untuk setiap sub soal, jelaskan jawaban Anda, jangan hanya menulis hasil akhir. Hasil akhir minimal diselesaikan sampai bentuk faktorial atau perkaliannya.',
      },
    ],
  },
  {
    id: 'gasal-24-25',
    courseCode: 'CSGE601010',
    courseName: 'Matematika Diskret 1',
    semesterLabel: 'UAS Semester Gasal 2024/2025',
    shortYear: '2024/2025',
    dateLabel: '20 Desember 2024',
    timeLabel: '08.30–11.00',
    durationMinutes: 150,
    lecturers:
      'Aprinaldi, Ari Saptawijaya, Arlisa Yuliawati, Dina Chahyati, Jessica Naraiswari Arwidarasti, Ika Alfina, Pudy Prima',
    totalQuestions: 7,
    totalPoints: 100,
    pdfUrl:
      '/assets/aistudio/Final_UAS_MD_1_-_Reg_-_Gasal_2024_2025-1_0153575beaafaf41a7a279385e39a287_d1582ef4.pdf',
    rulesSummary: [
      'Ujian bersifat tutup buku dan tanpa alat bantu hitung.',
      'Berkas ujian terdiri atas 6 lembar (7 soal).',
      'Mencakup Sub-CPMK 9 hingga Sub-CPMK 15.',
    ],
    questions: [
      {
        id: '24-25-q1',
        paperId: 'gasal-24-25',
        paperShortLabel: 'Gasal 2024/2025',
        number: 1,
        headerTitle: 'Soal 1 (Sub CPMK 10) – 15 poin',
        points: 15,
        subCpmks: ['sub-cpmk-10'],
        pdfPage: 3,
        prompt:
          'Diketahui fungsi $f: \\mathbb{R} \\to \\mathbb{Z}$, dengan $f(x) = \\left\\lceil \\frac{3}{2}x \\right\\rceil + 4$ dan $g: \\mathbb{Z} \\to \\mathbb{R}$, dengan $g(x) = 2x + 1$.',
        subQuestions: [
          {
            label: 'a.',
            pointsLabel: '[5]',
            body: 'Definisikan $g \\circ f(x)$ lengkap dengan domain dan kodomainnya.',
            solution:
              'Karena kodomain $f$ adalah $\\mathbb{Z}$ dan domain $g$ adalah $\\mathbb{Z}$, komposisi $g \\circ f$ terdefinisi dengan:\n- Domain: $\\mathbb{R}$\n- Kodomain: $\\mathbb{R}$\n- Rumus fungsi:\n$$g \\circ f: \\mathbb{R} \\to \\mathbb{R}, \\quad (g \\circ f)(x) = g(f(x)) = 2\\left(\\left\\lceil \\frac{3}{2}x \\right\\rceil + 4\\right) + 1 = 2\\left\\lceil \\frac{3}{2}x \\right\\rceil + 9$$',
          },
          {
            label: 'b.',
            pointsLabel: '[10]',
            body: 'Tunjukkan bahwa $g \\circ f(x)$ **tidak injektif** dan **tidak surjektif**. Berikan contoh penyangkal untuk masing-masing sifat yang tidak dimiliki tersebut.',
            solution:
              '**1. Tidak injektif:**\nAmbil contoh penyangkal $x_1 = 0 \\in \\mathbb{R}$ dan $x_2 = -\\frac{1}{2} \\in \\mathbb{R}$ dengan $x_1 \\neq x_2$.\n$$(g \\circ f)(0) = 2\\lceil 0 \\rceil + 9 = 9, \\qquad (g \\circ f)\\left(-\\frac{1}{2}\\right) = 2\\left\\lceil -\\frac{3}{4} \\right\\rceil + 9 = 2(0) + 9 = 9$$\nOutput sama tetapi $x_1 \\neq x_2$, maka $g \\circ f$ tidak injektif.\n\n**2. Tidak surjektif:**\nNilai $\\lceil \\frac{3}{2}x \\rceil$ selalu bilangan bulat, sehingga $2\\lceil \\frac{3}{2}x \\rceil + 9$ selalu bilangan bulat ganjil. Ambil contoh penyangkal $y = 0 \\in \\mathbb{R}$:\n$$2\\left\\lceil \\frac{3}{2}x \\right\\rceil + 9 = 0 \\implies \\left\\lceil \\frac{3}{2}x \\right\\rceil = -\\frac{9}{2} \\notin \\mathbb{Z}$$\nAda $y \\in \\mathbb{R}$ (kodomain) yang tidak memiliki prapeta, maka $g \\circ f$ tidak surjektif.',
          },
        ],
      },
      {
        id: '24-25-q2',
        paperId: 'gasal-24-25',
        paperShortLabel: 'Gasal 2024/2025',
        number: 2,
        headerTitle: 'Soal 2 (Sub CPMK 9 dan 11) – 15 poin',
        points: 15,
        subCpmks: ['sub-cpmk-9', 'sub-cpmk-11'],
        pdfPage: 4,
        prompt:
          'Diberikan himpunan-himpunan sebagai berikut.\n$$A = \\{-1, 0, 1, 3, 5, 7, 9, 11, \\ldots\\}, \\quad B = \\{x \\in \\mathbb{Z} \\mid 1 \\le x \\le 10\\}, \\quad \\text{dan } C = \\{x \\in \\mathbb{Z} \\mid x \\text{ adalah bilangan genap}\\}$$',
        subQuestions: [
          {
            label: 'a.',
            pointsLabel: '[6]',
            body: 'Tunjukkan bahwa $\\wp(B \\cap A) \\cup \\wp(B \\cap C) \\neq \\wp(B \\cap (A \\cup C))$. Diketahui $\\wp(X)$ menyatakan *power set* atau himpunan kuasa dari himpunan $X$.',
            solution:
              'Tentukan terlebih dahulu himpunan-himpunan berikut:\n- $B \\cap A = \\{1, 3, 5, 7, 9\\}$\n- $B \\cap C = \\{2, 4, 6, 8, 10\\}$\n- $B \\cap (A \\cup C) = \\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\} = B$\n\nAmbil contoh penyangkal $S = \\{1, 2\\}$.\n- Karena $S \\subseteq B$, maka $\\{1, 2\\} \\in \\wp(B \\cap (A \\cup C))$.\n- Namun $\\{1, 2\\} \\not\\subseteq B \\cap A$ (sebab $2 \\notin B \\cap A$) dan $\\{1, 2\\} \\not\\subseteq B \\cap C$ (sebab $1 \\notin B \\cap C$), sehingga $\\{1, 2\\} \\notin \\wp(B \\cap A) \\cup \\wp(B \\cap C)$.\n\n(Alternatif via kardinalitas: $|\\wp(B \\cap A) \\cup \\wp(B \\cap C)| = 2^5 + 2^5 - 1 = 63 \\neq 2^{10} = 1024$.) Terbukti tidak sama.',
          },
          {
            label: 'b.',
            pointsLabel: '[9]',
            body: 'Diberikan sebuah fungsi $f: \\mathbb{Z}^+ \\to A$ dengan\n$$f(x) = \\begin{cases} x - 1, & \\text{jika } x = 1 \\\\ 2x - 5, & \\text{jika } x > 1 \\end{cases}$$\nBuktikan bahwa $A$ merupakan **himpunan yang *countable***.',
            solution:
              'Untuk membuktikan $A$ *countable*, cukup buktikan bahwa fungsi $f: \\mathbb{Z}^+ \\to A$ bersifat bijektif (injektif dan surjektif).\n\n**1. Injektif:**\n- Jika $x = 1$, $f(1) = 0$ (bilangan genap).\n- Jika $x > 1$, $f(x) = 2x - 5$ (selalu bilangan ganjil).\nMaka tidak mungkin $f(1) = f(x)$ untuk $x > 1$.\n- Untuk $x_1, x_2 > 1$: $f(x_1) = f(x_2) \\implies 2x_1 - 5 = 2x_2 - 5 \\implies x_1 = x_2$.\nJadi $f$ injektif.\n\n**2. Surjektif:**\nAmbil sembarang $y \\in A = \\{-1, 0, 1, 3, 5, 7, \\ldots\\}$.\n- Jika $y = 0$, pilih $x = 1 \\in \\mathbb{Z}^+$ sehingga $f(1) = 1 - 1 = 0$.\n- Jika $y \\in \\{-1, 1, 3, 5, \\ldots\\}$ ($y$ ganjil dan $y \\ge -1$), pilih $x = \\frac{y + 5}{2}$. Karena $y + 5$ genap dan $y + 5 \\ge 4$, maka $x \\in \\mathbb{Z}^+$ dengan $x \\ge 2 > 1$, dan $f(x) = 2\\left(\\frac{y+5}{2}\\right) - 5 = y$.\nJadi $f$ surjektif.\n\nKarena $f: \\mathbb{Z}^+ \\to A$ bijektif, maka $A$ adalah himpunan yang *countable*.',
          },
        ],
      },
      {
        id: '24-25-q3',
        paperId: 'gasal-24-25',
        paperShortLabel: 'Gasal 2024/2025',
        number: 3,
        headerTitle: 'Soal 3 (Sub CPMK 12) – 15 poin',
        points: 15,
        subCpmks: ['sub-cpmk-12'],
        pdfPage: 5,
        prompt:
          'Buktikan bahwa $5^n + 8n + 3$ habis dibagi 4, untuk $n \\ge 0$ dan $n \\in \\mathbb{Z}$',
        solution:
          'Misalkan $P(n)$ adalah pernyataan "$5^n + 8n + 3$ habis dibagi $4$" untuk $n \\ge 0, n \\in \\mathbb{Z}$.\n\n**1. Langkah Basis ($n = 0$):**\n$5^0 + 8(0) + 3 = 1 + 0 + 3 = 4 = 4(1)$, habis dibagi $4$. Jadi $P(0)$ benar.\n\n**2. Hipotesis Induksi:**\nAsumsikan $P(k)$ benar untuk suatu $k \\ge 0$, yaitu terdapat $m \\in \\mathbb{Z}$ sedemikian sehingga:\n$$5^k + 8k + 3 = 4m$$\n\n**3. Langkah Induksi ($n = k + 1$):**\n$$\\begin{aligned} 5^{k+1} + 8(k+1) + 3 &= 5 \\cdot 5^k + 8k + 11 \\\\ &= 5(5^k + 8k + 3) - 32k - 4 \\\\ &= 5(4m) - 4(8k + 1) \\\\ &= 4(5m - 8k - 1) \\end{aligned}$$\nKarena $5m - 8k - 1 \\in \\mathbb{Z}$, maka $5^{k+1} + 8(k+1) + 3$ habis dibagi $4$ ($P(k+1)$ benar). Terbukti.',
      },
      {
        id: '24-25-q4',
        paperId: 'gasal-24-25',
        paperShortLabel: 'Gasal 2024/2025',
        number: 4,
        headerTitle: 'Soal 4 (Sub CPMK 12) – 10 poin',
        points: 10,
        subCpmks: ['sub-cpmk-12'],
        pdfPage: 7,
        prompt:
          'Gunakan *strong induction* untuk membuktikan bahwa sebuah kelas yang beranggotakan 24 mahasiswa atau lebih bisa dibagi menjadi kelompok-kelompok yang beranggotakan 5 dan/atau 7 orang mahasiswa. Contoh: 62 mahasiswa dapat dibagi ke dalam 11 kelompok beranggotakan 5 orang dan 1 kelompok beranggotakan 7 orang.',
        solution:
          'Misalkan $P(n)$ adalah pernyataan bahwa $n$ mahasiswa dapat dibagi menjadi kelompok beranggotakan $5$ dan/atau $7$ orang ($n \\ge 24$).\n\n**1. Langkah Basis ($n = 24, 25, 26, 27, 28$):**\n- $n = 24 = 5(2) + 7(2)$\n- $n = 25 = 5(5) + 7(0)$\n- $n = 26 = 5(1) + 7(3)$\n- $n = 27 = 5(4) + 7(1)$\n- $n = 28 = 5(0) + 7(4)$\nKelima kasus basis benar.\n\n**2. Hipotesis Induksi Kuat:**\nAsumsikan $P(j)$ benar untuk semua bilangan bulat $j$ dengan $24 \\le j \\le k$ untuk suatu $k \\ge 28$.\n\n**3. Langkah Induksi ($n = k + 1$):**\nKarena $k \\ge 28$, maka $(k + 1) - 5 = k - 4 \\ge 24$, dan jelas $k - 4 \\le k$. Berdasarkan hipotesis induksi kuat, $P(k - 4)$ benar sehingga $k - 4$ mahasiswa dapat dibagi menjadi kelompok berisi 5 dan/atau 7 orang. Dengan menambahkan 1 kelompok baru berisi 5 orang, diperoleh tepat $(k - 4) + 5 = k + 1$ mahasiswa. Maka $P(k+1)$ benar. Terbukti.',
      },
      {
        id: '24-25-q5',
        paperId: 'gasal-24-25',
        paperShortLabel: 'Gasal 2024/2025',
        number: 5,
        headerTitle: 'Soal 5 (Sub CPMK 14) – 15 poin',
        points: 15,
        subCpmks: ['sub-cpmk-14'],
        pdfPage: 8,
        leadNote:
          'Kedua soal berikut ini tidak berhubungan. Jelaskan jawaban Anda, jangan hanya menulis hasil akhir. Untuk hasil akhir minimal diselesaikan sampai bentuk faktorial atau perkaliannya.',
        subQuestions: [
          {
            label: 'a.',
            pointsLabel: '[9]',
            body: 'Tujuh orang, A, B, C, D, E, F dan G akan menempati suatu barisan tempat duduk yang terdiri dari 9 kursi. Ada berapa cara ketujuh orang tersebut menempati barisan tempat duduk yang disediakan jika **A, B, dan C ingin selalu duduk bersebelahan** (menempati 3 kursi yang berdekatan tanpa celah kursi kosong), **D dan E tidak ingin bersebelahan**, sedangkan **F dan G bisa duduk di mana saja**.',
            solution:
              'Terdapat 7 orang dan 9 kursi, sehingga ada $2$ kursi kosong yang identik ($K, K$). Gabungkan A, B, C menjadi 1 blok `[ABC]` yang memiliki $3!$ permutasi internal.\n\n**Cara 1 (Komplemen):**\n- Total susunan 7 objek (`[ABC]`, D, E, F, G, K, K) tanpa syarat D dan E:\n$$3! \\cdot \\frac{7!}{2!} = 6 \\times 2.520 = 15.120$$\n- Susunan dengan D dan E duduk bersebelahan (gabung menjadi blok `[DE]` dengan $2!$ permutasi internal; total 6 objek: `[ABC]`, `[DE]`, F, G, K, K):\n$$3! \\cdot 2! \\cdot \\frac{6!}{2!} = 6 \\times 720 = 4.320$$\n- Jadi banyaknya cara agar D dan E tidak bersebelahan:\n$$3! \\cdot \\frac{7!}{2!} - 3! \\cdot 2! \\cdot \\frac{6!}{2!} = 15.120 - 4.320 = 10.800 \\text{ cara}$$\n\n*(Cek dengan metode celah: susun 5 objek selain D, E yaitu `[ABC]`, F, G, K, K dalam $3! \\cdot \\frac{5!}{2!} = 360$ cara, lalu pilih 2 dari 6 celah untuk D dan E dalam $P(6, 2) = 30$ cara $\\implies 360 \\times 30 = 10.800$.)*',
          },
          {
            label: 'b.',
            pointsLabel: '[6]',
            body: 'Di suatu kelas terdapat 50 siswa. Ada berapa cara membentuk 5 kelompok (**tidak diberi label**), yang terdiri dari 3 kelompok beranggotakan masing-masing 12 orang dan 2 kelompok beranggotakan masing-masing 7 orang?',
            solution:
              'Banyaknya cara membagi 50 siswa ke dalam kelompok berlabel berukuran 12, 12, 12, 7, 7 adalah $\\frac{50!}{12!\\,12!\\,12!\\,7!\\,7!}$.\nKarena kelompok **tidak diberi label**, susunan antar 3 kelompok berukuran 12 ($3!$) dan antar 2 kelompok berukuran 7 ($2!$) dianggap sama:\n$$\\frac{50!}{(12!)^3 \\cdot (7!)^2 \\cdot 3! \\cdot 2!}$$',
          },
        ],
      },
      {
        id: '24-25-q6',
        paperId: 'gasal-24-25',
        paperShortLabel: 'Gasal 2024/2025',
        number: 6,
        headerTitle: 'Soal 6 (Sub CPMK 13 dan 14) – 15 poin',
        points: 15,
        subCpmks: ['sub-cpmk-13', 'sub-cpmk-14'],
        pdfPage: 9,
        leadNote:
          'Soal berikut terdiri dari dua subsoal. Jelaskan jawaban Anda, jangan hanya menulis hasil akhir. Untuk hasil akhir minimal diselesaikan sampai bentuk faktorial atau perkaliannya.',
        prompt:
          'Sebuah restoran menyediakan **es krim** dengan **10 varian rasa**: coklat, vanilla, stroberi, durian, mangga, tiramisu, pistachio, blueberry, cookies and cream, dan mint choco.',
        subQuestions: [
          {
            label: 'a.',
            pointsLabel: '[6]',
            body: 'Sebagai bentuk promosi, setiap pelanggan yang makan di restoran tersebut akan menerima **1 porsi es krim** gratis dengan **varian rasa acak** (pelanggan tidak bisa memilih rasa). Greysia termasuk salah satu pelanggan restoran tersebut. **Minimum** berapa kali Greysia harus makan di restoran tersebut agar dia **setidaknya 13 kali mendapatkan es krim dengan varian rasa yang sama**?',
            solution:
              'Dengan *Generalized Pigeonhole Principle*, terdapat $10$ varian rasa (sarang merpati). Agar dipastikan mendapat setidaknya $13$ kali varian rasa yang sama:\n$$\\left\\lceil \\frac{N}{10} \\right\\rceil \\ge 13 \\implies N_{\\min} = 10 \\times (13 - 1) + 1 = 121 \\text{ kali}$$',
          },
          {
            label: 'b.',
            pointsLabel: '[9]',
            body: 'Tentukan banyaknya cara memilih **12 es krim** dengan ketentuan sebagai berikut:',
            bullets: [
              'terdiri dari **tepat 2 es krim rasa mint choco**,',
              'terdiri dari **paling sedikit 3 es krim rasa tiramisu**,',
              'jika memilih rasa **vanilla, stroberi**, atau **durian**, maka masing-masing **tidak lebih dari 3 es krim**,',
              'serta untuk rasa lainnya tidak ada ketentuan khusus.',
            ],
            solution:
              'Mint choco sudah pasti 2, sehingga tersisa $12 - 2 = 10$ es krim dari $9$ rasa lainnya.\nTiramisu minimal 3: ambil dulu 3 tiramisu ($t\' = t - 3 \\ge 0$), sehingga tersisa $10 - 3 = 7$ es krim dari $9$ rasa ($x_1 + x_2 + \\dots + x_9 = 7$) dengan syarat $x_{\\text{vanilla}}, x_{\\text{stroberi}}, x_{\\text{durian}} \\le 3$.\n\nGunakan Prinsip Inklusi-Eksklusi:\n- Tanpa batas atas: $\\binom{7 + 9 - 1}{7} = \\binom{15}{7} = \\frac{15!}{7!\\,8!} = 6.435$.\n- Melanggar tepat 1 syarat (misal $v \\ge 4$, $s \\ge 4$, atau $d \\ge 4$): ada $\\binom{3}{1} = 3$ pilihan rasa, sisa $7 - 4 = 3$ es krim untuk 9 rasa $\\implies 3 \\cdot \\binom{3 + 9 - 1}{3} = 3 \\binom{11}{3} = 3 \\cdot \\frac{11!}{3!\\,8!} = 495$.\n- Melanggar $\\ge 2$ syarat sekaligus: $0$ (karena $4 + 4 = 8 > 7$).\n\nBanyaknya cara:\n$$\\binom{15}{7} - 3\\binom{11}{3} = \\frac{15!}{7!\\,8!} - 3 \\cdot \\frac{11!}{3!\\,8!} = 6.435 - 495 = 5.940 \\text{ cara}$$',
          },
        ],
      },
      {
        id: '24-25-q7',
        paperId: 'gasal-24-25',
        paperShortLabel: 'Gasal 2024/2025',
        number: 7,
        headerTitle: 'Soal 7 (Sub CPMK 15) – 15 poin',
        points: 15,
        subCpmks: ['sub-cpmk-15'],
        pdfPage: 11,
        leadNote:
          'Soal berikut terdiri dari dua subsoal. Jelaskan jawaban Anda, jangan hanya menulis hasil akhir.',
        subQuestions: [
          {
            label: 'a.',
            pointsLabel: '[6]',
            body: 'Tentukan koefisien dari $x^{56}y^2$ pada ekspansi $(7x^2 - 2y)^{30}$.',
            note: 'Hasil akhir minimal diselesaikan sampai bentuk faktorial atau perkaliannya.',
            solution:
              'Suku ke-$k$ dari ekspansi $(7x^2 - 2y)^{30}$ adalah:\n$$\\binom{30}{k} (7x^2)^{30-k} (-2y)^k = \\binom{30}{k} 7^{30-k} (-2)^k \\, x^{60-2k} y^k$$\nUntuk mendapatkan $x^{56}y^2$, diperoleh $k = 2$ (cek: $60 - 2(2) = 56$).\nMaka koefisiennya adalah:\n$$\\binom{30}{2} \\cdot 7^{28} \\cdot (-2)^2 = \\frac{30!}{2!\\,28!} \\cdot 4 \\cdot 7^{28} = 435 \\cdot 4 \\cdot 7^{28} = 1740 \\cdot 7^{28}$$',
          },
          {
            label: 'b.',
            pointsLabel: '[9]',
            body: 'Sebutkan **term/suku** yang memiliki koefisien **435** pada ekspansi $(-x^2 - y)^{30}$',
            solution:
              'Perhatikan bahwa $(-x^2 - y)^{30} = (-1)^{30}(x^2 + y)^{30} = (x^2 + y)^{30}$.\nSuku ke-$k$ adalah:\n$$\\binom{30}{k} (x^2)^{30-k} y^k = \\binom{30}{k} x^{60-2k} y^k$$\nCari $k$ sedemikian sehingga $\\binom{30}{k} = 435$.\nKarena $\\binom{30}{2} = \\frac{30 \\times 29}{2} = 435$, dan berdasarkan simetri koefisien binomial $\\binom{30}{28} = \\binom{30}{2} = 435$, maka terdapat **dua suku**:\n- Untuk $k = 2$: **$435x^{56}y^2$**\n- Untuk $k = 28$: **$435x^4y^{28}$**',
          },
        ],
      },
    ],
  },
  {
    id: 'gasal-23-24',
    courseCode: 'CSGE601010',
    courseName: 'Matematika Diskret 1',
    semesterLabel: 'UAS Semester Gasal 2023/2024',
    shortYear: '2023/2024',
    dateLabel: '13 Desember 2023',
    timeLabel: '13.00–15.30',
    durationMinutes: 150,
    lecturers:
      'Ari Saptawijaya, Arlisa Yuliawati, Dinial Utami Nurul Qomariah, Jessica Naraiswari Arwidarasti, Meganingrum Arista Jiwanggi, Pudy Prima',
    totalQuestions: 9,
    totalPoints: 100,
    pdfUrl:
      '/assets/aistudio/_FINAL_REG__Soal_UAS_MD1_Gasal_2023_2024__1__efafb902724e3cb048e7653350498d6c_0b60c46a.pdf',
    rulesSummary: [
      'Sifat Ujian: Tutup Buku dan tidak diperkenankan menggunakan alat bantu apapun.',
      'Berkas soal terdiri dari 9 (sembilan) soal uraian.',
      'CPMK-1 berlaku untuk semua soal.',
    ],
    questions: [
      {
        id: '23-24-q1',
        paperId: 'gasal-23-24',
        paperShortLabel: 'Gasal 2023/2024',
        number: 1,
        headerTitle: 'Soal 1 (4 + 6 = 10 poin)',
        points: 10,
        subCpmks: ['sub-cpmk-9'],
        pdfPage: 2,
        prompt:
          'Himpunan $A_i$ didefinisikan sebagai $A_i = \\{0, 2i - 1\\}$, dengan $i$ adalah anggota dari $\\mathbb{Z}^+ \\cup \\{0\\}$, sedangkan $B$ merupakan hasil dari operasi himpunan $\\bigcup_{i=0}^{\\infty} A_i$',
        subQuestions: [
          {
            label: 'a.',
            body: 'Tentukan anggota dari $B$.',
            solution:
              'Evaluasi $A_i$ untuk $i = 0, 1, 2, 3, \\ldots$:\n- $A_0 = \\{0, -1\\}$\n- $A_1 = \\{0, 1\\}$\n- $A_2 = \\{0, 3\\}$\n- $A_3 = \\{0, 5\\}$, dan seterusnya.\nMaka gabungannya adalah:\n$$B = \\bigcup_{i=0}^{\\infty} A_i = \\{-1, 0, 1, 3, 5, 7, 9, \\ldots\\}$$',
          },
          {
            label: 'b.',
            body: 'Jika $C = \\{x \\in (\\mathbb{Z}^+ \\oplus B) \\mid x \\le 100\\}$, dan $\\mathcal{P}(S)$ menyatakan himpunan kuasa atau *power set* dari himpunan $S$, tentukan kardinalitas dari $\\mathcal{P}(C \\times C)$. Jelaskan jawaban Anda.',
            solution:
              'Beda simetris $\\mathbb{Z}^+ \\oplus B = (\\mathbb{Z}^+ - B) \\cup (B - \\mathbb{Z}^+)$:\n- $\\mathbb{Z}^+ - B = \\{2, 4, 6, 8, \\ldots\\}$ (semua bilangan bulat genap positif).\n- $B - \\mathbb{Z}^+ = \\{-1, 0\\}$.\n\nMaka $C = \\{-1, 0, 2, 4, 6, \\ldots, 100\\}$.\n- Banyak bilangan genap positif $\\le 100$ adalah $50$, ditambah $-1$ dan $0$, sehingga $|C| = 52$.\n- Kardinalitas hasil kali Kartesian: $|C \\times C| = |C| \\cdot |C| = 52 \\times 52 = 2.704$.\n- Kardinalitas himpunan kuasa:\n$$|\\mathcal{P}(C \\times C)| = 2^{|C \\times C|} = 2^{2704}$$',
          },
        ],
      },
      {
        id: '23-24-q2',
        paperId: 'gasal-23-24',
        paperShortLabel: 'Gasal 2023/2024',
        number: 2,
        headerTitle: 'Soal 2 (5 poin)',
        points: 5,
        subCpmks: ['sub-cpmk-9'],
        pdfPage: 2,
        prompt:
          'Tunjukkan bahwa $A \\cap \\overline{(B - C)} \\neq (A - B) \\cup (A - C)$ dengan menentukan contoh penyangkal yang tepat.',
        solution:
          'Ambil himpunan semesta $U = \\{1, 2\\}$ serta $A = \\{1\\}$, $B = \\{1\\}$, dan $C = \\{1\\}$.\n- **Ruas kiri:** $B - C = \\emptyset \\implies \\overline{(B - C)} = U = \\{1, 2\\}$, sehingga:\n$$A \\cap \\overline{(B - C)} = \\{1\\} \\cap \\{1, 2\\} = \\{1\\}$$\n- **Ruas kanan:** $A - B = \\emptyset$ dan $A - C = \\emptyset$, sehingga:\n$$(A - B) \\cup (A - C) = \\emptyset \\cup \\emptyset = \\emptyset$$\nKarena $\\{1\\} \\neq \\emptyset$, terbukti $A \\cap \\overline{(B - C)} \\neq (A - B) \\cup (A - C)$.\n\n*(Catatan: pada sebagian cetakan bank soal tanpa garis komplemen, yaitu $A \\cap (B - C) \\neq (A - B) \\cup (A - C)$, dapat digunakan contoh penyangkal $A = \\{1, 2, 3\\}, B = \\{1, 2\\}, C = \\{2\\}$ yang menghasilkan $\\{1\\} \\neq \\{1, 3\\}$; contoh tersebut sekaligus juga menyangkal bentuk dengan komplemen dengan $U = \\{1, 2, 3\\}$ karena $\\{2, 3\\} \\neq \\{1, 3\\}$.)*',
      },
      {
        id: '23-24-q3',
        paperId: 'gasal-23-24',
        paperShortLabel: 'Gasal 2023/2024',
        number: 3,
        headerTitle: 'Soal 3 (5 + 10 + 5 = 20 poin)',
        points: 20,
        subCpmks: ['sub-cpmk-10'],
        pdfPage: 3,
        prompt:
          'Diberikan fungsi $f$, $g$, dan $h$ yang memetakan $\\mathbb{R}^+ \\to \\mathbb{R}^+$ dengan definisi sebagai berikut:\n$$f(x) = 10 + x$$\n$$g(x) = x^2 + 1$$\n$$h(x) = \\sqrt{2x}$$',
        subQuestions: [
          {
            label: 'a.',
            body: 'Tentukan $(f \\circ g \\circ h)(x)$.',
            solution:
              '$$\\begin{aligned} (f \\circ g \\circ h)(x) &= f(g(h(x))) \\\\ &= f\\left(g(\\sqrt{2x})\\right) \\\\ &= f\\left((\\sqrt{2x})^2 + 1\\right) \\\\ &= f(2x + 1) = 10 + (2x + 1) = 2x + 11 \\end{aligned}$$\n(untuk $x \\in \\mathbb{R}^+$).',
          },
          {
            label: 'b.',
            body: 'Apakah fungsi $(f \\circ g \\circ h)(x)$ *invertible*? Buktikan jawaban Anda. Jika *invertible*, tuliskan fungsi inversnya.',
            solution:
              '**Tidak *invertible*.**\nMisalkan $k(x) = 2x + 11$ dengan $k: \\mathbb{R}^+ \\to \\mathbb{R}^+$. Fungsi *invertible* jika dan hanya jika bijektif.\n\n**1. Cek injektif:**\nJika $k(x_1) = k(x_2)$, maka $2x_1 + 11 = 2x_2 + 11 \\implies 2x_1 = 2x_2 \\implies x_1 = x_2$. Jadi $k$ injektif.\n\n**2. Cek surjektif:**\nDari $y = 2x + 11$ diperoleh $x = \\frac{y - 11}{2}$. Ambil contoh penyangkal $y = 1 \\in \\mathbb{R}^+$:\n$$x = \\frac{1 - 11}{2} = -5 \\notin \\mathbb{R}^+$$\nTerdapat $y \\in \\mathbb{R}^+$ (kodomain) yang tidak memiliki prapeta di $\\mathbb{R}^+$, sehingga $k$ tidak surjektif. Karena tidak bijektif, maka $f \\circ g \\circ h$ **tidak *invertible***.\n\n*(Catatan: jika kodomain dipersempit menjadi $(11, \\infty)$, inversnya adalah $k^{-1}(y) = \\frac{y - 11}{2}$.)*',
          },
          {
            label: 'c.',
            body: 'Jika $A = \\{2, 4, 6, 8, 10\\}$, tentukan himpunan peta dari $(f \\circ g \\circ h)(A)$.',
            solution:
              'Substitusikan setiap anggota $A$ ke $2x + 11$:\n- $x = 2 \\mapsto 15$\n- $x = 4 \\mapsto 19$\n- $x = 6 \\mapsto 23$\n- $x = 8 \\mapsto 27$\n- $x = 10 \\mapsto 31$\n\n$$(f \\circ g \\circ h)(A) = \\{15, 19, 23, 27, 31\\}$$',
          },
        ],
      },
      {
        id: '23-24-q4',
        paperId: 'gasal-23-24',
        paperShortLabel: 'Gasal 2023/2024',
        number: 4,
        headerTitle: 'Soal 4 (10 poin)',
        points: 10,
        subCpmks: ['sub-cpmk-12'],
        pdfPage: 5,
        prompt: 'Himpunan $S$ didefinisikan secara rekursif sebagai berikut:',
        promptBullets: [
          'Langkah Basis: $1 \\in S$',
          'Langkah Rekursif : Jika $a \\in S$ maka $a + 3 \\in S$',
        ],
        footerNote:
          'Buktikan dengan induksi matematika bahwa $S = \\{3n - 2 \\mid n \\in \\mathbb{Z}^+\\}$',
        solution:
          'Misalkan $T = \\{3n - 2 \\mid n \\in \\mathbb{Z}^+\\}$. Untuk membuktikan $S = T$, dibuktikan dua arah:\n\n**1. Buktikan $S \\subseteq T$ (Induksi Struktural):**\n- *Basis:* $1 \\in S$, dan $1 = 3(1) - 2 \\in T$ (karena $1 \\in \\mathbb{Z}^+$).\n- *Langkah Rekursif:* Asumsikan $a \\in T$, sehingga $a = 3k - 2$ untuk suatu $k \\in \\mathbb{Z}^+$. Maka $a + 3 = (3k - 2) + 3 = 3(k + 1) - 2 \\in T$ karena $k + 1 \\in \\mathbb{Z}^+$.\nJadi setiap elemen $S$ berada di $T$ ($S \\subseteq T$).\n\n**2. Buktikan $T \\subseteq S$ (Induksi Matematika pada $n \\in \\mathbb{Z}^+$):**\nMisalkan $P(n): 3n - 2 \\in S$.\n- *Basis ($n = 1$):* $3(1) - 2 = 1 \\in S$ (berdasarkan langkah basis $S$).\n- *Hipotesis Induksi:* Asumsikan $3k - 2 \\in S$ untuk suatu $k \\ge 1$.\n- *Langkah Induksi ($n = k + 1$):* Berdasarkan langkah rekursif $S$, karena $3k - 2 \\in S$, maka $(3k - 2) + 3 = 3(k + 1) - 2 \\in S$.\nJadi $T \\subseteq S$.\n\nKarena $S \\subseteq T$ dan $T \\subseteq S$, terbukti $S = \\{3n - 2 \\mid n \\in \\mathbb{Z}^+\\}$.',
      },
      {
        id: '23-24-q5',
        paperId: 'gasal-23-24',
        paperShortLabel: 'Gasal 2023/2024',
        number: 5,
        headerTitle: 'Soal 5 (10 poin)',
        points: 10,
        subCpmks: ['sub-cpmk-12'],
        pdfPage: 6,
        prompt:
          'Buktikan dengan induksi matematika kuat bahwa perangko senilai **minimal 11 sen** (11, 12, 13, dan seterusnya) dapat dibentuk menggunakan perangko senilai **4, 7 dan 9 sen** saja. Asumsikan terdapat tak hingga banyak perangko.',
        solution:
          'Misalkan $P(n)$ adalah pernyataan bahwa perangko senilai $n$ sen dapat dibentuk menggunakan perangko 4, 7, dan 9 sen ($n \\ge 11$).\n\n**1. Langkah Basis ($n = 11, 12, 13, 14$):**\n- $n = 11 = 4 + 7$\n- $n = 12 = 4 + 4 + 4$\n- $n = 13 = 4 + 9$\n- $n = 14 = 7 + 7$\nKeempat kasus basis benar.\n\n**2. Hipotesis Induksi Kuat:**\nAsumsikan $P(j)$ benar untuk semua bilangan bulat $j$ dengan $11 \\le j \\le k$ untuk suatu $k \\ge 14$.\n\n**3. Langkah Induksi ($n = k + 1$):**\nKarena $k \\ge 14$, maka $(k + 1) - 4 = k - 3 \\ge 11$ dan $k - 3 \\le k$. Berdasarkan hipotesis induksi kuat, $k - 3$ sen dapat dibentuk. Dengan menambahkan 1 buah perangko 4 sen, diperoleh tepat $(k - 3) + 4 = k + 1$ sen. Maka $P(k+1)$ benar. Terbukti.',
      },
      {
        id: '23-24-q6',
        paperId: 'gasal-23-24',
        paperShortLabel: 'Gasal 2023/2024',
        number: 6,
        headerTitle: 'Soal 6 (10 poin)',
        points: 10,
        subCpmks: ['sub-cpmk-13'],
        pdfPage: 7,
        prompt:
          'Raiza mengisi waktu luangnya dengan menuliskan sejumlah bilangan bulat positif yang lebih besar dari 99 secara acak. Tentukan paling sedikit banyaknya bilangan yang perlu ditulis oleh Raiza sedemikian sehingga dapat dipastikan terdapat minimal empat bilangan yang memiliki tiga digit akhir yang sama.',
        solution:
          'Bilangan bulat positif yang lebih besar dari 99 (minimal 100) memiliki tiga digit akhir dari `000` hingga `999`, sehingga terdapat $10 \\times 10 \\times 10 = 1.000$ kemungkinan kombinasi tiga digit akhir (sarang merpati).\n\nDengan *Generalized Pigeonhole Principle*, agar dipastikan terdapat minimal $4$ bilangan dengan tiga digit akhir sama:\n$$\\left\\lceil \\frac{N}{1000} \\right\\rceil \\ge 4 \\implies N_{\\min} = 1.000 \\times (4 - 1) + 1 = 3.001 \\text{ bilangan}$$',
      },
      {
        id: '23-24-q7',
        paperId: 'gasal-23-24',
        paperShortLabel: 'Gasal 2023/2024',
        number: 7,
        headerTitle: 'Soal 7 (6 + 6 = 12 poin)',
        points: 12,
        subCpmks: ['sub-cpmk-13', 'sub-cpmk-14'],
        pdfPage: 8,
        prompt:
          'Keluarga tupai yang terdiri atas seekor induk tupai dan enam ekor anaknya tinggal di sebuah pohon yang sangat besar. Semua tupai tersebut dapat dibedakan satu sama lainnya. Di pohon tersebut ada 10 lubang berbeda untuk tempat berteduh para tupai. Tupai-tupai ini suka makan biji kenari. Induk tupai telah memiliki persediaan 16 biji kenari dengan bentuk dan ukuran yang sama (tidak dapat dibedakan) untuk dibagikan kepada keenam ekor anaknya.',
        subQuestions: [
          {
            label: 'a.',
            body: 'Tentukan banyaknya cara untuk membagikan 16 biji kenari kepada enam ekor anak tupai jika setiap anak tupai mendapatkan setidaknya satu biji kenari.',
            solution:
              'Biji kenari identik (16 buah) dibagikan ke 6 anak tupai berbeda, masing-masing minimal 1 ($x_1 + x_2 + \\dots + x_6 = 16, \\; x_i \\ge 1$).\nBerikan dulu 1 biji ke tiap anak (tersisa $16 - 6 = 10$ biji bebas):\n$$\\binom{10 + 6 - 1}{10} = \\binom{15}{5} = \\frac{15!}{5!\\,10!} = 3.003 \\text{ cara}$$',
          },
          {
            label: 'b.',
            body: 'Kebetulan hari sedang hujan, semua tupai harus berteduh di dalam lubang pohon. Tentukan banyaknya cara untuk memetakan setiap tupai (induk dan anak-anaknya) ke dalam 10 lubang pohon yang tersedia. Diketahui setiap lubang pohon cukup untuk menampung seekor induk tupai saja atau hingga enam ekor anak tupai.',
            solution:
              'Setiap lubang hanya dapat menampung 1 induk (tanpa anak tupai) ATAU hingga 6 anak tupai:\n1. Pilih 1 dari 10 lubang berbeda untuk induk tupai: $10$ cara.\n2. Tersisa $9$ lubang berbeda untuk 6 anak tupai yang dapat dibedakan. Karena kapasitas satu lubang cukup hingga semua 6 anak tupai sekaligus, setiap anak tupai bebas memilih salah satu dari 9 lubang tersisa: $9^6$ cara.\n\nTotal banyaknya cara:\n$$10 \\times 9^6 = 10 \\times 531.441 = 5.314.410 \\text{ cara}$$',
          },
        ],
      },
      {
        id: '23-24-q8',
        paperId: 'gasal-23-24',
        paperShortLabel: 'Gasal 2023/2024',
        number: 8,
        headerTitle: 'Soal 8 (4 + 7 + 7 = 18 poin)',
        points: 18,
        subCpmks: ['sub-cpmk-14'],
        pdfPage: 9,
        prompt:
          'Ani baru saja membeli 12 CD musik dengan 6 genre pop, 3 jazz, dan 3 rock. Masing-masing CD memiliki judul yang berbeda. Ia ingin menyusun 12 CD tersebut ke dalam suatu kotak secara mendatar. Berapa banyak cara penyusunan, jika:',
        subQuestions: [
          {
            label: 'a.',
            body: 'Penyusunan CD bebas, tanpa ada syarat.',
            solution:
              'Semua 12 CD memiliki judul berbeda (dapat dibedakan), maka banyaknya penyusunan bebas:\n$$12! = 479.001.600 \\text{ cara}$$',
          },
          {
            label: 'b.',
            body: 'Dengan memperhatikan judul CD, 2 CD rock disusun di sebelah 4 CD pop, sedangkan sisanya bebas.',
            solution:
              'Menggunakan pendekatan blok standar:\n- Pilih dan susun 2 dari 3 CD rock: $P(3, 2) = \\frac{3!}{1!} = 6$.\n- Pilih dan susun 4 dari 6 CD pop: $P(6, 4) = \\frac{6!}{2!} = 360$.\n- Gabungkan blok `[2 Rock]` dan `[4 Pop]` agar bersebelahan: ada $2!$ cara urutan blok (`[2R][4P]` atau `[4P][2R]`).\n- Susun blok gabungan tersebut bersama $12 - 6 = 6$ CD sisa (total $7$ objek berbeda): $7!$ cara.\n\nTotal cara:\n$$P(3, 2) \\cdot P(6, 4) \\cdot 2! \\cdot 7! = 6 \\cdot 360 \\cdot 2 \\cdot 5.040 = 21.772.800$$',
          },
          {
            label: 'c.',
            body: 'Tanpa memperhatikan judul CD, 3 CD jazz disusun di sebelah 2 CD pop sedangkan sisanya bebas.',
            solution:
              'Judul diabaikan, sehingga CD dengan genre sama dianggap identik (6 P, 3 J, dan 3 R). Gunakan permutasi dengan unsur identik dan **prinsip inklusi–eksklusi**.\n\nMisalkan $X$ = susunan yang memuat pola `JJJPP` dan $Y$ = susunan yang memuat pola `PPJJJ`. Yang dicari adalah $|X \\cup Y| = |X| + |Y| - |X \\cap Y|$:\n\n- **$|X|$:** pola `JJJPP` dianggap satu blok. Sisa di luar blok: 4 P dan 3 R. Total 8 objek (1 blok, 4 P identik, 3 R identik):\n$$|X| = \\frac{8!}{4!\\,3!} = 280$$\n- **$|Y|$:** pola `PPJJJ` dianggap satu blok. Dengan cara yang sama:\n$$|Y| = \\frac{8!}{4!\\,3!} = 280$$\n- **$|X \\cap Y|$:** karena J hanya ada 3, kedua pola harus memakai `JJJ` yang sama sehingga susunan memuat blok `PPJJJPP`. Sisa di luar blok: 2 P dan 3 R. Total 6 objek (1 blok, 2 P identik, 3 R identik):\n$$|X \\cap Y| = \\frac{6!}{2!\\,3!} = 60$$\n\n**Total cara:**\n$$|X \\cup Y| = \\frac{8!}{4!\\,3!} + \\frac{8!}{4!\\,3!} - \\frac{6!}{2!\\,3!} = 280 + 280 - 60 = 500 \\text{ cara}$$\n\n*(Susunan seperti `PPJJJPP...` memenuhi kedua pola sekaligus sehingga terhitung dua kali jika hanya menghitung $2 \\cdot \\frac{8!}{4!\\,3!} = 560$; irisannya wajib dikurangkan satu kali.)*',
          },
        ],
      },
      {
        id: '23-24-q9',
        paperId: 'gasal-23-24',
        paperShortLabel: 'Gasal 2023/2024',
        number: 9,
        headerTitle: 'Soal 9 (5 poin)',
        points: 5,
        subCpmks: ['sub-cpmk-15'],
        pdfPage: 10,
        prompt:
          'Tentukan koefisien $x^4$ dari ekspansi binomial $\\left(\\frac{1}{x} + \\frac{x^2}{2}\\right)^{50}$.',
        solution:
          'Suku ke-$k$ dari ekspansi $\\left(x^{-1} + \\frac{x^2}{2}\\right)^{50}$ adalah:\n$$\\binom{50}{k} (x^{-1})^{50-k} \\left(\\frac{x^2}{2}\\right)^k = \\binom{50}{k} \\frac{1}{2^k} \\, x^{3k - 50}$$\nUntuk mencari koefisien $x^4$, samakan pangkat $x$:\n$$3k - 50 = 4 \\implies 3k = 54 \\implies k = 18$$\nMaka koefisien $x^4$ adalah:\n$$\\binom{50}{18} \\cdot \\frac{1}{2^{18}} = \\frac{50!}{18!\\,32!\\,2^{18}}$$',
      },
    ],
  },
  {
    id: 'gasal-21-22',
    courseCode: 'CSGE601010',
    courseName: 'Matematika Diskret 1',
    semesterLabel: 'UAS Semester Gasal 2021/2022',
    shortYear: '2021/2022',
    dateLabel: 'Semester Gasal 2021/2022',
    timeLabel: '150 Menit',
    durationMinutes: 150,
    lecturers: 'Tim Pengajar CSGE601010 Matematika Diskret 1',
    totalQuestions: 9,
    totalPoints: 0,
    pdfUrl: '/assets/aistudio/Bank_Soal_UAS_MD1_Per_Materi_aa46d3d8.pdf',
    rulesSummary: [
      'Ujian bersifat tutup buku dan tanpa alat bantu hitung.',
      'Terdiri atas 9 soal dari arsip UAS Gasal 2021/2022.',
    ],
    questions: [
      {
        id: '21-22-q1',
        paperId: 'gasal-21-22',
        paperShortLabel: 'Gasal 2021/2022',
        number: 1,
        headerTitle: 'Soal 1',
        points: 0,
        subCpmks: ['sub-cpmk-9'],
        pdfPage: 3,
        prompt: 'Pilihlah semua pernyataan yang benar:',
        subQuestions: [
          {
            label: '(1)',
            body: '$\\bigcap_{i=2}^{\\infty} A_i \\oplus \\bigcup_{i=2}^{\\infty} A_i = \\mathbb{Z}^+$, untuk $A_i = \\{0, i\\}$.',
          },
          {
            label: '(2)',
            body: 'Jika $A^c \\subseteq B^c$, maka $B \\subseteq A$.',
          },
          {
            label: '(3)',
            body: 'Jika $|\\mathcal{P}(B)| = n$, maka $|B| = n^2$.',
          },
          {
            label: '(4)',
            body: 'Untuk sembarang himpunan $A$ berlaku $A \\in \\mathcal{P}(A)$ dan $\\emptyset \\in \\mathcal{P}(A)$.',
          },
          {
            label: '(5)',
            body: 'Jika $A \\cap C = B \\cap C$, maka $A = B$.',
          },
          {
            label: '(6)',
            body: 'Jika $|\\mathcal{P}(B)| = 2$, maka $|\\mathcal{P}(A \\times B)| = |\\mathcal{P}(A)|$.',
          },
        ],
        solution:
          '**Jawaban: pernyataan (2), (4), dan (6) benar.**\n\n- **(1) Salah.**\n$$\\bigcap_{i=2}^{\\infty} A_i = \\{0, 2\\} \\cap \\{0, 3\\} \\cap \\{0, 4\\} \\cap \\cdots = \\{0\\}$$\n$$\\bigcup_{i=2}^{\\infty} A_i = \\{0, 2\\} \\cup \\{0, 3\\} \\cup \\{0, 4\\} \\cup \\cdots = \\{0, 2, 3, 4, \\ldots\\}$$\n$$\\{0\\} \\oplus \\{0, 2, 3, 4, \\ldots\\} = \\{2, 3, 4, \\ldots\\} \\neq \\mathbb{Z}^+$$\nHasilnya tidak memuat $1$, sehingga tidak sama dengan $\\mathbb{Z}^+$.\n\n- **(2) Benar.** Dari definisi subset:\n$$\\begin{aligned} A^c \\subseteq B^c &\\equiv \\forall x \\, (x \\in A^c \\to x \\in B^c) \\\\ &\\equiv \\forall x \\, (x \\notin B^c \\to x \\notin A^c) && \\text{(kontraposisi)} \\\\ &\\equiv \\forall x \\, (x \\in B \\to x \\in A) \\equiv B \\subseteq A \\end{aligned}$$\n\n- **(3) Salah.** $|\\mathcal{P}(B)| = 2^{|B|}$, sehingga jika $|\\mathcal{P}(B)| = n$ maka $|B| = \\log_2 n$, bukan $n^2$.\n\n- **(4) Benar.** $\\mathcal{P}(A)$ berisi semua subset dari $A$. Setiap himpunan adalah subset dirinya sendiri ($A \\subseteq A$) dan $\\emptyset$ adalah subset dari setiap himpunan. Jadi $A \\in \\mathcal{P}(A)$ dan $\\emptyset \\in \\mathcal{P}(A)$.\n\n- **(5) Salah.** Contoh penyangkal $A = \\{a, b\\}, B = \\{b, c\\}, C = \\{b, d\\}$: $A \\cap C = \\{b\\} = B \\cap C$, tetapi $A \\neq B$.\n\n- **(6) Benar.** $|\\mathcal{P}(B)| = 2 = 2^1 \\implies |B| = 1$. Maka $|A \\times B| = |A| \\cdot 1 = |A|$, sehingga $|\\mathcal{P}(A \\times B)| = 2^{|A \\times B|} = 2^{|A|} = |\\mathcal{P}(A)|$.',
      },
      {
        id: '21-22-q2',
        paperId: 'gasal-21-22',
        paperShortLabel: 'Gasal 2021/2022',
        number: 2,
        headerTitle: 'Soal 2',
        points: 0,
        subCpmks: ['sub-cpmk-9'],
        pdfPage: 4,
        prompt:
          'Tentukan kardinalitas masing-masing himpunan berikut (tuliskan hasil akhirnya saja).',
        subQuestions: [
          {
            label: '(1)',
            body: '$\\{\\{a, b\\}\\} \\cup \\{\\}$',
          },
          {
            label: '(2)',
            body: '$\\{a, c, \\{b\\}\\} - \\{\\{b\\}, a\\}$',
          },
          {
            label: '(3)',
            body: '$\\{\\{a\\}, \\{\\{a\\}, a\\}, \\{\\{a, \\{a\\}\\}\\}\\}$',
          },
          {
            label: '(4)',
            body: '$\\{\\{a, b\\}, \\{c\\}\\} \\times \\{b, \\{c, d\\}\\}$',
          },
          {
            label: '(5)',
            body: '$\\{\\emptyset, \\{\\emptyset\\}\\}$',
          },
        ],
        solution:
          '- **(1) Kardinalitas = $1$.** $\\{\\{a, b\\}\\} \\cup \\emptyset = \\{\\{a, b\\}\\}$, berisi satu elemen yaitu $\\{a, b\\}$.\n- **(2) Kardinalitas = $1$.** Buang $\\{b\\}$ dan $a$ dari $\\{a, c, \\{b\\}\\}$, tersisa $\\{c\\}$.\n- **(3) Kardinalitas = $3$.** Elemennya $\\{a\\}$, $\\{\\{a\\}, a\\}$, dan $\\{\\{a, \\{a\\}\\}\\}$, ketiganya berbeda.\n- **(4) Kardinalitas = $4$.** $|X \\times Y| = |X| \\cdot |Y| = 2 \\cdot 2 = 4$.\n- **(5) Kardinalitas = $2$.** Elemennya $\\emptyset$ dan $\\{\\emptyset\\}$, keduanya berbeda.\n\n*(Yang dihitung adalah elemen pada level terluar saja; himpunan di dalam himpunan dihitung sebagai satu elemen.)*',
      },
      {
        id: '21-22-q3',
        paperId: 'gasal-21-22',
        paperShortLabel: 'Gasal 2021/2022',
        number: 3,
        headerTitle: 'Soal 3',
        points: 0,
        subCpmks: ['sub-cpmk-11'],
        pdfPage: 6,
        prompt:
          'Diketahui $A$ adalah himpunan bilangan riil positif dan $B$ adalah himpunan bilangan riil negatif. Tentukan apakah himpunan berikut *countable* atau *uncountable*:',
        subQuestions: [
          {
            label: '(1)',
            body: '$A$',
          },
          {
            label: '(2)',
            body: '$B$',
          },
          {
            label: '(3)',
            body: '$A - B$',
          },
        ],
        solution:
          '**Jawaban: ketiganya *uncountable*.**\n\n- **(1)** $A = (0, \\infty)$ adalah interval bilangan riil, sehingga $A$ ***uncountable***.\n- **(2)** $B = (-\\infty, 0)$ juga merupakan interval bilangan riil, sehingga $B$ ***uncountable***.\n- **(3)** $A$ dan $B$ saling lepas (tidak ada bilangan yang sekaligus positif dan negatif), sehingga $A - B = A$. Jadi $A - B$ ***uncountable***.\n\n*(Setiap interval bilangan riil tidak kosong dan bukan satu titik bersifat uncountable karena berkorespondensi satu-satu dengan $(0, 1)$, yang telah terbukti uncountable dengan argumen diagonal Cantor.)*',
      },
      {
        id: '21-22-q4',
        paperId: 'gasal-21-22',
        paperShortLabel: 'Gasal 2021/2022',
        number: 4,
        headerTitle: 'Soal 4',
        points: 0,
        subCpmks: ['sub-cpmk-10'],
        pdfPage: 9,
        prompt:
          'Untuk setiap $f$ berikut, tentukan apakah $f$ merupakan fungsi atau bukan. Jika $f$ merupakan fungsi, tentukan sifat-sifatnya (injektif, surjektif, bijektif). Catatan: $\\mathbb{N} = \\{0, 1, 2, 3, \\ldots\\}$.',
        subQuestions: [
          {
            label: 'a.',
            body: '$f: \\mathbb{Z}^+ \\to \\mathbb{R}, \\quad f(x) = \\frac{x^2}{2}$',
            solution:
              '**Fungsi, injektif, tidak surjektif, tidak bijektif.**\n\n- **Injektif:** Ambil $a, b \\in \\mathbb{Z}^+$ dengan $f(a) = f(b)$:\n$$\\frac{a^2}{2} = \\frac{b^2}{2} \\implies a^2 = b^2 \\implies a = b$$\n(karena $a, b > 0$, kemungkinan $a = -b$ tidak mungkin). Terbukti $f$ injektif.\n- **Tidak surjektif:** Contoh penyangkal $y = 0 \\in \\mathbb{R}$: $\\frac{x^2}{2} = 0 \\implies x = 0 \\notin \\mathbb{Z}^+$. Karena tidak surjektif, $f$ tidak bijektif.',
          },
          {
            label: 'b.',
            body: '$f: \\mathbb{Z} \\to \\mathbb{Z}, \\quad f(x) = \\frac{1}{x - 3}$',
            solution:
              '**Bukan fungsi.**\nUntuk $x = 3 \\in \\mathbb{Z}$, $f(3) = \\frac{1}{0}$ tidak terdefinisi. Selain itu untuk $x = 5 \\in \\mathbb{Z}$, $f(5) = \\frac{1}{2} \\notin \\mathbb{Z}$. Ada elemen domain yang tidak memiliki peta di kodomain $\\mathbb{Z}$, sehingga $f$ bukan fungsi dari $\\mathbb{Z}$ ke $\\mathbb{Z}$.',
          },
          {
            label: 'c.',
            body: '$f: \\mathbb{R} \\to \\mathbb{R}, \\quad f(x) = x - 3$',
            solution:
              '**Fungsi, injektif, surjektif, bijektif.**\n\n- **Injektif:** Dengan $f(a) = f(b)$, diperoleh $a - 3 = b - 3 \\implies a = b$. Terbukti injektif.\n- **Surjektif:** Untuk setiap $y \\in \\mathbb{R}$, pilih $x = y + 3 \\in \\mathbb{R}$ sehingga $f(y + 3) = (y + 3) - 3 = y$. Terbukti surjektif.\nKarena injektif dan surjektif, $f$ bijektif.',
          },
        ],
      },
      {
        id: '21-22-q5',
        paperId: 'gasal-21-22',
        paperShortLabel: 'Gasal 2021/2022',
        number: 5,
        headerTitle: 'Soal 5',
        points: 0,
        subCpmks: ['sub-cpmk-10'],
        pdfPage: 10,
        prompt:
          'Diberikan tiga fungsi dari $\\mathbb{Z}$ ke $\\mathbb{Z}$:\n$$f(x) = 10 - x, \\qquad g(x) = 2x + 3, \\qquad h(x) = \\left\\lfloor \\frac{x - 1}{2} \\right\\rfloor$$',
        subQuestions: [
          {
            label: '(1)',
            body: 'Manakah yang merepresentasikan $(f \\circ g \\circ h)(x)$?',
            subItems: [
              { label: '(a)', body: '$23 - 2\\left\\lfloor \\frac{x-1}{2} \\right\\rfloor$' },
              { label: '(b)', body: '$2\\left\\lfloor \\frac{9-x}{2} \\right\\rfloor + 3$' },
              { label: '(c)', body: '$7 - 2\\left\\lfloor \\frac{x-1}{2} \\right\\rfloor$' },
            ],
            solution:
              '**Jawaban: (c).**\n$$\\begin{aligned} (f \\circ g \\circ h)(x) &= f\\left(g\\left(\\left\\lfloor \\frac{x-1}{2} \\right\\rfloor\\right)\\right) = f\\left(2\\left\\lfloor \\frac{x-1}{2} \\right\\rfloor + 3\\right) \\\\ &= 10 - \\left(2\\left\\lfloor \\frac{x-1}{2} \\right\\rfloor + 3\\right) = 7 - 2\\left\\lfloor \\frac{x-1}{2} \\right\\rfloor \\end{aligned}$$',
          },
          {
            label: '(2)',
            body: 'Apakah $f$ *invertible*?',
            subItems: [
              { label: '(a)', body: 'Tidak' },
              { label: '(b)', body: 'Ya, $f^{-1}(x) = 10 - x$' },
              { label: '(c)', body: 'Ya, $f^{-1}(x) = x - 10$' },
            ],
            solution:
              '**Jawaban: (b).**\nInjektif: $10 - a = 10 - b \\implies a = b$. Surjektif: $y = 10 - x \\implies x = 10 - y \\in \\mathbb{Z}$ untuk setiap $y \\in \\mathbb{Z}$. Maka $f$ bijektif dan *invertible* dengan $f^{-1}(x) = 10 - x$.',
          },
          {
            label: '(3)',
            body: 'Apakah $g$ *invertible*?',
            subItems: [
              { label: '(a)', body: 'Ya, $g^{-1}(x) = \\frac{x-3}{2}$' },
              { label: '(b)', body: 'Ya, $g^{-1}(x) = \\frac{x+3}{2}$' },
              { label: '(c)', body: 'Tidak' },
            ],
            solution:
              '**Jawaban: (c).**\nTidak surjektif, contoh penyangkal $y = 4 \\in \\mathbb{Z}$: $2x + 3 = 4 \\implies x = \\frac{1}{2} \\notin \\mathbb{Z}$. Output $g$ selalu ganjil, jadi $g$ tidak bijektif dan tidak *invertible*.',
          },
          {
            label: '(4)',
            body: 'Apakah $h$ *invertible*?',
            subItems: [
              { label: '(a)', body: 'Ya, $h^{-1}(x) = 2x + 1$' },
              { label: '(b)', body: 'Ya, $h^{-1}(x) = 2x - 1$' },
              { label: '(c)', body: 'Tidak' },
            ],
            solution:
              '**Jawaban: (c).**\nTidak injektif, contoh penyangkal $x_1 = 1$ dan $x_2 = 2$: $h(1) = \\left\\lfloor \\frac{0}{2} \\right\\rfloor = 0$ dan $h(2) = \\left\\lfloor \\frac{1}{2} \\right\\rfloor = 0$. Output sama tetapi $x_1 \\neq x_2$, sehingga $h$ tidak *invertible*.',
          },
          {
            label: '(5)',
            body: 'Apakah $f \\circ g \\circ h$ *invertible*?',
            subItems: [
              { label: '(a)', body: 'Ya, invers $8 - x$' },
              { label: '(b)', body: 'Ya, invers $12 - x$' },
              { label: '(c)', body: 'Tidak' },
            ],
            solution:
              '**Jawaban: (c).**\nTidak injektif, contoh penyangkal $x_1 = 1$ dan $x_2 = 2$: $(f \\circ g \\circ h)(1) = 7 - 2(0) = 7$ dan $(f \\circ g \\circ h)(2) = 7 - 2(0) = 7$. Jadi $f \\circ g \\circ h$ tidak *invertible*.',
          },
          {
            label: '(6)',
            body: 'Jika $S = \\{x \\in \\mathbb{N} \\mid x < 100\\}$ dengan $\\mathbb{N} = \\{0, 1, 2, \\ldots\\}$, maka $(f \\circ g \\circ h)(S)$ adalah',
            subItems: [
              { label: '(a)', body: '$\\{-41, -39, \\ldots, 55, 57\\}$' },
              { label: '(b)', body: '$\\{-91, -89, \\ldots, 7, 9\\}$' },
              { label: '(c)', body: '$\\{9, 10, \\ldots, 105, 107\\}$' },
            ],
            solution:
              '**Jawaban: (b).**\nDengan $S = \\{0, 1, 2, \\ldots, 99\\}$:\n- $(f \\circ g \\circ h)(0) = 7 - 2\\left\\lfloor -\\frac{1}{2} \\right\\rfloor = 7 - 2(-1) = 9$\n- $(f \\circ g \\circ h)(1) = (f \\circ g \\circ h)(2) = 7 - 2(0) = 7$\n- $(f \\circ g \\circ h)(3) = (f \\circ g \\circ h)(4) = 7 - 2(1) = 5$\n- $\\ldots$\n- $(f \\circ g \\circ h)(99) = 7 - 2(49) = -91$\n\nHasilnya semua bilangan ganjil dari $-91$ sampai $9$: $\\{-91, -89, \\ldots, 7, 9\\}$.',
          },
        ],
      },
      {
        id: '21-22-q6',
        paperId: 'gasal-21-22',
        paperShortLabel: 'Gasal 2021/2022',
        number: 6,
        headerTitle: 'Soal 6',
        points: 0,
        subCpmks: ['sub-cpmk-12'],
        pdfPage: 17,
        prompt:
          'Buktikan dengan induksi kuat: “Perangko senilai minimal 18 sen (18, 19, 20, dan seterusnya) dapat dibentuk menggunakan perangko senilai 6, 7, dan 8 sen saja.”',
        solution:
          'Misalkan $P(n): n = 6a + 7b + 8c$ untuk suatu bilangan bulat $a, b, c \\ge 0$, berlaku untuk $n \\ge 18$.\n\n**1. Langkah Basis ($n = 18$ sampai $23$):**\n*(Langkah induktif mundur 6 sen, sehingga dibutuhkan 6 basis berturut-turut.)*\n- $P(18): 18 = 6(3)$\n- $P(19): 19 = 6(2) + 7(1)$\n- $P(20): 20 = 6(1) + 7(2)$\n- $P(21): 21 = 7(3)$\n- $P(22): 22 = 7(2) + 8(1)$\n- $P(23): 23 = 7(1) + 8(2)$\nKeenam kasus basis terbukti benar.\n\n**2. Hipotesis Induksi Kuat:**\nAsumsikan $P(j)$ berlaku untuk semua bilangan bulat $j$ dengan $18 \\le j \\le k$ dan $k \\ge 23$, yaitu $j = 6a + 7b + 8c$ untuk suatu $a, b, c \\ge 0$.\n\n**3. Langkah Induksi ($n = k + 1$):**\nKarena $k \\ge 23$, maka $18 \\le k - 5 \\le k$, sehingga berdasarkan hipotesis induksi $P(k - 5)$:\n$$k + 1 = (k - 5) + 6 = (6a + 7b + 8c) + 6 = 6(a + 1) + 7b + 8c$$\nDengan $a\' = a + 1, b\' = b, c\' = c \\ge 0$, nilai $k + 1$ sen dapat dibentuk ($P(k+1)$ benar). Terbukti untuk setiap bilangan bulat $n \\ge 18$.',
      },
      {
        id: '21-22-q7',
        paperId: 'gasal-21-22',
        paperShortLabel: 'Gasal 2021/2022',
        number: 7,
        headerTitle: 'Soal 7',
        points: 0,
        subCpmks: ['sub-cpmk-12'],
        pdfPage: 13,
        prompt:
          'Buktikan dengan induksi matematika bahwa $3^{n-1} > (n + 1)^2$ untuk $n > 3$, dengan $n$ bilangan bulat.',
        solution:
          'Misalkan $P(n): 3^{n-1} > (n + 1)^2$ untuk setiap bilangan bulat $n \\ge 4$.\n\n**1. Langkah Basis ($n = 4$):**\n$$P(4): 3^{4-1} = 27 > 25 = (4 + 1)^2$$\n$P(4)$ terbukti benar.\n\n**2. Hipotesis Induksi:**\nAsumsikan $P(k)$ berlaku untuk suatu bilangan bulat $k \\ge 4$, yaitu:\n$$3^{k-1} > (k + 1)^2$$\n\n**3. Langkah Induksi ($n = k + 1$):**\nPerlu ditunjukkan $P(k+1): 3^k > (k + 2)^2$.\n$$\\begin{aligned} 3^k &= 3 \\cdot 3^{k-1} \\\\ &> 3(k + 1)^2 && \\text{(hipotesis induksi)} \\\\ &= 3k^2 + 6k + 3 \\\\ &= (k^2 + 4k + 4) + (2k^2 + 2k - 1) \\\\ &> k^2 + 4k + 4 && \\text{(karena } 2k^2 + 2k - 1 > 0 \\text{ untuk } k \\ge 4\\text{)} \\\\ &= (k + 2)^2 \\end{aligned}$$\nTerbukti $P(k) \\to P(k+1)$, sehingga $3^{n-1} > (n + 1)^2$ berlaku untuk setiap bilangan bulat $n > 3$.',
      },
      {
        id: '21-22-q8',
        paperId: 'gasal-21-22',
        paperShortLabel: 'Gasal 2021/2022',
        number: 8,
        headerTitle: 'Soal 8',
        points: 0,
        subCpmks: ['sub-cpmk-13'],
        pdfPage: 21,
        subQuestions: [
          {
            label: 'a.',
            body: 'Berapa banyak bilangan antara 400 sampai 1700 yang habis dibagi 18 atau 24?',
            solution:
              'Gunakan prinsip inklusi–eksklusi: $|A \\cup B| = |A| + |B| - |A \\cap B|$, dengan $A$ = kelipatan $18$, $B$ = kelipatan $24$, dan $A \\cap B$ = kelipatan $\\text{KPK}(18, 24) = 72$ pada rentang $400$–$1700$:\n\n- $|A|$ ($414, 432, \\ldots, 1692$): $\\frac{1692 - 414}{18} + 1 = 72$\n- $|B|$ ($408, 432, \\ldots, 1680$): $\\frac{1680 - 408}{24} + 1 = 54$\n- $|A \\cap B|$ ($432, 504, \\ldots, 1656$): $\\frac{1656 - 432}{72} + 1 = 18$\n\n$$|A \\cup B| = 72 + 54 - 18 = 108$$',
          },
          {
            label: 'b.',
            body: 'Berapa banyak bilangan antara 400 sampai 1700 yang habis dibagi 24 tetapi tidak habis dibagi 18?',
            solution:
              'Ambil kelipatan $24$, lalu buang yang juga kelipatan $18$ (kelipatan $72$):\n$$|B - A| = |B| - |A \\cap B| = 54 - 18 = 36$$',
          },
        ],
      },
      {
        id: '21-22-q9',
        paperId: 'gasal-21-22',
        paperShortLabel: 'Gasal 2021/2022',
        number: 9,
        headerTitle: 'Soal 9',
        points: 0,
        subCpmks: ['sub-cpmk-14'],
        pdfPage: 27,
        prompt:
          'Berapa banyak *string* panjang 8 yang dapat dibentuk dari huruf-huruf pada kata RIDDICULUS?',
        solution:
          'Kata **RIDDICULUS** memiliki 10 huruf: `I`, `D`, `U` masing-masing 2 kali, dan `R`, `C`, `L`, `S` masing-masing 1 kali (total 7 huruf berbeda). *String* panjang 8 dari 7 huruf berbeda pasti memuat huruf kembar (hanya `I`, `D`, `U` yang dapat kembar). Bagi menjadi tiga kasus saling lepas:\n\n- **Kasus 1: Tepat 1 huruf kembar.** Pilih 1 huruf kembar: $C(3, 1) = 3$. Sisa 6 posisi diisi 6 huruf berbeda lainnya: $C(6, 6) = 1$. Susun 8 huruf dengan 1 pasangan identik:\n$$C(3, 1) \\cdot C(6, 6) \\cdot \\frac{8!}{2!} = 3 \\cdot 1 \\cdot 20.160 = 60.480$$\n\n- **Kasus 2: Tepat 2 huruf kembar.** Pilih 2 huruf kembar: $C(3, 2) = 3$. Sisa 4 posisi dipilih dari 5 huruf berbeda lainnya: $C(5, 4) = 5$. Susun:\n$$C(3, 2) \\cdot C(5, 4) \\cdot \\frac{8!}{2!\\,2!} = 3 \\cdot 5 \\cdot 10.080 = 151.200$$\n\n- **Kasus 3: Tepat 3 huruf kembar.** `I`, `D`, `U` semuanya kembar (6 posisi). Sisa 2 posisi dipilih dari 4 huruf `R`, `C`, `L`, `S`: $C(4, 2) = 6$. Susun:\n$$C(3, 3) \\cdot C(4, 2) \\cdot \\frac{8!}{2!\\,2!\\,2!} = 1 \\cdot 6 \\cdot 5.040 = 30.240$$\n\n**Total *string* panjang 8:**\n$$60.480 + 151.200 + 30.240 = 241.920$$',
      },
    ],
  },
];

export const ALL_QUESTIONS = EXAM_PAPERS.flatMap((paper) => paper.questions);
