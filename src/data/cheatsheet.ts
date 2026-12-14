import type { CheatsheetChapter } from '../types/cheatsheet';

export const CHEATSHEET_CHAPTERS: CheatsheetChapter[] = [
  {
    id: 'sets',
    number: '01',
    title: 'Himpunan',
    englishTitle: 'Sets',
    tagline: 'Notasi, relasi, power set, operasi, 12 identitas, countability',
    items: [
      {
        id: 'sets-basics',
        title: 'Definisi, Cara Penulisan & Himpunan Bilangan',
        formulaPreview: '$\\mathbb{N}, \\mathbb{Z}, \\mathbb{Z}^+, \\mathbb{Q}, \\mathbb{R}, \\mathbb{C}$',
        summary:
          '**Himpunan** adalah kumpulan objek unik (urutan dan duplikasi tidak berpengaruh). Keanggotaan ditulis $x \\in A$ (anggota) atau $x \\notin A$ (bukan anggota).',
        table: {
          headers: ['Notasi', 'Nama', 'Anggota / Definisi'],
          rows: [
            ['$\\mathbb{N}$', 'Bilangan Natural', '$\\{0, 1, 2, 3, \\dots\\}$ *(di MD1 & Rosen, $0 \\in \\mathbb{N}$)*'],
            ['$\\mathbb{Z}$', 'Bilangan Bulat', '$\\{\\dots, -2, -1, 0, 1, 2, \\dots\\}$'],
            ['$\\mathbb{Z}^+$', 'Bulat Positif', '$\\{1, 2, 3, \\dots\\}$'],
            ['$\\mathbb{Q}$', 'Rasional', '$\\{p/q \\mid p, q \\in \\mathbb{Z},\\; q \\neq 0\\}$'],
            ['$\\mathbb{R}$', 'Riil', 'Seluruh bilangan pada garis bilangan (rasional & irasional)'],
            ['$\\mathbb{C}$', 'Kompleks', '$a + bi$ dengan $a, b \\in \\mathbb{R}$ dan $i = \\sqrt{-1}$'],
          ],
        },
        steps: [
          {
            id: 'sets-basics-writing',
            badge: 'Notasi',
            title: 'Metode Roster vs Set-Builder',
            preview: '$\\{a, e, i, o, u\\}$ vs $\\{x \\mid P(x)\\}$',
            body: '- **Roster (Daftar):** Tulis anggota satu per satu di dalam kurung kurawal, misal $V = \\{a, e, i, o, u\\}$ atau $O = \\{1, 3, 5, 7, \\dots\\}$.\n- **Set-Builder (Kriteria):** Tulis syarat keanggotaan $H = \\{x \\mid P(x)\\}$, misal $O = \\{x \\in \\mathbb{Z}^+ \\mid x \\text{ ganjil},\\; x < 10\\}$.',
          },
        ],
      },
      {
        id: 'sets-relations',
        title: 'Hubungan Antar Himpunan & Himpunan Kosong',
        formulaPreview: '$A = B,\\; A \\subseteq B,\\; A \\subset B,\\; \\emptyset$',
        summary:
          'Hubungan dasar antar himpunan menentukan kesamaan, ketercakupan, dan jebakan paling umum terkait himpunan kosong $\\emptyset$.',
        caution:
          '$\\emptyset \\subseteq A$ **selalu benar** untuk sembarang $A$, tetapi $\\emptyset \\in A$ **belum tentu benar** (hanya benar jika $\\emptyset$ tercantum eksplisit sebagai elemen $A$). Perhatikan pula $|\\emptyset| = 0$, sedangkan $|\\{\\emptyset\\}| = 1$.',
        steps: [
          {
            id: 'sets-rel-equal',
            badge: '01',
            title: 'Kesamaan Himpunan ($A = B$)',
            preview: '$A \\subseteq B \\land B \\subseteq A$',
            body: 'Dua himpunan sama jika dan hanya jika memiliki anggota persis sama (urutan & duplikasi diabaikan):\n$$A = B \\iff \\forall x\\,(x \\in A \\leftrightarrow x \\in B) \\iff (A \\subseteq B \\land B \\subseteq A)$$\nContoh: $\\{1, 3, 5\\} = \\{3, 5, 1\\} = \\{1, 1, 3, 5\\}$.',
          },
          {
            id: 'sets-rel-subset',
            badge: '02',
            title: 'Subset ($A \\subseteq B$) vs Proper Subset ($A \\subset B$)',
            preview: 'Boleh sama vs harus ada elemen sisa di $B$',
            body: '- **Subset ($A \\subseteq B$):** $\\forall x\\,(x \\in A \\to x \\in B)$. Selalu berlaku $A \\subseteq A$, $\\emptyset \\subseteq A$, dan transitivitas ($A \\subseteq B \\land B \\subseteq C \\implies A \\subseteq C$).\n- **Proper Subset ($A \\subset B$):** $A \\subseteq B \\land A \\neq B$, artinya ada minimal satu $x \\in B$ dengan $x \\notin A$.',
          },
        ],
      },
      {
        id: 'sets-cardinality',
        title: 'Kardinalitas & Power Set',
        formulaPreview: '$|S| = n \\implies |\\mathcal{P}(S)| = 2^n$',
        summary:
          '**Kardinalitas** $|S|$ menghitung jumlah elemen berbeda pada **level terluar** himpunan $S$. **Power Set** $\\mathcal{P}(S)$ (atau $\\wp(S)$) adalah himpunan dari semua subset $S$.',
        caution:
          'Untuk sembarang himpunan $A$, selalu berlaku $\\emptyset \\in \\mathcal{P}(A)$ dan $A \\in \\mathcal{P}(A)$. Himpunan di dalam himpunan dihitung sebagai **satu** elemen terluar.',
        steps: [
          {
            id: 'sets-card-example',
            badge: 'Contoh',
            title: 'Menghitung Power Set & Elemen Bersarang',
            preview: '$S = \\{a, b\\} \\implies |\\mathcal{P}(S)| = 4$',
            body: '- Jika $S = \\{a, b\\}$, maka $\\mathcal{P}(S) = \\{\\emptyset, \\{a\\}, \\{b\\}, \\{a, b\\}\\}$ sehingga $|\\mathcal{P}(S)| = 2^2 = 4$.\n- Hati-hati membedakan $\\in$ dan $\\subseteq$ pada $\\mathcal{P}(B)$: jika $B = \\{1, \\{\\emptyset\\}\\}$, maka $\\{\\{\\emptyset\\}\\} \\in \\mathcal{P}(B)$ benar, tetapi $\\{\\{\\emptyset\\}\\} \\subseteq \\mathcal{P}(B)$ salah karena $\\{\\emptyset\\} \\notin \\mathcal{P}(B)$.',
          },
        ],
      },
      {
        id: 'sets-cartesian',
        title: 'Ordered n-Tuple, Cartesian Product & Relasi',
        formulaPreview: '$|A \\times B| = |A| \\cdot |B|,\\quad R \\subseteq A \\times B$',
        summary:
          'Berbeda dengan himpunan biasa, pada **$n$-tuple** $(a_1, \\dots, a_n)$ urutan berpengaruh: $(1, 2) \\neq (2, 1)$. **Cartesian Product** $A \\times B$ berisi semua pasangan terurut $(a, b)$ dengan $a \\in A$ dan $b \\in B$.',
        steps: [
          {
            id: 'sets-cart-def',
            badge: 'Detail',
            title: 'Sifat Cartesian Product & Definisi Relasi',
            preview: '$A \\times B \\neq B \\times A$ secara umum',
            body: '- **Definisi:** $A \\times B = \\{(a, b) \\mid a \\in A \\land b \\in B\\}$.\n- **Urutan penting:** Umumnya $A \\times B \\neq B \\times A$ (kecuali $A = B$ atau salah satunya $\\emptyset$).\n- **Kardinalitas:** $|A \\times B| = |A| \\times |B|$, dan $|\\mathcal{P}(A \\times B)| = 2^{|A| \\cdot |B|}$.\n- **Relasi:** Setiap subset $R \\subseteq A \\times B$ adalah sebuah relasi dari $A$ ke $B$.',
          },
        ],
      },
      {
        id: 'sets-operations',
        title: 'Operasi Himpunan',
        formulaPreview: '$\\cup,\\; \\cap,\\; -,\\; A^c,\\; \\oplus,\\; \\bigcup,\\; \\bigcap$',
        summary:
          'Operasi dasar membentuk himpunan baru dari himpunan yang ada. Ingat: $\\cup$ setara logika **OR**, $\\cap$ setara **AND**, dan komplemen $A^c$ selalu bergantung pada semesta $U$.',
        table: {
          headers: ['Operasi', 'Notasi', 'Definisi Formal'],
          rows: [
            ['Union', '$A \\cup B$', '$\\{x \\mid x \\in A \\lor x \\in B\\}$'],
            ['Intersection', '$A \\cap B$', '$\\{x \\mid x \\in A \\land x \\in B\\}$'],
            ['Difference', '$A - B$', '$\\{x \\mid x \\in A \\land x \\notin B\\} = A \\cap B^c$ *(urutan penting)*'],
            ['Complement', '$A^c$ / $\\overline{A}$ / $A\'$', '$\\{x \\in U \\mid x \\notin A\\} = U - A$'],
            ['Symmetric Diff (XOR)', '$A \\oplus B$', '$(A - B) \\cup (B - A) = (A \\cup B) - (A \\cap B)$'],
            ['Disjoint', '$A \\cap B = \\emptyset$', 'Tidak memiliki elemen bersama'],
          ],
        },
        steps: [
          {
            id: 'sets-op-gen',
            badge: 'Generalisasi',
            title: 'Union & Intersection Tergeneralisasi',
            preview: '$\\bigcup_{i=1}^n A_i$ dan $\\bigcap_{i=1}^n A_i$',
            body: '- $\\displaystyle \\bigcup_{i=1}^{n} A_i = A_1 \\cup A_2 \\cup \\dots \\cup A_n$: elemen yang muncul di **minimal satu** $A_i$.\n- $\\displaystyle \\bigcap_{i=1}^{n} A_i = A_1 \\cap A_2 \\cap \\dots \\cap A_n$: elemen yang muncul di **semua** $A_i$.',
          },
        ],
      },
      {
        id: 'sets-identities',
        title: '12 Identitas Himpunan (Set Identities)',
        formulaPreview: '$A - B = A \\cap B\',\\; (A \\cup B)\' = A\' \\cap B\',\\dots$',
        summary:
          'Daftar hukum resmi yang disediakan pada lembar lampiran UAS untuk pembuktian aljabar himpunan. Notasi $A\'$ (atau $\\overline{A}$, $A^c$) menyatakan komplemen $A$ terhadap semesta $U$.',
        table: {
          headers: ['Nama Hukum', 'Bentuk Gabungan ($\\cup$) / Tunggal', 'Bentuk Irisan ($\\cap$)'],
          rows: [
            ['Commutative', '$A \\cup B = B \\cup A$', '$A \\cap B = B \\cap A$'],
            ['Associative', '$(A \\cup B) \\cup C = A \\cup (B \\cup C)$', '$(A \\cap B) \\cap C = A \\cap (B \\cap C)$'],
            ['Distributive', '$A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)$', '$A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)$'],
            ['De Morgan\'s', '$(A \\cup B)\' = A\' \\cap B\'$', '$(A \\cap B)\' = A\' \\cup B\'$'],
            ['Absorption', '$A \\cup (A \\cap B) = A$', '$A \\cap (A \\cup B) = A$'],
            ['Identity', '$A \\cup \\emptyset = A$', '$A \\cap U = A$'],
            ['Complement', '$A \\cup A\' = U$', '$A \\cap A\' = \\emptyset$'],
            ['Idempotent', '$A \\cup A = A$', '$A \\cap A = A$'],
            ['Universal Bound / Domination', '$A \\cup U = U$', '$A \\cap \\emptyset = \\emptyset$'],
            ['Double Complement', '$(A\')\' = A$', '—'],
            ['Complements of $U$ and $\\emptyset$', '$U\' = \\emptyset$', '$\\emptyset\' = U$'],
            ['Set Difference *(kunci bukti)*', '$A - B = A \\cap B\'$', '—'],
          ],
        },
        steps: [
          {
            id: 'sets-id-strategy',
            badge: 'Strategi',
            title: 'Langkah Standar Membuktikan Identitas di UAS',
            preview: 'Ubah semua tanda $-$ menjadi $\\cap B\'$ terlebih dahulu',
            body: '1. Ubah setiap operasi selisih $X - Y$ menggunakan **Set Difference Law** ($X \\cap Y\'$).\n2. Dorong komplemen ke dalam kurung dengan **De Morgan\'s Law**, lalu hilangkan komplemen ganda via **Double Complement Law**.\n3. Buka atau faktorkan ekspresi dengan **Distributive Law** hingga muncul pasangan $A \\cap A\' = \\emptyset$ atau $A \\cup A\' = U$.\n4. Sederhanakan dengan **Complement**, **Commutative**, dan **Identity Law**. Tuliskan nama hukum di **setiap** baris!',
          },
        ],
      },
      {
        id: 'sets-countability',
        title: 'Finite, Infinite & Countability',
        formulaPreview: '$\\text{Countable} \\iff \\text{finite atau bijeksi } \\mathbb{Z}^+ \\to A$',
        summary:
          'Himpunan disebut **countable** jika berhingga (*finite*) atau *countably infinite* (ada bijeksi dengan $\\mathbb{Z}^+$, kardinalitas $\\aleph_0$, misal $\\mathbb{Z}, \\mathbb{Q}$). Selain itu disebut **uncountable** (misal $\\mathbb{R}$ dan setiap interval riil tak-degenerat seperti $(0, \\infty)$).',
        steps: [
          {
            id: 'sets-count-proof',
            badge: '01',
            title: 'Cara Membuktikan Himpunan A Countably Infinite',
            preview: 'Definisikan $f: \\mathbb{Z}^+ \\to A$, buktikan injektif + surjektif',
            body: '1. Definisikan fungsi $f: \\mathbb{Z}^+ \\to A$ (atau gunakan fungsi yang diberikan soal).\n2. **Buktikan injektif:** asumsikan $f(n) = f(m)$, tunjukkan $n = m$.\n3. **Buktikan surjektif:** untuk sembarang $y \\in A$, temukan $n \\in \\mathbb{Z}^+$ sehingga $f(n) = y$.\n4. **Kesimpulan:** karena $f$ bijektif dari $\\mathbb{Z}^+$ ke $A$, maka $A$ *countably infinite* (sehingga *countable*).\n\n*Contoh:* $A = \\{1, 3, 5, \\dots\\}$ dengan $f(n) = 2n - 1$: $2n - 1 = 2m - 1 \\implies n = m$ (injektif), dan untuk tiap $y$ ganjil positif, $n = \\frac{y+1}{2} \\in \\mathbb{Z}^+$ (surjektif).',
          },
          {
            id: 'sets-count-theorems',
            badge: '02',
            title: 'Tiga Teorema Utama Countability',
            preview: 'Subset dari countable, superset dari uncountable, gabungan',
            body: '1. Jika $A \\subseteq B$ dan $B$ **countable**, maka $A$ **countable**.\n2. Jika $A \\subseteq B$ dan $A$ **uncountable**, maka $B$ **uncountable**.\n3. Jika $A$ dan $B$ **countable**, maka $A \\cup B$ **countable**.',
          },
        ],
      },
    ],
  },
  {
    id: 'sequences',
    number: '02',
    title: 'Barisan & Penjumlahan',
    englishTitle: 'Sequences & Summations',
    tagline: 'Aritmatika, geometri, relasi rekurensi, sigma, index shifting',
    items: [
      {
        id: 'seq-types',
        title: 'Barisan Aritmatika & Geometri',
        formulaPreview: '$a_n = a + nd \\quad | \\quad a_n = ar^n$',
        summary:
          '**Barisan** $\\{a_n\\}$ adalah fungsi dari subset bilangan bulat ($\\{0, 1, 2, \\dots\\}$ atau $\\mathbb{Z}^+$) ke himpunan $S$. Dua pola paling sering muncul adalah aritmatika (beda tetap $d$) dan geometri (rasio tetap $r$).',
        table: {
          headers: ['Jenis Barisan', 'Suku Awal', 'Suku ke-$n$ (mulai $n=0$)'],
          rows: [
            ['Aritmatika', '$a, \\; a+d, \\; a+2d, \\dots$', '$a_n = a + nd$'],
            ['Geometri', '$a, \\; ar, \\; ar^2, \\dots$', '$a_n = ar^n$'],
          ],
        },
      },
      {
        id: 'seq-recurrence',
        title: 'Relasi Rekurensi',
        formulaPreview: '$a_n = f(a_{n-1}, a_{n-2}, \\dots),\\; n \\ge n_0$',
        summary:
          'Persamaan yang menyatakan suku $a_n$ menggunakan satu atau lebih suku sebelumnya, dilengkapi **kondisi awal** (*initial conditions*) agar seluruh suku barisan terdefinisi secara unik.',
        steps: [
          {
            id: 'seq-rec-ex',
            badge: 'Contoh',
            title: 'Contoh Klasik & Evaluasi Suku Awal',
            preview: 'Fibonacci: $f_n = f_{n-1} + f_{n-2}$',
            body: '- **Fibonacci:** $f_n = f_{n-1} + f_{n-2}$ untuk $n \\ge 2$, dengan kondisi awal $f_0 = 0, f_1 = 1 \\implies 0, 1, 1, 2, 3, 5, 8, \\dots$\n- **Tips UAS:** Saat diminta menghitung $a_3, a_4, a_5$, cek indeks terkecil yang diperbolehkan rumus rekurensi ($n \\ge n_0$) dan substitusi berurutan satu per satu.',
          },
        ],
      },
      {
        id: 'seq-sigma-linearity',
        title: 'Notasi Sigma & Sifat Linearitas',
        formulaPreview: '$\\sum_{k=m}^{n} (c\\,a_k \\pm b_k) = c\\sum a_k \\pm \\sum b_k$',
        summary:
          'Notasi $\\sum_{i=m}^{n} a_i = a_m + a_{m+1} + \\dots + a_n$ menjumlahkan suku dari batas bawah $m$ hingga batas atas $n$ (total $n - m + 1$ suku).',
        caution:
          'Jebakan paling sering: konstanta di dalam sigma dijumlahkan sebanyak jumlah suku, bukan ditulis sekali saja! $\\sum_{k=1}^{n} c = n \\cdot c$, dan secara umum $\\sum_{k=m}^{n} c = (n - m + 1) \\cdot c$.',
        steps: [
          {
            id: 'seq-sigma-ex',
            badge: 'Contoh',
            title: 'Memecah Sigma Polinomial (Pola UAS)',
            preview: '$\\sum_{k=1}^{5}(3k^2 - 5k + 3) = 105$',
            body: '$$\\sum_{k=1}^{5} (3k^2 - 5k + 3) = 3\\sum_{k=1}^{5} k^2 - 5\\sum_{k=1}^{5} k + \\sum_{k=1}^{5} 3$$\nKonstanta $3$ dijumlahkan $5$ kali menjadi $5 \\cdot 3 = 15$, sehingga $3(55) - 5(15) + 15 = 105$.',
          },
        ],
      },
      {
        id: 'seq-shifting-double',
        title: 'Pergeseran Indeks & Sigma Ganda',
        formulaPreview: '$\\sum_{i=1}^{N} i^2 = \\sum_{j=0}^{N-1} (j+1)^2$',
        summary:
          'Indeks sigma dapat digeser tanpa mengubah hasil dengan substitusi variabel. Pada **double summation**, evaluasi selalu dari sigma **dalam** ke **luar**.',
        steps: [
          {
            id: 'seq-shift-how',
            badge: '01',
            title: 'Cara Kerja Index Shifting',
            preview: 'Batas turun 1 $\\implies$ variabel di dalam naik 1',
            body: '- **Turunkan batas** ($i = 1 \\to j = 0$): tetapkan $j = i - 1 \\iff i = j + 1$. Batas atas $N \\to N - 1$, ekspresi $i^2 \\to (j+1)^2$.\n- **Naikkan batas** ($i = 1 \\to k = 2$): tetapkan $k = i + 1 \\iff i = k - 1$. Batas atas $N \\to N + 1$, ekspresi $i^2 \\to (k-1)^2$.',
          },
          {
            id: 'seq-double-ex',
            badge: '02',
            title: 'Contoh Double Summation',
            preview: '$\\sum_{i=1}^{4}\\sum_{j=1}^{3} ij = 60$',
            body: 'Anggap variabel luar ($i$) sebagai konstanta saat mengerjakan sigma dalam ($j$):\n$$\\sum_{i=1}^{4} \\sum_{j=1}^{3} ij = \\sum_{i=1}^{4} (i \\cdot 1 + i \\cdot 2 + i \\cdot 3) = \\sum_{i=1}^{4} 6i = 6(1 + 2 + 3 + 4) = 60$$',
          },
        ],
      },
      {
        id: 'seq-formulae',
        title: 'Tabel Rumus Penjumlahan Penting',
        formulaPreview: '$\\sum k = \\frac{n(n+1)}{2},\\quad \\sum k^2 = \\frac{n(n+1)(2n+1)}{6}$',
        summary:
          'Bentuk tertutup (*closed form*) untuk deret paling sering dipakai di soal UAS Matematika Diskret 1.',
        table: {
          headers: ['Bentuk Penjumlahan', 'Bentuk Tertutup (Closed Form)'],
          rows: [
            ['$\\displaystyle \\sum_{k=0}^{n} ar^k \\quad (r \\neq 1)$', '$\\displaystyle \\frac{ar^{n+1} - a}{r - 1}$ *(jika $r = 1$: $a(n+1)$)*'],
            ['$\\displaystyle \\sum_{k=1}^{n} k$', '$\\displaystyle \\frac{n(n + 1)}{2}$'],
            ['$\\displaystyle \\sum_{k=1}^{n} k^2$', '$\\displaystyle \\frac{n(n + 1)(2n + 1)}{6}$'],
            ['$\\displaystyle \\sum_{k=1}^{n} k^3$', '$\\displaystyle \\frac{n^2(n + 1)^2}{4}$'],
            ['$\\displaystyle \\sum_{k=0}^{\\infty} x^k \\quad (|x| < 1)$', '$\\displaystyle \\frac{1}{1 - x}$'],
            ['$\\displaystyle \\sum_{k=1}^{\\infty} kx^{k-1} \\quad (|x| < 1)$', '$\\displaystyle \\frac{1}{(1 - x)^2}$'],
          ],
        },
      },
    ],
  },
  {
    id: 'functions',
    number: '03',
    title: 'Fungsi',
    englishTitle: 'Functions',
    tagline: 'Syarat fungsi, injektif–surjektif–bijektif, invers, komposisi, floor/ceiling',
    items: [
      {
        id: 'fn-definition',
        title: 'Definisi, Domain, Kodomain & Range',
        formulaPreview: '$f: A \\to B,\\quad \\text{Range}(f) \\subseteq B$',
        summary:
          'Fungsi $f: A \\to B$ memasangkan **setiap** elemen domain $A$ ke **tepat satu** elemen kodomain $B$. Jika $f(a) = b$, maka $b$ adalah *image* (peta) dari $a$, dan $a$ adalah *preimage* (prapeta) dari $b$.',
        steps: [
          {
            id: 'fn-not-function',
            badge: 'Cek',
            title: '3 Penyebab Suatu Aturan BUKAN Fungsi dari A ke B',
            preview: 'Tak terdefinisi, keluar kodomain, atau bercabang',
            body: '1. **Tidak terdefinisi** untuk suatu $a \\in A$ (contoh: $f(x) = \\frac{1}{x - 3}$ di $x = 3$).\n2. **Hasil keluar kodomain** ($f(a) \\notin B$, contoh: $f: \\mathbb{Z} \\to \\mathbb{Z},\\; f(5) = \\frac{1}{2} \\notin \\mathbb{Z}$).\n3. **Memetakan ke $> 1$ nilai** (satu input punya dua output berbeda).',
          },
          {
            id: 'fn-image-subset',
            badge: 'Notasi',
            title: 'Peta dari Subset $f(S)$',
            preview: '$f(S) = \\{f(s) \\mid s \\in S\\}$',
            body: 'Jika $S \\subseteq A$, maka himpunan peta dari $S$ adalah $f(S) = \\{f(s) \\mid s \\in S\\}$ (himpunan semua hasil evaluasi $f$ untuk setiap elemen di $S$, tanpa duplikasi).',
          },
        ],
      },
      {
        id: 'fn-properties',
        title: 'Injektif, Surjektif & Bijektif',
        formulaPreview: '$f(a)=f(b)\\implies a=b \\quad | \\quad \\text{Range} = \\text{Kodomain}$',
        summary:
          'Tiga kategori utama fungsi yang selalu diuji di UAS—baik pembuktian langsung maupun penyangkalan dengan *counterexample*.',
        steps: [
          {
            id: 'fn-prop-inj',
            badge: '01',
            title: 'Injektif (One-to-One / Satu-ke-Satu)',
            preview: '$f(a) = f(b) \\implies a = b$',
            body: '- **Definisi:** $\\forall a, b \\in A,\\; f(a) = f(b) \\implies a = b$ (kontraposisi: $a \\neq b \\implies f(a) \\neq f(b)$).\n- **Intuisi:** Setiap elemen di kodomain $B$ maksimal menerima **1** panah.\n- **Cara menyangkal:** Temukan dua elemen berbeda $x_1 \\neq x_2 \\in A$ dengan $f(x_1) = f(x_2)$.',
          },
          {
            id: 'fn-prop-surj',
            badge: '02',
            title: 'Surjektif (Onto / Pada)',
            preview: '$\\forall b \\in B,\\; \\exists a \\in A,\\; f(a) = b$',
            body: '- **Definisi:** Seluruh elemen kodomain terpetakan ($\\text{Range}(f) = B$).\n- **Intuisi:** Tidak ada elemen di $B$ yang kosong tanpa panah.\n- **Cara membuktikan:** Ambil sembarang $y \\in B$, pecahkan $y = f(x)$ untuk mendapat $x$, lalu **verifikasi $x \\in A$** dan $f(x) = y$.\n- **Cara menyangkal:** Temukan minimal satu $y \\in B$ yang tidak punya prapeta di domain $A$.',
          },
          {
            id: 'fn-prop-bij',
            badge: '03',
            title: 'Bijektif (Korespondensi Satu-Satu)',
            preview: 'Injektif DAN Surjektif',
            body: 'Fungsi $f$ bijektif jika dan hanya jika sekaligus **injektif** dan **surjektif**. Hanya fungsi bijektif yang memiliki fungsi invers (*invertible*) dan dapat dipakai membuktikan *countability*.',
          },
        ],
      },
      {
        id: 'fn-inverse',
        title: 'Fungsi Invers (Invertibility)',
        formulaPreview: '$f \\text{ invertible} \\iff f \\text{ bijektif}$',
        summary:
          'Jika $f: A \\to B$ bijektif, inversnya $f^{-1}: B \\to A$ memenuhi $f(a) = b \\iff f^{-1}(b) = a$.',
        caution:
          'Selalu periksa **domain dan kodomain**! Rumus linear seperti $2x + 11$ bisa injektif pada $\\mathbb{R}^+ \\to \\mathbb{R}^+$, tetapi **tidak surjektif** (misal $y = 1$ menghasilkan $x = -5 \\notin \\mathbb{R}^+$), sehingga **tidak invertible**!',
      },
      {
        id: 'fn-composition',
        title: 'Komposisi & Operasi Fungsi',
        formulaPreview: '$(f \\circ g)(a) = f(g(a)),\\quad g: A \\to B,\\; f: B \\to C$',
        summary:
          'Komposisi $f \\circ g: A \\to C$ selalu dikerjakan dari **kanan ke kiri**: jalankan $g$ dulu ($A \\to B$), lalu $f$ ($B \\to C$). Domain mengikuti fungsi paling kanan, kodomain mengikuti fungsi paling kiri.',
        steps: [
          {
            id: 'fn-comp-detail',
            badge: 'Detail',
            title: 'Syarat Terdefinisi & Operasi Aljabar Fungsi',
            preview: '$\\text{Range}(g) \\subseteq \\text{Domain}(f)$',
            body: '- Komposisi $f \\circ g$ terdefinisi jika $\\text{Range}(g) \\subseteq \\text{Domain}(f)$.\n- Untuk fungsi bernilai riil $f, g: A \\to \\mathbb{R}$: $(f + g)(x) = f(x) + g(x)$ dan $(f \\cdot g)(x) = f(x) \\cdot g(x)$.',
          },
        ],
      },
      {
        id: 'fn-floor-ceiling',
        title: 'Fungsi Floor & Ceiling',
        formulaPreview: '$\\lfloor x \\rfloor \\le x \\le \\lceil x \\rceil$',
        summary:
          '**Floor** $\\lfloor x \\rfloor$ membulatkan ke bawah (bilangan bulat terbesar $\\le x$). **Ceiling** $\\lceil x \\rceil$ membulatkan ke atas (bilangan bulat terkecil $\\ge x$).',
        caution:
          'Hati-hati pada **bilangan negatif**! Pada garis bilangan, ke bawah berarti lebih negatif: $\\lfloor -0{,}5 \\rfloor = -1$ (bukan $0$), dan $\\lceil -0{,}5 \\rceil = 0$ (bukan $-1$).',
      },
    ],
  },
  {
    id: 'induction',
    number: '04',
    title: 'Induksi Matematika',
    englishTitle: 'Mathematical Induction',
    tagline: 'Weak vs strong induction, template formal UAS, strategi & teori bilangan',
    items: [
      {
        id: 'ind-principle',
        title: 'Prinsip Weak vs Strong Induction',
        formulaPreview: '$P(k) \\to P(k+1) \\quad \\text{vs} \\quad [P(b) \\land \\dots \\land P(k)] \\to P(k+1)$',
        summary:
          'Induksi matematika membuktikan $P(n)$ benar untuk semua bilangan bulat $n \\ge b$ melalui dua tahap: **Basis Step** (kasus awal) dan **Inductive Step** (implikasi berantai).',
        table: {
          headers: ['Aspek', 'Weak Induction', 'Strong Induction'],
          rows: [
            ['Basis Step', 'Buktikan $P(b)$ (1 basis)', 'Buktikan $P(b), P(b+1), \\dots, P(b_{\\max})$'],
            ['Hipotesis Induksi', 'Asumsikan hanya $P(k)$ benar', 'Asumsikan semua $P(j)$ benar ($b \\le j \\le k$)'],
            ['Kapan Dipakai', 'Langkah $k+1$ cukup pakai $P(k)$', 'Langkah $k+1$ butuh $P(k-1), P(k-3)$, dll.'],
          ],
        },
      },
      {
        id: 'ind-weak-template',
        title: 'Template Formal Weak Induction (4 Langkah)',
        formulaPreview: '$\\text{Definisi } P(n) \\to \\text{Basis} \\to P(k) \\to P(k+1) \\to \\text{Kesimpulan}$',
        summary:
          'Format penulisan formal standar penilaian UAS MD1. Klik setiap langkah di bawah untuk melihat redaksi dan aturan persisnya.',
        steps: [
          {
            id: 'ind-w-1',
            badge: '01',
            title: 'Definisi P(n)',
            preview: 'Tuliskan pernyataan & domain $n$ secara eksplisit',
            body: 'Tulis: `P(n): [pernyataan yang dibuktikan], untuk setiap bilangan bulat n ≥ [basis].`\nPastikan domain ($n \\ge 0$, $n \\ge 1$, $n \\ge 3$, dst.) sesuai persis dengan soal.',
          },
          {
            id: 'ind-w-2',
            badge: '02',
            title: 'Basis Step',
            preview: 'Substitusi nilai basis $b$, verifikasi ruas kiri & kanan',
            body: '1. Tulis: *"Buktikan $P(b)$ benar."*\n2. Substitusi $n = b$ ke pernyataan $P(n)$ dan hitung hingga terbukti benar.\n3. Tutup dengan: *"$P(b)$ terbukti benar."*',
          },
          {
            id: 'ind-w-3',
            badge: '03',
            title: 'Inductive Step',
            preview: 'Asumsikan $P(k)$, buktikan $P(k+1)$ untuk $k \\ge b$',
            body: '1. Tulis: *"Perlu dibuktikan $P(k) \\to P(k+1)$ berlaku untuk bilangan bulat $k \\ge b$."*\n2. **Hipotesis induksi:** tulis eksplisit bentuk $P(k)$.\n3. **Target:** tulis eksplisit bentuk $P(k+1)$.\n4. **Pembuktian:** mulai dari satu ruas $P(k+1)$, munculkan bentuk $P(k)$, terapkan hipotesis induksi, dan turunkan hingga ruas satunya.\n5. Tutup dengan: *"Terbukti $P(k) \\to P(k+1)$."*',
          },
          {
            id: 'ind-w-4',
            badge: '04',
            title: 'Kesimpulan',
            preview: 'Tutup dengan pernyataan umum sesuai domain',
            body: 'Tulis: *"$P(n)$ terbukti. Untuk setiap bilangan bulat $n \\ge b$ berlaku [pernyataan awal]."*',
          },
        ],
      },
      {
        id: 'ind-weak-strategies',
        title: 'Strategi 3 Tipe Soal Weak Induction',
        formulaPreview: 'Deret · Ketaksamaan · Keterbagian',
        summary:
          'Trik manipulasi aljabar utama pada *Inductive Step* sesuai jenis pernyataan soal.',
        steps: [
          {
            id: 'ind-ws-sum',
            badge: 'Deret',
            title: 'Tipe Penjumlahan Deret / Kesamaan',
            preview: 'Pisahkan suku ke-$(k+1)$ dari sigma',
            body: 'Pecah $\\sum_{i=1}^{k+1} a_i = \\left(\\sum_{i=1}^{k} a_i\\right) + a_{k+1}$, ganti bagian sigma hingga $k$ menggunakan hipotesis induksi $P(k)$, lalu samakan penyebut dan faktorkan hingga cocok dengan ruas kanan $P(k+1)$.',
          },
          {
            id: 'ind-ws-ineq',
            badge: 'Ketaksamaan',
            title: 'Tipe Ketaksamaan ($\\le$, $\\ge$, $>$)',
            preview: 'Munculkan $P(k)$, lalu jembatani dengan syarat $k \\ge b$',
            body: 'Mulai dari satu ruas $P(k+1)$, uraikan agar dapat mensubstitusi hipotesis $P(k)$, lalu gunakan transitivitas ketaksamaan serta syarat domain $k \\ge b$. **Selalu tulis justifikasi singkat** untuk ketaksamaan jembatan yang dipakai (misal $k^2 + 3k - 6 > 0$ untuk $k \\ge 3$).',
          },
          {
            id: 'ind-ws-div',
            badge: 'Keterbagian',
            title: 'Tipe Keterbagian ($d \\mid f(n)$)',
            preview: 'Tulis $f(k) = d \\cdot m$, munculkan $f(k)$ di $f(k+1)$',
            body: 'Nyatakan "$a$ habis dibagi $d$" sebagai $a = d \\cdot m$ ($m \\in \\mathbb{Z}$). Pada $f(k+1)$, pisahkan pangkat (misal $5^{k+1} = 5 \\cdot 5^k$), paksa bentuk $f(k)$ muncul, substitusi $d \\cdot m$, lalu faktorkan $d$ keluar dari seluruh suku. *(Fakta berguna: $k(k+1)$ selalu genap.)*',
          },
        ],
      },
      {
        id: 'ind-strong-template',
        title: 'Template & Strategi Strong Induction',
        formulaPreview: 'Tentukan jumlah basis dari seberapa jauh langkah mundur',
        summary:
          'Kunci *strong induction*: tentukan berapa basis berturut-turut yang diperlukan agar indeks mundur pada *inductive step* dijamin masuk rentang hipotesis $b \\le j \\le k$.',
        steps: [
          {
            id: 'ind-s-template',
            badge: 'Format',
            title: '4 Bagian Penulisan Formal Strong Induction',
            preview: '$P(b) \\land \\dots \\land P(k) \\to P(k+1)$ untuk $k \\ge b_{\\max}$',
            body: '1. **Definisi $P(n)$:** tulis pernyataan & domain $n \\ge b$.\n2. **Basis Step:** buktikan seluruh basis berturut-turut $P(b), \\dots, P(b_{\\max})$.\n3. **Inductive Step:** asumsikan $P(j)$ benar untuk $b \\le j \\le k$ dengan $k \\ge b_{\\max}$, lalu buktikan $P(k+1)$ dan **pastikan indeks $j$ yang dipanggil memenuhi $b \\le j \\le k$**.\n4. **Kesimpulan:** nyatakan $P(n)$ berlaku untuk seluruh $n \\ge b$.',
          },
          {
            id: 'ind-s-linear',
            badge: 'Perangko',
            title: 'Tipe Kombinasi Linear ($ax + by$)',
            preview: 'Mundur $a$ langkah $\\implies$ butuh $a$ basis berturut-turut',
            body: 'Untuk membuktikan $n \\ge n_0$ dapat dibentuk dari $a$ dan $b$ ($a < b$):\n- Siapkan tepat **$a$ basis berturut-turut**: $n_0, n_0+1, \\dots, n_0 + a - 1$.\n- Pada langkah induksi ($k \\ge n_0 + a - 1$), tulis $k + 1 = (k + 1 - a) + a$. Karena $n_0 \\le k + 1 - a \\le k$, gunakan $P(k + 1 - a)$ lalu tambahkan $1$ buah nominal $a$.',
          },
          {
            id: 'ind-s-rec',
            badge: 'Rekurensi',
            title: 'Tipe Barisan Rekursif & Himpunan Rekursif',
            preview: 'Cek $n_0$ relasi rekurensi; himpunan $S = T$ butuh 2 arah',
            body: '- **Barisan rekursif:** pastikan $k$ cukup besar agar semua suku mundur ($a_{k-1}, a_{k-2}, a_{k-3}$) sudah terdefinisi dan memenuhi syarat rekurensi.\n- **Himpunan rekursif ($S = T$):** buktikan **dua arah** — $T \\subseteq S$ dengan induksi matematika biasa, dan $S \\subseteq T$ dengan induksi struktural (basis + langkah rekursif).',
          },
        ],
      },
      {
        id: 'ind-logic-tools',
        title: 'Konsep Pendukung: Kontradiksi, Keterbagian & Euclid',
        formulaPreview: '$\\neg(p \\to q) \\equiv p \\land \\neg q \\quad | \\quad p \\mid ab \\implies p \\mid a \\lor p \\mid b$',
        summary:
          'Tiga alat logika dan teori bilangan yang sering mendampingi pembuktian induksi.',
        steps: [
          {
            id: 'ind-tool-contra',
            badge: '01',
            title: 'Proof by Contradiction',
            preview: 'Asumsikan $p \\land \\neg q$, turunkan kontradiksi',
            body: 'Untuk membuktikan $p \\to q$, andaikan implikasi salah: $\\neg(p \\to q) \\equiv p \\land \\neg q$. Turunkan pernyataan yang mustahil (misal $\\neg p$ atau melanggar hipotesis induksi kuat $P(c)$ untuk $c \\le k$).',
          },
          {
            id: 'ind-tool-euclid',
            badge: '02',
            title: 'Keterbagian & Euclid\'s Lemma',
            preview: 'Jika $p$ prima dan $p \\mid m^2$, maka $p \\mid m$',
            body: '- **Keterbagian:** $b \\mid a \\iff \\exists c \\in \\mathbb{Z}$ sehingga $a = bc$ ($b \\neq 0$).\n- **Euclid\'s Lemma:** Jika $p$ **bilangan prima** dan $p \\mid ab$, maka $p \\mid a$ atau $p \\mid b$. Akibatnya, $p \\mid m^2 \\implies p \\mid m$.',
          },
        ],
      },
    ],
  },
  {
    id: 'combinatorics',
    number: '05',
    title: 'Kombinatorik',
    englishTitle: 'Counting',
    tagline: '4 aturan dasar, pigeonhole, permutasi/kombinasi, stars & bars, binomial',
    items: [
      {
        id: 'comb-4rules',
        title: 'Empat Aturan Dasar Berhitung',
        formulaPreview: '$+ \\;\\text{(saling lepas)}\\quad | \\quad - \\;\\text{(irisan)}\\quad | \\quad \\times \\;\\text{(bertahap)}\\quad | \\quad \\div \\;\\text{(identik)}$',
        summary:
          'Fondasi pemecahan hampir semua soal kombinatorik. Identifikasi kata kunci masalahnya sebelum memilih rumus.',
        table: {
          headers: ['Aturan', 'Rumus', 'Kapan Dipakai / Kata Kunci'],
          rows: [
            ['Penjumlahan (*Sum*)', '$n_1 + n_2 + \\dots + n_k$', 'Kasus **saling lepas** ("atau" tidak bisa bersamaan)'],
            ['Pengurangan (*Inklusi–Eksklusi*)', '$|A \\cup B| = |A| + |B| - |A \\cap B|$', 'Kasus **beririsan** ("atau" bisa bersamaan) / **komplemen**'],
            ['Perkalian (*Product*)', '$n_1 \\cdot n_2 \\cdots n_k$', 'Prosedur **bertahap** ("dan", "lalu")'],
            ['Pembagian (*Division*)', '$\\dfrac{n}{d}$', 'Menghilangkan *double counting* ("tak berlabel", "identik")'],
          ],
        },
        steps: [
          {
            id: 'comb-4rules-comp',
            badge: 'Tips',
            title: 'Trik Komplemen & Inklusi–Eksklusi',
            preview: 'Memenuhi = Total $-$ Melanggar',
            body: '- **Komplemen:** Bila syarat negasi ("tidak bersebelahan", "paling banyak $b$") sulit dihitung langsung, hitung $\\text{Total} - \\text{Melanggar}$.\n- **Inklusi–Eksklusi pada pola bersebelahan:** Hati-hati jika dua blok simetris (misal `JJJPP` dan `PPJJJ`) bisa muncul bersamaan dalam satu susunan (`PPJJJPP`)—irisannya wajib dikurangkan satu kali!',
          },
        ],
      },
      {
        id: 'comb-pigeonhole',
        title: 'Prinsip Sarang Merpati (Pigeonhole)',
        formulaPreview: '$\\left\\lceil \\frac{N}{K} \\right\\rceil \\ge m \\iff N_{\\min} = K(m - 1) + 1$',
        summary:
          'Jika $N$ objek (*pigeons*) dimasukkan ke dalam $K$ kelompok (*pigeonholes*), pasti ada minimal satu kelompok berisi setidaknya $\\left\\lceil \\frac{N}{K} \\right\\rceil$ objek.',
        steps: [
          {
            id: 'comb-php-nmin',
            badge: 'Rumus Cepat',
            title: 'Mencari Jumlah Minimum $N_{\\min}$ (Pola Langganan UAS)',
            preview: 'Skenario terburuk: tiap sangkar diisi $m - 1$, lalu $+1$',
            body: 'Agar dipastikan ada minimal 1 kelompok berisi setidaknya $m$ objek dari $K$ kelompok:\n$$\\left\\lceil \\frac{N}{K} \\right\\rceil \\ge m \\iff N_{\\min} = K(m - 1) + 1$$\n*Intuisi kasus terburuk:* isi semua $K$ kelompok masing-masing tepat $m - 1$ objek (total $K(m-1)$, belum ada yang mencapai $m$). Objek berikutnya ($+1$) **pasti** membuat satu kelompok mencapai $m$ objek.\n\n*Langkah wajib di UAS:* definisikan dengan jelas mana **Sangkar ($K$)** dan mana **Burung ($N$)**.',
          },
        ],
      },
      {
        id: 'comb-perm-comb',
        title: 'Matriks Pemilihan: Permutasi & Kombinasi',
        formulaPreview: '$P(n,r) \\quad | \\quad C(n,r) \\quad | \\quad n^r \\quad | \\quad C(n+r-1, r)$',
        summary:
          'Tentukan dua hal terlebih dahulu: **apakah urutan diperhatikan?** dan **apakah pengulangan diperbolehkan?**',
        table: {
          headers: ['Kondisi', 'Urutan Diperhatikan', 'Urutan Tidak Diperhatikan'],
          rows: [
            ['**Tanpa Perulangan**', '$P(n, r) = \\dfrac{n!}{(n - r)!}$', '$C(n, r) = \\dbinom{n}{r} = \\dfrac{n!}{r!(n - r)!}$'],
            ['**Dengan Perulangan**', '$n^r$', '*Stars & Bars*: $C(n + r - 1, r)$'],
            ['**Susun $n$ objek ada yg identik**', '$\\dfrac{n!}{n_1!\\,n_2!\\cdots n_k!}$', '—'],
          ],
        },
        steps: [
          {
            id: 'comb-pc-unlabeled',
            badge: 'Partisi',
            title: 'Membagi ke Kelompok Tak Berlabel',
            preview: 'Bagi dengan $k!$ untuk tiap ukuran kelompok yang sama',
            body: 'Membagi $n$ orang ke kelompok berlabel berukuran $n_1, n_2, \\dots, n_m$ ada $\\frac{n!}{n_1!\\,n_2!\\cdots n_m!}$ cara. Jika kelompok **tidak diberi label**, bagi lagi dengan faktorial banyaknya kelompok yang berukuran sama (misal 3 kelompok isi 12 dan 2 kelompok isi 7 $\\implies$ bagi lagi dengan $3! \\cdot 2!$).',
          },
        ],
      },
      {
        id: 'comb-stars-bars',
        title: 'Kombinasi dengan Perulangan (Stars and Bars)',
        formulaPreview: '$x_1 + \\dots + x_n = r \\implies C(n + r - 1,\\, r)$',
        summary:
          'Menghitung banyak cara memilih $r$ objek identik dari $n$ jenis berbeda (persediaan tak terbatas), ekuivalen dengan solusi bulat non-negatif $x_1 + x_2 + \\dots + x_n = r,\\; x_i \\ge 0$.',
        steps: [
          {
            id: 'comb-sb-intuition',
            badge: '01',
            title: 'Intuisi Stars & Bars',
            preview: '$r$ bintang ($\\star$) + $(n - 1)$ sekat ($\\mid$)',
            body: 'Membagi $r$ objek identik ke $n$ kotak sama dengan menyusun $r$ bintang dan $n - 1$ sekat dalam satu baris (total $n + r - 1$ posisi). Pilih posisi untuk $r$ bintang atau $n - 1$ sekat:\n$$C(n + r - 1, r) = C(n + r - 1, n - 1)$$',
          },
          {
            id: 'comb-sb-lower',
            badge: '02',
            title: 'Menangani Syarat Batas Bawah ($x_i \\ge a$)',
            preview: 'Alokasikan dulu $a$ objek $\\implies r_{\\text{sisa}} = r - a$',
            body: 'Ambil/berikan $a$ objek ke jenis $x_i$ sejak awal (substitusi $x_i\' = x_i - a \\ge 0$). Jenis $x_i$ tetap ikut dalam $n$ kotak (masih boleh ditambah), tetapi sisa objek bebas berkurang menjadi $r - a$.\n*Catatan:* Jika syaratnya **tepat** $a$ ($x_i = a$), keluarkan juga jenis $x_i$ dari kotak sehingga $n$ berkurang $1$!',
          },
          {
            id: 'comb-sb-upper',
            badge: '03',
            title: 'Menangani Syarat Batas Atas ($x_i \\le b$)',
            preview: 'Cara 1: Komplemen ($x_i \\ge b + 1$) · Cara 2: Per kasus',
            body: '- **Cara 1 (Komplemen + Inklusi–Eksklusi):** Hitung total tanpa batas atas, lalu kurangi kasus pelanggaran ($x_i \\ge b + 1$ yang dihitung seperti batas bawah). Jika ada beberapa variabel berbatas atas, cek apakah irisan pelanggaran dua variabel sekaligus mungkin terjadi!\n- **Cara 2 (Pemecahan Kasus):** Pisahkan $x_i = 0, 1, \\dots, b$. Pada tiap kasus, $x_i$ dikeluarkan (jumlah kotak menjadi $n - 1$) dan objek tersisa $r - x_i$, lalu jumlahkan.',
          },
        ],
      },
      {
        id: 'comb-binomial',
        title: 'Teorema Binomial & Koefisien Suku',
        formulaPreview: '$(ax + by)^n = \\sum_{j=0}^{n} \\binom{n}{j} a^{n-j} b^j x^{n-j} y^j$',
        summary:
          'Menentukan koefisien suku tertentu pada ekspansi binomial $(ax^p + by^q)^n$. Selalu pisahkan bagian **koefisien** $\\binom{n}{j} a^{n-j} b^j$ dari bagian **variabel** $(x^p)^{n-j}(y^q)^j$.',
        steps: [
          {
            id: 'comb-bin-steps',
            badge: '01',
            title: '3 Langkah Mencari Koefisien Suku di UAS',
            preview: 'Tulis suku ke-$j$ $\\to$ cocokkan pangkat $\\to$ substitusi $j$',
            body: '1. **Tulis suku umum ke-$j$:** $\\binom{n}{j} (ax^p)^{n-j}(by^q)^j = \\binom{n}{j} a^{n-j} b^j\\, x^{p(n-j)} y^{qj}$.\n2. **Cocokkan pangkat variabel** yang diminta soal untuk menemukan $j$ (verifikasi $0 \\le j \\le n$ bulat, dan cek pangkat variabel lainnya cocok).\n3. **Substitusi $j$** ke bagian koefisien saja (jangan ikutkan variabel $x, y$ jika soal hanya meminta koefisien).',
          },
          {
            id: 'comb-bin-traps',
            badge: '02',
            title: 'Tanda Negatif & Sifat Simetri',
            preview: 'Bawa tanda minus dalam $(-b)^j$; cek $j$ dan $n - j$',
            body: '- **Tanda negatif:** Pada $(ax - by)^n$, sertakan minus ke dalam pangkat: $(-b)^j$ (positif jika $j$ genap, negatif jika $j$ ganjil).\n- **Simetri:** $\\binom{n}{j} = \\binom{n}{n - j}$. Saat soal meminta *suku* berkoefisien tertentu pada ekspansi simetris seperti $(-x^2 - y)^{30} = (x^2 + y)^{30}$, **selalu periksa kedua indeks** $j$ dan $n - j$!',
          },
        ],
      },
    ],
  },
];
