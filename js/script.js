const questionsBank = [
  {
    id: 1,
    category: "Layout",
    difficulty: "Dasar",
    property: "display: flex;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengaktifkan tata letak Flexbox satu dimensi untuk mengatur alignment dan distribusi item.",
      "Mengubah bentuk kursor mouse menjadi ikon tangan telunjuk.",
      "Menambahkan efek bayangan di sekitar kotak elemen.",
      "Menghilangkan garis bawah pada tautan teks."
    ],
    correctAnswer: "Mengaktifkan tata letak Flexbox satu dimensi untuk mengatur alignment dan distribusi item.",
    explanation: "Flexbox memudahkan penyusunan elemen secara baris atau kolom dengan kontrol perataan yang fleksibel."
  },
  {
    id: 2,
    category: "Layout",
    difficulty: "Dasar",
    property: "display: grid;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengaktifkan tata letak Grid dua dimensi berbasis baris dan kolom.",
      "Membulatkan sudut-sudut luar elemen.",
      "Mengatur ketebalan huruf teks.",
      "Memutar elemen pada bidang 2D."
    ],
    correctAnswer: "Mengaktifkan tata letak Grid dua dimensi berbasis baris dan kolom.",
    explanation: "CSS Grid memungkinkan pengaturan baris dan kolom secara bersamaan untuk tata letak halaman atau kartu."
  },
  {
    id: 3,
    category: "Flexbox",
    difficulty: "Dasar",
    property: "flex-direction: column;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menyusun item flex secara vertikal dari atas ke bawah.",
      "Menengahkan item secara horizontal di dalam container.",
      "Membatasi lebar maksimum elemen agar tidak meluber.",
      "Mengatur tingkat transparansi seluruh elemen."
    ],
    correctAnswer: "Menyusun item flex secara vertikal dari atas ke bawah.",
    explanation: "Nilai column mengubah arah sumbu utama (main axis) Flexbox menjadi vertikal."
  },
  {
    id: 4,
    category: "Flexbox",
    difficulty: "Dasar",
    property: "flex-direction: row;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menyusun item flex secara horizontal dalam satu baris.",
      "Menambahkan jarak antarhuruf pada teks.",
      "Mengunci posisi elemen agar tetap menempel saat scroll.",
      "Memotong bagian gambar yang melampaui kotak."
    ],
    correctAnswer: "Menyusun item flex secara horizontal dalam satu baris.",
    explanation: "Nilai row adalah arah default Flexbox yang menyusun item dari kiri ke kanan (pada LTR)."
  },
  {
    id: 5,
    category: "Flexbox",
    difficulty: "Dasar",
    property: "justify-content: center;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Meratakan item sepanjang sumbu utama ke bagian tengah container.",
      "Mengubah huruf menjadi huruf kapital semua.",
      "Memberi ruang kosong di bagian dalam antara konten dan border.",
      "Menonaktifkan interaksi klik mouse pada elemen."
    ],
    correctAnswer: "Meratakan item sepanjang sumbu utama ke bagian tengah container.",
    explanation: "Pada flex-direction: row, justify-content: center akan menengahkan item secara horizontal."
  },
  {
    id: 6,
    category: "Flexbox",
    difficulty: "Dasar",
    property: "justify-content: space-between;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Membagi jarak kosong merata di antara item dengan item pertama menempel di awal dan terakhir di akhir.",
      "Mengatur tinggi baris teks agar mudah dibaca.",
      "Menggeser posisi visual elemen ke atas atau ke bawah.",
      "Membuat efek blur pada latar belakang di balik elemen."
    ],
    correctAnswer: "Membagi jarak kosong merata di antara item dengan item pertama menempel di awal dan terakhir di akhir.",
    explanation: "space-between sangat sering dipakai pada navbar untuk memisahkan logo di kiri dan menu di kanan."
  },
  {
    id: 7,
    category: "Flexbox",
    difficulty: "Dasar",
    property: "align-items: center;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Meratakan item sepanjang sumbu silang (cross axis) ke posisi tengah.",
      "Menentukan jenis huruf yang digunakan pada teks.",
      "Mengatur urutan tumpukan elemen yang tumpang tindih.",
      "Membuat perpindahan scroll halaman menjadi halus."
    ],
    correctAnswer: "Meratakan item sepanjang sumbu silang (cross axis) ke posisi tengah.",
    explanation: "Pada baris (row), align-items: center menengahkan item secara vertikal."
  },
  {
    id: 8,
    category: "Flexbox",
    difficulty: "Dasar",
    property: "flex-wrap: wrap;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengizinkan item flex turun ke baris baru jika ruang tidak mencukupi.",
      "Menghapus garis bawah pada link.",
      "Menetapkan tinggi minimum setinggi layar.",
      "Membulatkan sudut elemen menjadi lingkaran."
    ],
    correctAnswer: "Mengizinkan item flex turun ke baris baru jika ruang tidak mencukupi.",
    explanation: "Tanpa flex-wrap: wrap, item flex akan tetap dipaksa berada dalam satu baris."
  },
  {
    id: 9,
    category: "Flexbox",
    difficulty: "Menengah",
    property: "flex-grow: 1;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengizinkan item flex membesar untuk mengisi sisa ruang kosong yang tersedia di container.",
      "Menyembunyikan konten yang melampaui batas ukuran kotak.",
      "Mengatur warna latar belakang solid pada elemen.",
      "Menambahkan bayangan pada teks."
    ],
    correctAnswer: "Mengizinkan item flex membesar untuk mengisi sisa ruang kosong yang tersedia di container.",
    explanation: "flex-grow menentukan seberapa besar proporsi pertambahan ukuran item dibanding item lain."
  },
  {
    id: 10,
    category: "Flexbox",
    difficulty: "Menengah",
    property: "flex-shrink: 0;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mencegah item flex menyusut ketika ruang container menyempit.",
      "Mengatur jarak spasi antarhuruf.",
      "Memperbesar ukuran visual elemen saat hover.",
      "Menentukan posisi awal gambar latar."
    ],
    correctAnswer: "Mencegah item flex menyusut ketika ruang container menyempit.",
    explanation: "Nilai 0 pada flex-shrink membuat item mempertahankan ukurannya meskipun ruang terbatas."
  },
  {
    id: 11,
    category: "Flexbox",
    difficulty: "Menengah",
    property: "align-self: flex-end;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menimpa perataan align-items khusus untuk satu item flex tertentu ke bagian akhir sumbu silang.",
      "Mengatur lebar maksimum elemen agar responsif.",
      "Menambahkan gradasi warna pada latar belakang.",
      "Mencegah teks diblok oleh pengguna."
    ],
    correctAnswer: "Menimpa perataan align-items khusus untuk satu item flex tertentu ke bagian akhir sumbu silang.",
    explanation: "align-self bekerja pada level item individual, bukan container."
  },
  {
    id: 12,
    category: "Flexbox",
    difficulty: "Menengah",
    property: "order: -1;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengubah urutan tampil visual item flex atau grid tanpa mengubah struktur HTML aslinya.",
      "Mengatur transparansi elemen menjadi setengah.",
      "Menambahkan jarak di dalam border elemen.",
      "Mengubah bentuk kursor menjadi tanda panah."
    ],
    correctAnswer: "Mengubah urutan tampil visual item flex atau grid tanpa mengubah struktur HTML aslinya.",
    explanation: "Nilai order yang lebih kecil akan tampil lebih awal secara visual."
  },
  {
    id: 13,
    category: "Layout",
    difficulty: "Dasar",
    property: "gap: 16px;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Memberi jarak seragam antar baris dan kolom pada layout Flex atau Grid.",
      "Mengatur warna teks utama.",
      "Memutar elemen searah jarum jam.",
      "Mengunci elemen di pojok layar."
    ],
    correctAnswer: "Memberi jarak seragam antar baris dan kolom pada layout Flex atau Grid.",
    explanation: "gap menjadi shorthand untuk row-gap dan column-gap."
  },
  {
    id: 14,
    category: "Grid",
    difficulty: "Menengah",
    property: "grid-template-columns: repeat(3, 1fr);",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Membuat 3 kolom dengan lebar yang seimbang atau proporsional.",
      "Menyembunyikan scrollbar horizontal pada tabel.",
      "Memberi efek gradasi melingkar.",
      "Menebalkan huruf teks menjadi bold."
    ],
    correctAnswer: "Membuat 3 kolom dengan lebar yang seimbang atau proporsional.",
    explanation: "Satuan 1fr merepresentasikan satu bagian dari ruang kosong yang tersedia pada grid."
  },
  {
    id: 15,
    category: "Grid",
    difficulty: "Menengah",
    property: "grid-template-rows: auto 1fr;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mendefinisikan baris grid: baris pertama menyesuaikan konten (auto) dan baris kedua mengisi sisa tinggi (1fr).",
      "Mengatur jarak spasi antar kata dalam paragraf.",
      "Membulatkan sudut kotak menjadi oval.",
      "Menambahkan garis bawah pada teks."
    ],
    correctAnswer: "Mendefinisikan baris grid: baris pertama menyesuaikan konten (auto) dan baris kedua mengisi sisa tinggi (1fr).",
    explanation: "grid-template-rows mengatur jumlah dan ukuran baris pada CSS Grid."
  },
  {
    id: 16,
    category: "Grid",
    difficulty: "Lanjutan",
    property: "grid-column: span 2;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Membuat item grid membentang melewati 2 jalur kolom.",
      "Mengatur warna latar belakang menjadi transparan.",
      "Menggeser teks ke sisi kanan.",
      "Menambahkan animasi transisi halus."
    ],
    correctAnswer: "Membuat item grid membentang melewati 2 jalur kolom.",
    explanation: "Kata kunci span memungkinkan sebuah item menempati lebih dari satu kolom grid."
  },
  {
    id: 17,
    category: "Grid",
    difficulty: "Lanjutan",
    property: "grid-area: header;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menetapkan nama area grid pada item agar dapat dipetakan ke grid-template-areas.",
      "Mengatur ukuran huruf pada judul.",
      "Menghilangkan border luar elemen.",
      "Mengatur kecepatan scroll halaman."
    ],
    correctAnswer: "Menetapkan nama area grid pada item agar dapat dipetakan ke grid-template-areas.",
    explanation: "Dengan grid-area dan grid-template-areas, tata letak halaman dapat divisualisasikan seperti peta."
  },
  {
    id: 18,
    category: "Positioning",
    difficulty: "Dasar",
    property: "position: relative;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menempatkan elemen relatif terhadap posisi normalnya dan menjadi acuan position: absolute anak.",
      "Menghapus elemen dari tampilan halaman.",
      "Mengubah huruf menjadi huruf kecil semua.",
      "Menambahkan bayangan ke dalam teks."
    ],
    correctAnswer: "Menempatkan elemen relatif terhadap posisi normalnya dan menjadi acuan position: absolute anak.",
    explanation: "Elemen tetap menempati ruang aslinya di alur normal dokumen."
  },
  {
    id: 19,
    category: "Positioning",
    difficulty: "Menengah",
    property: "position: absolute;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Melepas elemen dari alur normal dan memposisikannya relatif terhadap ancestor ber-position.",
      "Menengahkan paragraf di tengah halaman.",
      "Mengatur ketebalan border elemen.",
      "Membuat gambar menyesuaikan kotak tanpa terpotong."
    ],
    correctAnswer: "Melepas elemen dari alur normal dan memposisikannya relatif terhadap ancestor ber-position.",
    explanation: "Ruang asli elemen yang ber-position: absolute tidak lagi dipesan di alur dokumen."
  },
  {
    id: 20,
    category: "Positioning",
    difficulty: "Dasar",
    property: "position: fixed;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengunci posisi elemen agar tetap menempel pada layar (viewport) saat halaman di-scroll.",
      "Mengatur jarak antarbaris teks.",
      "Memutar elemen secara horizontal.",
      "Menampilkan teks dengan huruf kapital awal."
    ],
    correctAnswer: "Mengunci posisi elemen agar tetap menempel pada layar (viewport) saat halaman di-scroll.",
    explanation: "Acuan posisinya adalah viewport browser, bukan elemen induk."
  },
  {
    id: 21,
    category: "Positioning",
    difficulty: "Menengah",
    property: "position: sticky;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menggabungkan perilaku relative dan menempel pada posisi tertentu saat batas scroll tercapai.",
      "Membulatkan sudut kotak sebesar 10px.",
      "Mengatur transparansi latar belakang saja.",
      "Menghapus spasi di awal teks."
    ],
    correctAnswer: "Menggabungkan perilaku relative dan menempel pada posisi tertentu saat batas scroll tercapai.",
    explanation: "Memerlukan nilai offset seperti top: 0 agar efek menempel aktif saat di-scroll."
  },
  {
    id: 22,
    category: "Positioning",
    difficulty: "Dasar",
    property: "z-index: 100;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengatur urutan tumpukan (stacking order) elemen yang saling tumpang tindih.",
      "Mengatur lebar kolom pada tabel.",
      "Mengubah ukuran font menjadi 100px.",
      "Membuat animasi berulang tanpa henti."
    ],
    correctAnswer: "Mengatur urutan tumpukan (stacking order) elemen yang saling tumpang tindih.",
    explanation: "Elemen dengan z-index lebih tinggi akan tampil di depan elemen dengan z-index lebih rendah."
  },
  {
    id: 23,
    category: "Box Model",
    difficulty: "Dasar",
    property: "box-sizing: border-box;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Memasukkan padding dan border ke dalam perhitungan width dan height elemen.",
      "Menambahkan garis tepi putus-putus pada elemen.",
      "Mengatur perataan teks ke kiri.",
      "Mengubah warna kursor saat diarahkan."
    ],
    correctAnswer: "Memasukkan padding dan border ke dalam perhitungan width dan height elemen.",
    explanation: "Dengan border-box, total lebar kotak tidak membengkak saat padding ditambahkan."
  },
  {
    id: 24,
    category: "Box Model",
    difficulty: "Dasar",
    property: "margin: 0 auto;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menengahkan elemen block secara horizontal di dalam parent yang memiliki lebar tetap.",
      "Menghapus seluruh ruang di dalam kotak.",
      "Menambahkan bayangan pada sudut elemen.",
      "Mengatur tinggi minimum elemen."
    ],
    correctAnswer: "Menengahkan elemen block secara horizontal di dalam parent yang memiliki lebar tetap.",
    explanation: "Margin kiri dan kanan bernilai auto membagi ruang sisa secara seimbang."
  },
  {
    id: 25,
    category: "Box Model",
    difficulty: "Dasar",
    property: "padding: 24px;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Memberi ruang kosong di bagian dalam elemen antara konten dan border.",
      "Memberi jarak di bagian luar antara elemen dan elemen lain.",
      "Mengatur ketebalan garis bawah teks.",
      "Membuat sudut elemen menjadi bulat."
    ],
    correctAnswer: "Memberi ruang kosong di bagian dalam elemen antara konten dan border.",
    explanation: "Padding berada di dalam elemen dan ikut terwarnai oleh background elemen."
  },
  {
    id: 26,
    category: "Box Model",
    difficulty: "Dasar",
    property: "margin-top: 16px;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Memberi jarak luar di bagian atas elemen.",
      "Mengatur warna teks di bagian atas.",
      "Menggeser gambar latar ke atas.",
      "Menebalkan huruf pada baris pertama."
    ],
    correctAnswer: "Memberi jarak luar di bagian atas elemen.",
    explanation: "margin-top mengatur ruang kosong di sisi atas kotak elemen."
  },
  {
    id: 27,
    category: "Box Model",
    difficulty: "Dasar",
    property: "border: 2px solid #111114;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengatur ketebalan, gaya garis, dan warna bingkai tepi elemen.",
      "Mengatur bayangan di belakang teks.",
      "Mengatur jarak antarhuruf.",
      "Membuat elemen tidak bisa diklik."
    ],
    correctAnswer: "Mengatur ketebalan, gaya garis, dan warna bingkai tepi elemen.",
    explanation: "Shorthand border menggabungkan border-width, border-style, dan border-color."
  },
  {
    id: 28,
    category: "Visual",
    difficulty: "Dasar",
    property: "border-radius: 16px;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Membulatkan sudut-sudut luar bingkai atau latar belakang elemen.",
      "Mengatur kemiringan huruf teks.",
      "Mengatur jumlah kolom pada grid.",
      "Menyembunyikan elemen saat layar kecil."
    ],
    correctAnswer: "Membulatkan sudut-sudut luar bingkai atau latar belakang elemen.",
    explanation: "Semakin besar nilai border-radius, semakin melengkung sudut elemen."
  },
  {
    id: 29,
    category: "Visual",
    difficulty: "Dasar",
    property: "box-shadow: 0 8px 20px rgba(0,0,0,0.2);",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menambahkan efek bayangan di sekitar kotak elemen.",
      "Mengatur warna latar belakang gradasi.",
      "Menentukan jenis font cadangan.",
      "Mengatur posisi scroll otomatis."
    ],
    correctAnswer: "Menambahkan efek bayangan di sekitar kotak elemen.",
    explanation: "box-shadow memberi kedalaman visual pada kartu, tombol, atau modal."
  },
  {
    id: 30,
    category: "Warna & Latar",
    difficulty: "Dasar",
    property: "background-color: #ff2e88;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengatur warna latar belakang solid pada elemen.",
      "Mengatur warna garis tepi teks.",
      "Mengatur ukuran spasi antarbaris.",
      "Mengubah orientasi layar perangkat."
    ],
    correctAnswer: "Mengatur warna latar belakang solid pada elemen.",
    explanation: "Menentukan warna solid yang mengisi area konten, padding, hingga bagian bawah border."
  },
  {
    id: 31,
    category: "Warna & Latar",
    difficulty: "Menengah",
    property: "background-image: linear-gradient(45deg, #ff2e88, #111114);",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Membuat gradasi warna linear sebagai latar belakang elemen.",
      "Menambahkan bayangan di dalam teks.",
      "Membatasi tinggi maksimal elemen.",
      "Menghapus efek hover pada tombol."
    ],
    correctAnswer: "Membuat gradasi warna linear sebagai latar belakang elemen.",
    explanation: "linear-gradient menghasilkan transisi warna mulus sepanjang garis lurus sesuai sudut atau arah."
  },
  {
    id: 32,
    category: "Warna & Latar",
    difficulty: "Dasar",
    property: "background-size: cover;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menskalakan gambar latar agar menutupi seluruh area elemen tanpa distorsi rasio.",
      "Mengulang gambar latar secara horizontal.",
      "Mengatur jarak antarparagraf.",
      "Menebalkan garis border."
    ],
    correctAnswer: "Menskalakan gambar latar agar menutupi seluruh area elemen tanpa distorsi rasio.",
    explanation: "Jika rasio gambar berbeda dengan kotak, sebagian sisi gambar bisa terpotong agar tidak gepeng."
  },
  {
    id: 33,
    category: "Warna & Latar",
    difficulty: "Dasar",
    property: "background-repeat: no-repeat;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mencegah gambar latar berulang seperti ubin di dalam elemen.",
      "Menghentikan animasi setelah satu putaran.",
      "Menghapus garis bawah pada link.",
      "Meratakan teks ke kanan."
    ],
    correctAnswer: "Mencegah gambar latar berulang seperti ubin di dalam elemen.",
    explanation: "Secara default, background-image akan diulang (repeat) secara horizontal dan vertikal."
  },
  {
    id: 34,
    category: "Warna & Latar",
    difficulty: "Dasar",
    property: "background-position: center;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menentukan posisi awal gambar latar di dalam elemen.",
      "Menengahkan blok elemen di layar.",
      "Mengatur ukuran huruf utama.",
      "Mengatur urutan z-index."
    ],
    correctAnswer: "Menentukan posisi awal gambar latar di dalam elemen.",
    explanation: "Nilai center menempatkan titik fokus gambar latar di tengah kotak."
  },
  {
    id: 35,
    category: "Tipografi",
    difficulty: "Dasar",
    property: "color: #ffffff;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengatur warna teks dan dekorasi teks bawaan pada elemen.",
      "Mengatur warna latar belakang halaman.",
      "Mengatur warna bayangan kotak.",
      "Mengatur warna scrollbar."
    ],
    correctAnswer: "Mengatur warna teks dan dekorasi teks bawaan pada elemen.",
    explanation: "Properti color mengatur warna foreground teks pada elemen yang dipilih."
  },
  {
    id: 36,
    category: "Tipografi",
    difficulty: "Dasar",
    property: "font-size: 1.25rem;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengatur ukuran huruf teks.",
      "Mengatur jarak antarhuruf.",
      "Mengatur lebar kotak elemen.",
      "Mengatur sudut membulat."
    ],
    correctAnswer: "Mengatur ukuran huruf teks.",
    explanation: "Satuan rem mengacu pada ukuran font elemen root (html)."
  },
  {
    id: 37,
    category: "Tipografi",
    difficulty: "Dasar",
    property: "font-weight: 700;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengatur ketebalan huruf teks.",
      "Mengatur kemiringan huruf teks.",
      "Mengatur spasi antarbaris.",
      "Mengatur transparansi teks."
    ],
    correctAnswer: "Mengatur ketebalan huruf teks.",
    explanation: "Nilai 700 umumnya merepresentasikan ketebalan tebal (bold)."
  },
  {
    id: 38,
    category: "Tipografi",
    difficulty: "Dasar",
    property: "font-style: italic;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menampilkan teks dengan gaya huruf miring (italic).",
      "Menampilkan teks dengan garis bawah.",
      "Mengubah huruf menjadi kapital.",
      "Menambahkan bayangan pada teks."
    ],
    correctAnswer: "Menampilkan teks dengan gaya huruf miring (italic).",
    explanation: "font-style mengontrol gaya miring seperti normal, italic, atau oblique."
  },
  {
    id: 39,
    category: "Tipografi",
    difficulty: "Dasar",
    property: "font-family: 'Poppins', sans-serif;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menentukan daftar prioritas jenis huruf untuk teks.",
      "Mengatur ukuran font dalam piksel.",
      "Mengatur warna latar belakang teks.",
      "Mengatur perataan paragraf."
    ],
    correctAnswer: "Menentukan daftar prioritas jenis huruf untuk teks.",
    explanation: "Browser akan memakai font cadangan jika font utama tidak tersedia di perangkat."
  },
  {
    id: 40,
    category: "Tipografi",
    difficulty: "Dasar",
    property: "line-height: 1.6;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengatur tinggi baris teks untuk mengontrol jarak vertikal antarbaris.",
      "Mengatur tinggi minimum kotak elemen.",
      "Mengatur jarak antarhuruf.",
      "Mengatur lebar garis border."
    ],
    correctAnswer: "Mengatur tinggi baris teks untuk mengontrol jarak vertikal antarbaris.",
    explanation: "line-height yang cukup meningkatkan keterbacaan paragraf."
  },
  {
    id: 41,
    category: "Tipografi",
    difficulty: "Dasar",
    property: "text-align: center;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengatur perataan horizontal teks di dalam elemen block.",
      "Menengahkan seluruh elemen secara vertikal.",
      "Menambahkan gradasi pada teks.",
      "Memotong teks yang panjang."
    ],
    correctAnswer: "Mengatur perataan horizontal teks di dalam elemen block.",
    explanation: "Nilai umum meliputi left, right, center, dan justify."
  },
  {
    id: 42,
    category: "Tipografi",
    difficulty: "Dasar",
    property: "text-decoration: none;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menghilangkan garis bawah, garis atas, atau coretan pada teks.",
      "Menghapus warna teks.",
      "Menghapus spasi antar kata.",
      "Menghapus efek hover."
    ],
    correctAnswer: "Menghilangkan garis bawah, garis atas, atau coretan pada teks.",
    explanation: "Sering dipakai pada elemen <a> untuk menghilangkan garis bawah bawaan."
  },
  {
    id: 43,
    category: "Tipografi",
    difficulty: "Dasar",
    property: "text-transform: uppercase;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengubah kapitalisasi tampilan huruf teks menjadi huruf kapital semua.",
      "Mengubah ukuran font menjadi sangat besar.",
      "Memindahkan teks ke bagian atas.",
      "Menebalkan bingkai teks."
    ],
    correctAnswer: "Mengubah kapitalisasi tampilan huruf teks menjadi huruf kapital semua.",
    explanation: "Hanya mengubah tampilan visual tanpa mengubah teks asli pada HTML."
  },
  {
    id: 44,
    category: "Tipografi",
    difficulty: "Menengah",
    property: "letter-spacing: 1.5px;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengatur jarak spasi antarhuruf dalam teks.",
      "Mengatur jarak antarbaris teks.",
      "Mengatur jarak antar elemen.",
      "Mengatur lebar kolom tabel."
    ],
    correctAnswer: "Mengatur jarak spasi antarhuruf dalam teks.",
    explanation: "Berguna untuk memberi kesan lega pada label, badge, atau judul."
  },
  {
    id: 45,
    category: "Tipografi",
    difficulty: "Menengah",
    property: "word-spacing: 4px;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengatur jarak spasi antarkata dalam teks.",
      "Mengatur jarak antarhuruf.",
      "Mengatur panjang kata maksimal.",
      "Mengatur perataan teks."
    ],
    correctAnswer: "Mengatur jarak spasi antarkata dalam teks.",
    explanation: "Menambah atau mengurangi jarak spasi di antara kata-kata."
  },
  {
    id: 46,
    category: "Tipografi",
    difficulty: "Menengah",
    property: "white-space: nowrap;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mencegah teks membungkus/turun ke baris baru secara otomatis.",
      "Menghapus semua spasi kosong pada teks.",
      "Membuat teks menjadi miring.",
      "Menambahkan titik-titik di akhir kalimat."
    ],
    correctAnswer: "Mencegah teks membungkus/turun ke baris baru secara otomatis.",
    explanation: "Teks akan tetap memanjang dalam satu baris kecuali dipaksa dengan <br>."
  },
  {
    id: 47,
    category: "Tipografi",
    difficulty: "Menengah",
    property: "text-overflow: ellipsis;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menampilkan tanda titik tiga (...) saat teks terpotong karena melampaui lebar kotak.",
      "Menambahkan garis bawah putus-putus pada teks.",
      "Mengatur bayangan di bawah teks.",
      "Meratakan teks ke kiri dan kanan."
    ],
    correctAnswer: "Menampilkan tanda titik tiga (...) saat teks terpotong karena melampaui lebar kotak.",
    explanation: "Biasanya digunakan bersama overflow: hidden dan white-space: nowrap."
  },
  {
    id: 48,
    category: "Overflow",
    difficulty: "Dasar",
    property: "overflow: hidden;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Memotong konten yang melampaui batas ukuran elemen dan menyembunyikan scrollbar.",
      "Menyembunyikan elemen secara total dari layout.",
      "Menambahkan batas garis ganda.",
      "Mengatur kecepatan transisi."
    ],
    correctAnswer: "Memotong konten yang melampaui batas ukuran elemen dan menyembunyikan scrollbar.",
    explanation: "Sering dipakai agar gambar di dalam kartu tidak keluar dari sudut border-radius."
  },
  {
    id: 49,
    category: "Overflow",
    difficulty: "Menengah",
    property: "overflow-x: auto;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menampilkan scrollbar horizontal hanya ketika konten melebihi lebar elemen.",
      "Menyembunyikan scroll vertikal sepenuhnya.",
      "Mengatur warna latar belakang sumbu X.",
      "Menggeser elemen ke kanan sebesar 100%."
    ],
    correctAnswer: "Menampilkan scrollbar horizontal hanya ketika konten melebihi lebar elemen.",
    explanation: "Sangat berguna agar tabel lebar dapat digeser ke samping di layar ponsel."
  },
  {
    id: 50,
    category: "Overflow",
    difficulty: "Menengah",
    property: "overflow-y: scroll;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengaktifkan kemampuan gulir vertikal pada kotak elemen.",
      "Mengatur tinggi elemen menjadi otomatis.",
      "Menambahkan sudut tumpul pada elemen.",
      "Mengatur posisi elemen menjadi fixed."
    ],
    correctAnswer: "Mengaktifkan kemampuan gulir vertikal pada kotak elemen.",
    explanation: "Memungkinkan konten vertikal yang melebihi tinggi elemen dapat di-scroll."
  },
  {
    id: 51,
    category: "Visual",
    difficulty: "Dasar",
    property: "opacity: 0.5;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengatur tingkat transparansi elemen beserta seluruh isinya.",
      "Mengatur tingkat kecerahan layar perangkat.",
      "Mengatur ketebalan border elemen.",
      "Mengatur ukuran font teks."
    ],
    correctAnswer: "Mengatur tingkat transparansi elemen beserta seluruh isinya.",
    explanation: "Nilai 0 berarti transparan penuh dan 1 berarti buram penuh (opaque)."
  },
  {
    id: 52,
    category: "Visual",
    difficulty: "Dasar",
    property: "visibility: hidden;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menyembunyikan elemen secara visual namun ruang tata letaknya tetap dipertahankan.",
      "Menghapus elemen dari tata letak sehingga ruangnya kosong.",
      "Memotong bagian luar elemen.",
      "Mengubah warna latar menjadi putih."
    ],
    correctAnswer: "Menyembunyikan elemen secara visual namun ruang tata letaknya tetap dipertahankan.",
    explanation: "Berbeda dengan display: none, visibility: hidden tetap menyisakan ruang di halaman."
  },
  {
    id: 53,
    category: "Visual",
    difficulty: "Lanjutan",
    property: "backdrop-filter: blur(8px);",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Memberikan efek blur pada area latar belakang yang berada di balik elemen transparan.",
      "Memberikan efek blur pada teks di dalam elemen.",
      "Menghapus efek bayangan pada kotak.",
      "Mengatur rasio lebar dan tinggi elemen."
    ],
    correctAnswer: "Memberikan efek blur pada area latar belakang yang berada di balik elemen transparan.",
    explanation: "Sering digunakan untuk menciptakan efek kaca buram (glassmorphism)."
  },
  {
    id: 54,
    category: "Visual",
    difficulty: "Lanjutan",
    property: "filter: grayscale(100%);",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengubah tampilan visual elemen menjadi hitam-putih (skala abu-abu).",
      "Mengubah latar belakang menjadi gradasi pink.",
      "Menambahkan garis tepi abu-abu.",
      "Mengatur transparansi menjadi 100%."
    ],
    correctAnswer: "Mengubah tampilan visual elemen menjadi hitam-putih (skala abu-abu).",
    explanation: "Properti filter menyediakan efek visual seperti blur, brightness, contrast, dan grayscale."
  },
  {
    id: 55,
    category: "Visual",
    difficulty: "Lanjutan",
    property: "clip-path: circle(50%);",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Memotong bagian elemen yang tampil sesuai bentuk geometris atau path tertentu.",
      "Menambahkan bingkai lingkaran di luar kotak.",
      "Mengatur posisi scroll ke tengah lingkaran.",
      "Menebalkan teks di dalam lingkaran."
    ],
    correctAnswer: "Memotong bagian elemen yang tampil sesuai bentuk geometris atau path tertentu.",
    explanation: "Bagian di luar area clip-path tidak akan ditampilkan."
  },
  {
    id: 56,
    category: "Interaksi",
    difficulty: "Dasar",
    property: "cursor: pointer;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengubah bentuk kursor menjadi ikon tangan telunjuk saat diarahkan ke elemen.",
      "Menampilkan pesan tooltip saat kursor diam.",
      "Mengunci kursor di tengah layar.",
      "Menghilangkan kursor saat mengetik."
    ],
    correctAnswer: "Mengubah bentuk kursor menjadi ikon tangan telunjuk saat diarahkan ke elemen.",
    explanation: "Memberi petunjuk visual kepada pengguna bahwa elemen dapat diklik."
  },
  {
    id: 57,
    category: "Interaksi",
    difficulty: "Dasar",
    property: "cursor: not-allowed;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menampilkan ikon larangan pada kursor untuk menandakan aksi tidak diizinkan.",
      "Menghapus elemen yang sedang diklik.",
      "Mengubah warna tombol menjadi merah.",
      "Menonaktifkan scroll halaman."
    ],
    correctAnswer: "Menampilkan ikon larangan pada kursor untuk menandakan aksi tidak diizinkan.",
    explanation: "Sering dipakai pada tombol yang sedang nonaktif (disabled)."
  },
  {
    id: 58,
    category: "Interaksi",
    difficulty: "Lanjutan",
    property: "pointer-events: none;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menonaktifkan interaksi klik atau hover mouse pada elemen.",
      "Menyembunyikan kursor mouse di atas elemen.",
      "Mencegah elemen menerima fokus keyboard.",
      "Menghentikan animasi CSS."
    ],
    correctAnswer: "Menonaktifkan interaksi klik atau hover mouse pada elemen.",
    explanation: "Event pointer tidak akan memicu aksi pada elemen tersebut dan dapat tembus ke elemen di bawahnya."
  },
  {
    id: 59,
    category: "Interaksi",
    difficulty: "Menengah",
    property: "user-select: none;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mencegah pengguna memilih atau memblok teks di dalam elemen.",
      "Mencegah pengguna mengklik tombol.",
      "Menghapus pilihan opsi pada form.",
      "Menyembunyikan teks dari pembaca layar."
    ],
    correctAnswer: "Mencegah pengguna memilih atau memblok teks di dalam elemen.",
    explanation: "Berguna pada tombol game atau label UI agar tidak mudah terblok tidak sengaja."
  },
  {
    id: 60,
    category: "Interaksi",
    difficulty: "Menengah",
    property: "outline: 2px solid #ff2e88;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menggambar garis luar di sekeliling elemen di luar border tanpa memengaruhi ukuran kotak.",
      "Mengatur bayangan di dalam kotak.",
      "Mengatur jarak spasi antarbaris.",
      "Membulatkan sudut elemen."
    ],
    correctAnswer: "Menggambar garis luar di sekeliling elemen di luar border tanpa memengaruhi ukuran kotak.",
    explanation: "Sering terlihat pada indikator fokus (:focus) untuk aksesibilitas keyboard."
  },
  {
    id: 61,
    category: "Animasi",
    difficulty: "Menengah",
    property: "transition: all 0.3s ease;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menganimasikan perubahan nilai properti CSS secara halus saat terjadi perubahan state.",
      "Membuat animasi berulang selamanya tanpa pemicu state.",
      "Mengatur kecepatan scroll halaman.",
      "Mengubah jenis huruf secara bertahap."
    ],
    correctAnswer: "Menganimasikan perubahan nilai properti CSS secara halus saat terjadi perubahan state.",
    explanation: "Memperhalus perubahan seperti warna, ukuran, atau posisi saat :hover atau :active."
  },
  {
    id: 62,
    category: "Animasi",
    difficulty: "Menengah",
    property: "transition-duration: 0.5s;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menentukan lama waktu berlangsungnya efek transisi CSS.",
      "Menentukan jeda sebelum transisi dimulai.",
      "Menentukan jumlah pengulangan animasi.",
      "Menentukan arah putaran elemen."
    ],
    correctAnswer: "Menentukan lama waktu berlangsungnya efek transisi CSS.",
    explanation: "0.5s berarti transisi berlangsung selama setengah detik."
  },
  {
    id: 63,
    category: "Animasi",
    difficulty: "Menengah",
    property: "transition-delay: 0.2s;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menentukan waktu tunggu sebelum transisi mulai dijalankan.",
      "Mempercepat durasi transisi menjadi 0.2 detik.",
      "Menghentikan transisi di tengah jalan.",
      "Mengulang transisi setiap 0.2 detik."
    ],
    correctAnswer: "Menentukan waktu tunggu sebelum transisi mulai dijalankan.",
    explanation: "Berguna untuk menciptakan efek beruntun (staggered) antar elemen."
  },
  {
    id: 64,
    category: "Animasi",
    difficulty: "Menengah",
    property: "@keyframes;",
    questionText: "Apa fungsi utama dari aturan CSS berikut?",
    options: [
      "Mendefinisikan tahapan perubahan gaya pada animasi CSS kustom.",
      "Menentukan batas ukuran layar untuk responsivitas.",
      "Mengimpor font dari server eksternal.",
      "Mengatur variabel warna global."
    ],
    correctAnswer: "Mendefinisikan tahapan perubahan gaya pada animasi CSS kustom.",
    explanation: "@keyframes digunakan bersama properti animation-* untuk menjalankan animasi."
  },
  {
    id: 65,
    category: "Animasi",
    difficulty: "Menengah",
    property: "animation-iteration-count: infinite;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menjadikan animasi CSS berulang terus-menerus tanpa batas.",
      "Menjalankan animasi secara perlahan.",
      "Membalik arah animasi pada setiap putaran.",
      "Menjeda animasi saat halaman dimuat."
    ],
    correctAnswer: "Menjadikan animasi CSS berulang terus-menerus tanpa batas.",
    explanation: "Nilai infinite membuat animasi berjalan berulang selama elemen tampil."
  },
  {
    id: 66,
    category: "Animasi",
    difficulty: "Lanjutan",
    property: "animation-direction: alternate;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Membalik arah animasi maju dan mundur secara bergantian di setiap siklus.",
      "Menghapus arah animasi.",
      "Mempercepat animasi dua kali lipat.",
      "Mengubah animasi menjadi transisi."
    ],
    correctAnswer: "Membalik arah animasi maju dan mundur secara bergantian di setiap siklus.",
    explanation: "Pada siklus ganjil berjalan normal, lalu pada siklus genap berjalan terbalik."
  },
  {
    id: 67,
    category: "Transform",
    difficulty: "Menengah",
    property: "transform: scale(1.1);",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Memperbesar ukuran visual elemen menjadi 110% tanpa memengaruhi tata letak elemen lain.",
      "Menggeser elemen ke kanan sejauh 110 piksel.",
      "Memutar elemen sebesar 110 derajat.",
      "Memiringkan elemen secara horizontal."
    ],
    correctAnswer: "Memperbesar ukuran visual elemen menjadi 110% tanpa memengaruhi tata letak elemen lain.",
    explanation: "transform bekerja pada lapisan visual dan umumnya tidak memicu reflow tata letak."
  },
  {
    id: 68,
    category: "Transform",
    difficulty: "Menengah",
    property: "transform: translateY(-6px);",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menggeser posisi visual elemen ke atas sejauh 6 piksel.",
      "Menggeser posisi visual elemen ke kanan sejauh 6 piksel.",
      "Memutar elemen sejauh 6 derajat.",
      "Menambah tinggi elemen sebesar 6 piksel."
    ],
    correctAnswer: "Menggeser posisi visual elemen ke atas sejauh 6 piksel.",
    explanation: "Pada sumbu Y, nilai negatif mengarah ke atas dan nilai positif mengarah ke bawah."
  },
  {
    id: 69,
    category: "Transform",
    difficulty: "Menengah",
    property: "transform: translateX(20px);",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menggeser posisi visual elemen ke kanan sejauh 20 piksel.",
      "Menggeser posisi visual elemen ke bawah sejauh 20 piksel.",
      "Memperkecil elemen menjadi 20%.",
      "Menambah padding kiri sebesar 20 piksel."
    ],
    correctAnswer: "Menggeser posisi visual elemen ke kanan sejauh 20 piksel.",
    explanation: "Pada sumbu X, nilai positif menggeser ke kanan dan nilai negatif ke kiri."
  },
  {
    id: 70,
    category: "Transform",
    difficulty: "Menengah",
    property: "transform: rotate(45deg);",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Memutar elemen pada bidang 2D sebesar 45 derajat searah jarum jam.",
      "Menggeser elemen ke sudut kanan atas.",
      "Mengubah ukuran font menjadi 45px.",
      "Membuat sudut elemen melengkung 45px."
    ],
    correctAnswer: "Memutar elemen pada bidang 2D sebesar 45 derajat searah jarum jam.",
    explanation: "Sudut positif pada rotate() memutar searah jarum jam."
  },
  {
    id: 71,
    category: "Transform",
    difficulty: "Lanjutan",
    property: "transform: skewX(10deg);",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Memiringkan elemen secara horizontal (sepanjang sumbu X) sebesar 10 derajat.",
      "Memutar elemen di sekitar sumbu X.",
      "Menggeser elemen ke sumbu X.",
      "Menambah lebar elemen sebesar 10%."
    ],
    correctAnswer: "Memiringkan elemen secara horizontal (sepanjang sumbu X) sebesar 10 derajat.",
    explanation: "skewX mengubah sudut kemiringan elemen sepanjang sumbu horizontal."
  },
  {
    id: 72,
    category: "Transform",
    difficulty: "Lanjutan",
    property: "transform-origin: top left;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menentukan titik pusat acuan untuk transformasi seperti rotate atau scale.",
      "Menentukan posisi awal scroll halaman.",
      "Mengatur asal mula gradasi warna.",
      "Mengatur titik awal border."
    ],
    correctAnswer: "Menentukan titik pusat acuan untuk transformasi seperti rotate atau scale.",
    explanation: "Secara default, transform-origin berada di tengah elemen (center center)."
  },
  {
    id: 73,
    category: "Responsif",
    difficulty: "Menengah",
    property: "@media (max-width: 768px) {};",
    questionText: "Apa fungsi utama dari aturan CSS berikut?",
    options: [
      "Menerapkan gaya CSS khusus ketika lebar layar/viewport maksimal 768 piksel.",
      "Membatasi ukuran gambar agar tidak lebih dari 768 piksel.",
      "Mengatur kecepatan animasi pada layar 768Hz.",
      "Menyembunyikan semua teks pada layar besar."
    ],
    correctAnswer: "Menerapkan gaya CSS khusus ketika lebar layar/viewport maksimal 768 piksel.",
    explanation: "Media query sangat penting untuk menyesuaikan tata letak di tablet dan HP."
  },
  {
    id: 74,
    category: "Responsif",
    difficulty: "Menengah",
    property: "@media (min-width: 1024px) {};",
    questionText: "Apa fungsi utama dari aturan CSS berikut?",
    options: [
      "Menerapkan gaya CSS khusus ketika lebar layar minimal 1024 piksel.",
      "Menetapkan lebar minimum elemen sebesar 1024 piksel.",
      "Menampilkan peringatan ukuran layar di atas 1024px.",
      "Mengatur resolusi font menjadi 1024dpi."
    ],
    correctAnswer: "Menerapkan gaya CSS khusus ketika lebar layar minimal 1024 piksel.",
    explanation: "Umum dipakai pada pendekatan mobile-first untuk menyesuaikan tampilan di layar desktop."
  },
  {
    id: 75,
    category: "Responsif",
    difficulty: "Dasar",
    property: "max-width: 100%;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Membatasi lebar maksimum elemen agar tidak melampaui 100% lebar container induknya.",
      "Memaksa lebar elemen selalu tepat 100% layar.",
      "Menghapus margin di sisi kanan dan kiri.",
      "Mengatur tinggi elemen menjadi 100%."
    ],
    correctAnswer: "Membatasi lebar maksimum elemen agar tidak melampaui 100% lebar container induknya.",
    explanation: "Sangat umum pada gambar (img) agar tidak meluber keluar kotak di layar kecil."
  },
  {
    id: 76,
    category: "Unit & Ukuran",
    difficulty: "Dasar",
    property: "min-width: 240px;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menetapkan batas lebar minimum elemen agar tidak menyusut lebih kecil dari 240 piksel.",
      "Membatasi lebar elemen agar tidak lebih dari 240 piksel.",
      "Mengatur jarak minimal antar elemen.",
      "Mengatur ukuran huruf terkecil."
    ],
    correctAnswer: "Menetapkan batas lebar minimum elemen agar tidak menyusut lebih kecil dari 240 piksel.",
    explanation: "Membantu menjaga tombol atau kartu tetap nyaman dibaca dan ditekan."
  },
  {
    id: 77,
    category: "Unit & Ukuran",
    difficulty: "Menengah",
    property: "min-height: 100vh;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menetapkan tinggi minimum elemen minimal setinggi 100% tinggi viewport layar.",
      "Menetapkan lebar elemen setinggi layar.",
      "Mengatur tinggi huruf agar terlihat penuh.",
      "Mengunci tinggi elemen agar tidak bisa bertambah."
    ],
    correctAnswer: "Menetapkan tinggi minimum elemen minimal setinggi 100% tinggi viewport layar.",
    explanation: "100vh setara dengan 100% tinggi area pandang browser."
  },
  {
    id: 78,
    category: "Unit & Ukuran",
    difficulty: "Menengah",
    property: "width: clamp(280px, 50%, 600px);",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengatur lebar fleksibel 50% yang dibatasi agar tidak kurang dari 280px dan tidak lebih dari 600px.",
      "Mengacak lebar elemen antara 280px sampai 600px.",
      "Menghapus batas lebar pada layar HP.",
      "Mengatur tiga kolom sekaligus."
    ],
    correctAnswer: "Mengatur lebar fleksibel 50% yang dibatasi agar tidak kurang dari 280px dan tidak lebih dari 600px.",
    explanation: "clamp(min, preferred, max) sangat praktis untuk ukuran responsif yang terkendali."
  },
  {
    id: 79,
    category: "Layout",
    difficulty: "Menengah",
    property: "aspect-ratio: 16 / 9;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menjaga rasio perbandingan lebar dan tinggi elemen secara otomatis (16 banding 9).",
      "Mengatur resolusi video menjadi 169p.",
      "Membagi layar menjadi 16 kolom.",
      "Mengatur sudut kemiringan elemen."
    ],
    correctAnswer: "Menjaga rasio perbandingan lebar dan tinggi elemen secara otomatis (16 banding 9).",
    explanation: "Membantu menjaga proporsi kotak thumbnail atau video saat lebar berubah."
  },
  {
    id: 80,
    category: "Media",
    difficulty: "Menengah",
    property: "object-fit: cover;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengatur gambar atau video agar memenuhi kotaknya sambil mempertahankan rasio aspek.",
      "Menambahkan bingkai warna di sekitar foto.",
      "Membuat gambar menjadi transparan.",
      "Mengatur posisi teks di atas gambar."
    ],
    correctAnswer: "Mengatur gambar atau video agar memenuhi kotaknya sambil mempertahankan rasio aspek.",
    explanation: "Mencegah foto wajah atau produk terlihat gepeng/tertarik saat dipaksa masuk ke kotak."
  },
  {
    id: 81,
    category: "Media",
    difficulty: "Menengah",
    property: "object-fit: contain;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menampilkan seluruh gambar atau video di dalam kotak tanpa terpotong dengan menjaga rasio aspek.",
      "Memotong bagian tengah gambar agar pas.",
      "Mengulang gambar hingga memenuhi kotak.",
      "Mengubah gambar menjadi hitam putih."
    ],
    correctAnswer: "Menampilkan seluruh gambar atau video di dalam kotak tanpa terpotong dengan menjaga rasio aspek.",
    explanation: "Seluruh isi media akan terlihat, terkadang menyisakan ruang kosong di sisi tertentu."
  },
  {
    id: 82,
    category: "Media",
    difficulty: "Dasar",
    property: "object-position: top;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menentukan titik perataan/fokus posisi konten media (seperti img atau video) di dalam kotaknya.",
      "Memindahkan elemen gambar ke bagian paling atas halaman.",
      "Mengatur posisi caption gambar.",
      "Mengatur urutan tampil gambar."
    ],
    correctAnswer: "Menentukan titik perataan/fokus posisi konten media (seperti img atau video) di dalam kotaknya.",
    explanation: "object-position: top membantu menjaga bagian atas foto (seperti kepala/wajah) tetap terlihat."
  },
  {
    id: 83,
    category: "Scroll",
    difficulty: "Dasar",
    property: "scroll-behavior: smooth;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Membuat perpindahan guliran halaman berjalan mulus saat melompat ke anchor atau scroll.",
      "Menghilangkan scrollbar pada halaman.",
      "Mengunci posisi scroll agar tidak bisa digeser.",
      "Mempercepat loading gambar saat di-scroll."
    ],
    correctAnswer: "Membuat perpindahan guliran halaman berjalan mulus saat melompat ke anchor atau scroll.",
    explanation: "Sering diterapkan pada html agar navigasi ke bagian id tertentu terasa halus."
  },
  {
    id: 84,
    category: "Scroll",
    difficulty: "Lanjutan",
    property: "scroll-margin-top: 80px;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Memberi jarak penyangga atas saat elemen menjadi tujuan scroll agar tidak tertutup navbar tetap.",
      "Memberi margin atas permanen sebesar 80px.",
      "Membatasi tinggi area scroll sebesar 80px.",
      "Menambahkan bayangan di atas area scroll."
    ],
    correctAnswer: "Memberi jarak penyangga atas saat elemen menjadi tujuan scroll agar tidak tertutup navbar tetap.",
    explanation: "Sangat berguna ketika halaman memiliki header/navbar fixed di bagian atas."
  },
  {
    id: 85,
    category: "Variabel CSS",
    difficulty: "Menengah",
    property: "--warna-utama: #ff2e88;",
    questionText: "Apa fungsi utama dari deklarasi CSS berikut?",
    options: [
      "Mendefinisikan custom property (variabel CSS) agar nilai dapat digunakan ulang.",
      "Menetapkan komentar berwarna pink.",
      "Membuat kelas selektor baru.",
      "Mengatur animasi warna otomatis."
    ],
    correctAnswer: "Mendefinisikan custom property (variabel CSS) agar nilai dapat digunakan ulang.",
    explanation: "Diawali dengan dua tanda hubung (--) dan dipanggil menggunakan fungsi var(--warna-utama)."
  },
  {
    id: 86,
    category: "Variabel CSS",
    difficulty: "Menengah",
    property: "color: var(--warna-utama, #111114);",
    questionText: "Apa fungsi utama dari ekspresi CSS berikut?",
    options: [
      "Mengambil nilai variabel --warna-utama, dengan #111114 sebagai nilai cadangan jika belum terdefinisi.",
      "Membandingkan dua warna dan memilih yang lebih gelap.",
      "Menggabungkan dua warna menjadi gradasi.",
      "Menghapus variabel --warna-utama."
    ],
    correctAnswer: "Mengambil nilai variabel --warna-utama, dengan #111114 sebagai nilai cadangan jika belum terdefinisi.",
    explanation: "Parameter kedua pada fungsi var() berfungsi sebagai fallback value."
  },
  {
    id: 87,
    category: "Tabel",
    difficulty: "Menengah",
    property: "border-collapse: collapse;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menyatukan garis batas sel-sel tabel yang berdekatan menjadi satu garis tunggal yang rapi.",
      "Menyembunyikan seluruh tabel.",
      "Membuat tabel otomatis melebar 100%.",
      "Mengubah tabel menjadi layout grid."
    ],
    correctAnswer: "Menyatukan garis batas sel-sel tabel yang berdekatan menjadi satu garis tunggal yang rapi.",
    explanation: "Tanpa border-collapse: collapse, sel tabel akan memiliki garis ganda yang terpisah."
  },
  {
    id: 88,
    category: "List",
    difficulty: "Dasar",
    property: "list-style: none;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menghilangkan bullet point atau penomoran bawaan pada daftar (<ul> atau <ol>).",
      "Menghapus semua item di dalam daftar.",
      "Mengubah daftar menjadi paragraf biasa.",
      "Menambahkan garis pemisah antar item daftar."
    ],
    correctAnswer: "Menghilangkan bullet point atau penomoran bawaan pada daftar (<ul> atau <ol>).",
    explanation: "Sering digunakan saat menyusun menu navigasi menggunakan elemen <ul> dan <li>."
  },
  {
    id: 89,
    category: "Box Model",
    difficulty: "Menengah",
    property: "padding-inline: 20px;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Memberi padding pada sumbu inline (kiri dan kanan pada teks horizontal) secara bersamaan.",
      "Memberi padding pada sumbu atas dan bawah.",
      "Menjadikan elemen bersifat inline.",
      "Mengatur jarak antar baris kode."
    ],
    correctAnswer: "Memberi padding pada sumbu inline (kiri dan kanan pada teks horizontal) secara bersamaan.",
    explanation: "Logical property seperti padding-inline menyesuaikan arah tulisan (LTR/RTL)."
  },
  {
    id: 90,
    category: "Box Model",
    difficulty: "Menengah",
    property: "margin-block: 16px;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Memberi margin pada sumbu block (atas dan bawah pada teks horizontal) secara bersamaan.",
      "Mengubah elemen menjadi display: block.",
      "Memberi margin pada sisi kiri dan kanan.",
      "Menghapus margin pada semua sisi."
    ],
    correctAnswer: "Memberi margin pada sumbu block (atas dan bawah pada teks horizontal) secara bersamaan.",
    explanation: "margin-block mengatur margin pada arah tegak lurus terhadap aliran inline teks."
  },
  {
    id: 91,
    category: "Warna & Latar",
    difficulty: "Lanjutan",
    property: "accent-color: #ff2e88;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Memberi warna aksen khusus pada kontrol form bawaan browser seperti checkbox, radio, dan range.",
      "Mengatur warna utama seluruh halaman.",
      "Mengatur warna teks pada heading.",
      "Mengatur warna garis border tabel."
    ],
    correctAnswer: "Memberi warna aksen khusus pada kontrol form bawaan browser seperti checkbox, radio, dan range.",
    explanation: "Memudahkan penyesuaian warna input centang atau slider tanpa menulis ulang seluruh gaya form."
  },
  {
    id: 92,
    category: "Tipografi",
    difficulty: "Lanjutan",
    property: "caret-color: #ff2e88;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengatur warna kursor ketik (caret) yang berkedip di dalam input atau textarea.",
      "Mengatur warna panah dropdown.",
      "Mengatur warna ikon kursor mouse.",
      "Mengatur warna teks placeholder."
    ],
    correctAnswer: "Mengatur warna kursor ketik (caret) yang berkedip di dalam input atau textarea.",
    explanation: "Menyesuaikan garis berkedip saat pengguna mengetik pada kolom input."
  },
  {
    id: 93,
    category: "Layout",
    difficulty: "Dasar",
    property: "display: inline-block;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menampilkan elemen sejajar dalam satu baris seperti inline namun tetap dapat diatur width dan height-nya.",
      "Menyembunyikan elemen dari layar.",
      "Membuat elemen selalu memenuhi satu baris penuh sendiri.",
      "Mengaktifkan tata letak kolom grid."
    ],
    correctAnswer: "Menampilkan elemen sejajar dalam satu baris seperti inline namun tetap dapat diatur width dan height-nya.",
    explanation: "Elemen inline murni tidak menghormati width/height vertikal, sedangkan inline-block menerimanya."
  },
  {
    id: 94,
    category: "Layout",
    difficulty: "Dasar",
    property: "display: none;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Menghilangkan elemen dari tampilan dan tata letak seolah tidak dirender di halaman.",
      "Membuat elemen menjadi sangat transparan namun tetap memakan tempat.",
      "Memperkecil ukuran elemen menjadi 0 piksel.",
      "Mengunci posisi elemen di pojok kiri atas."
    ],
    correctAnswer: "Menghilangkan elemen dari tampilan dan tata letak seolah tidak dirender di halaman.",
    explanation: "Ruang yang ditempati elemen dengan display: none akan kosong/diambil elemen lain."
  },
  {
    id: 95,
    category: "Visual",
    difficulty: "Menengah",
    property: "border-style: dashed;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengatur gaya bingkai elemen menjadi garis putus-putus pendek (dashed).",
      "Mengatur bingkai menjadi garis ganda.",
      "Mengatur bingkai menjadi titik-titik bulat.",
      "Menghapus bingkai elemen."
    ],
    correctAnswer: "Mengatur gaya bingkai elemen menjadi garis putus-putus pendek (dashed).",
    explanation: "border-style menentukan pola garis bingkai seperti solid, dashed, dotted, atau double."
  },
  {
    id: 96,
    category: "Visual",
    difficulty: "Menengah",
    property: "border-style: dotted;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengatur gaya bingkai elemen menjadi deretan titik-titik.",
      "Mengatur bingkai menjadi garis lurus tebal.",
      "Mengatur sudut bingkai menjadi lancip.",
      "Menambahkan bayangan pada bingkai."
    ],
    correctAnswer: "Mengatur gaya bingkai elemen menjadi deretan titik-titik.",
    explanation: "dotted menampilkan garis tepi berupa titik-titik."
  },
  {
    id: 97,
    category: "Warna & Latar",
    difficulty: "Menengah",
    property: "background-image: radial-gradient(circle, #ff2e88, #111114);",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Membuat gradasi warna menyebar secara radial/melingkar dari titik pusat.",
      "Membuat gradasi warna secara diagonal lurus.",
      "Memotong latar belakang menjadi lingkaran.",
      "Mengatur ukuran latar belakang menjadi lingkaran."
    ],
    correctAnswer: "Membuat gradasi warna menyebar secara radial/melingkar dari titik pusat.",
    explanation: "radial-gradient memancarkan warna dari pusat ke arah luar."
  },
  {
    id: 98,
    category: "Animasi",
    difficulty: "Menengah",
    property: "animation-timing-function: ease-in-out;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mengatur kurva kecepatan animasi agar mulai lambat, melaju di tengah, dan melambat di akhir.",
      "Mengatur durasi animasi menjadi 1 detik.",
      "Mengulang animasi sebanyak dua kali.",
      "Menentukan nama @keyframes yang dipakai."
    ],
    correctAnswer: "Mengatur kurva kecepatan animasi agar mulai lambat, melaju di tengah, dan melambat di akhir.",
    explanation: "ease-in-out membuat pergerakan terasa lebih natural daripada kecepatan konstan (linear)."
  },
  {
    id: 99,
    category: "Animasi",
    difficulty: "Lanjutan",
    property: "animation-fill-mode: forwards;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Mempertahankan gaya pada frame terakhir animasi setelah animasi selesai dijalankan.",
      "Memutar animasi ke arah depan saja.",
      "Mempercepat animasi ke depan.",
      "Mengulang animasi dari awal setiap detik."
    ],
    correctAnswer: "Mempertahankan gaya pada frame terakhir animasi setelah animasi selesai dijalankan.",
    explanation: "Tanpa forwards, elemen akan kembali ke gaya awalnya setelah animasi berakhir."
  },
  {
    id: 100,
    category: "Layout",
    difficulty: "Menengah",
    property: "place-items: center;",
    questionText: "Apa fungsi utama dari properti CSS berikut?",
    options: [
      "Shorthand pada Grid/Flex untuk menengahkan item secara vertikal dan horizontal sekaligus.",
      "Menyusun item ke pojok kiri atas layar.",
      "Mengatur jumlah baris dan kolom secara otomatis.",
      "Menghapus jarak antar item pada grid."
    ],
    correctAnswer: "Shorthand pada Grid/Flex untuk menengahkan item secara vertikal dan horizontal sekaligus.",
    explanation: "place-items merupakan gabungan dari align-items dan justify-items."
  }
];

// State Permainan
let questions = [];
let currentIndex = 0;
let score = 0;
let streak = 0;
let correctCount = 0;
let answered = false;

// Referensi DOM
const screens = {
  home: document.getElementById("home-screen"),
  instruction: document.getElementById("instruction-screen"),
  game: document.getElementById("game-screen"),
  result: document.getElementById("result-screen")
};

const hud = document.getElementById("hud");
const questionCounter = document.getElementById("question-counter");
const scoreValue = document.getElementById("score-value");
const streakValue = document.getElementById("streak-value");
const progressBar = document.getElementById("progress-bar");
const categoryTag = document.getElementById("category-tag");
const difficultyTag = document.getElementById("difficulty-tag");
const promptLabel = document.querySelector(".prompt-label");
const propertyDisplay = document.getElementById("property-display");
const optionsContainer = document.getElementById("options-container");
const feedbackBox = document.getElementById("feedback-box");
const feedbackStatus = document.getElementById("feedback-status");
const feedbackPoints = document.getElementById("feedback-points");
const feedbackExplanation = document.getElementById("feedback-explanation");
const btnNext = document.getElementById("btn-next");

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQuestions() {
  return shuffleArray(questionsBank).map((q) => ({
    ...q,
    options: shuffleArray(q.options)
  }));
}

function showScreen(name) {
  Object.values(screens).forEach((el) => el.classList.remove("active"));
  screens[name].classList.add("active");
  hud.hidden = name !== "game";
}

function startGame() {
  questions = buildQuestions();
  currentIndex = 0;
  score = 0;
  streak = 0;
  correctCount = 0;
  updateHud();
  showScreen("game");
  renderQuestion();
}

function updateHud() {
  questionCounter.textContent = `${Math.min(currentIndex + 1, questions.length)} / ${questions.length}`;
  scoreValue.textContent = `${score}`;
  streakValue.textContent = `${streak}🔥`;
}

function renderQuestion() {
  answered = false;
  feedbackBox.hidden = true;

  const q = questions[currentIndex];
  updateHud();

  const progressPercent = ((currentIndex + 1) / questions.length) * 100;
  progressBar.style.width = `${progressPercent}%`;

  categoryTag.textContent = q.category;
  difficultyTag.textContent = q.difficulty;
  promptLabel.textContent = q.questionText;
  propertyDisplay.textContent = q.property;

  optionsContainer.innerHTML = "";
  const labels = ["A", "B", "C", "D"];

  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.dataset.option = opt;
    btn.innerHTML = `<strong>${labels[idx]}.</strong> ${opt}`;
    btn.addEventListener("click", () => handleAnswer(btn, opt, q));
    optionsContainer.appendChild(btn);
  });
}

function handleAnswer(selectedBtn, selectedOption, q) {
  if (answered) return;
  answered = true;

  const allOptionBtns = optionsContainer.querySelectorAll(".option-btn");
  allOptionBtns.forEach((btn) => {
    btn.disabled = true;
    if (btn.dataset.option === q.correctAnswer) {
      btn.classList.add("correct");
    }
  });

  const isCorrect = selectedOption === q.correctAnswer;
  feedbackBox.hidden = false;

  if (isCorrect) {
    streak += 1;
    correctCount += 1;
    const bonus = streak % 5 === 0 ? 5 : 0;
    const gained = 10 + bonus;
    score += gained;

    feedbackStatus.textContent = "Benar! Kerja bagus 🎉";
    feedbackPoints.textContent = bonus > 0 ? `+${gained} poin (Bonus Streak!)` : `+${gained} poin`;
  } else {
    streak = 0;
    selectedBtn.classList.add("wrong");
    feedbackStatus.textContent = "Kurang tepat 😅";
    feedbackPoints.textContent = "+0 poin";
  }

  feedbackExplanation.textContent = q.explanation;
  btnNext.textContent = currentIndex === questions.length - 1 ? "Lihat Hasil Akhir" : "Soal Berikutnya →";
  updateHud();
}

function showResult() {
  showScreen("result");
  const total = questions.length;
  const accuracy = Math.round((correctCount / total) * 100);

  document.getElementById("final-score").textContent = `${score}`;
  document.getElementById("final-correct").textContent = `${correctCount} / ${total}`;
  document.getElementById("final-accuracy").textContent = `${accuracy}%`;

  let rank = "Pemula CSS";
  if (accuracy >= 90) rank = "CSS Grandmaster 💖🖤";
  else if (accuracy >= 75) rank = "CSS Designer Pro ✨";
  else if (accuracy >= 50) rank = "CSS Explorer 💪";

  document.getElementById("result-rank").textContent = rank;
}

// Event Listeners
document.getElementById("btn-start").addEventListener("click", startGame);
document.getElementById("btn-start-from-info").addEventListener("click", startGame);
document.getElementById("btn-instructions").addEventListener("click", () => showScreen("instruction"));
document.getElementById("btn-back-home").addEventListener("click", () => showScreen("home"));
document.getElementById("btn-result-home").addEventListener("click", () => showScreen("home"));
document.getElementById("btn-restart").addEventListener("click", startGame);

btnNext.addEventListener("click", () => {
  if (currentIndex < questions.length - 1) {
    currentIndex += 1;
    renderQuestion();
  } else {
    showResult();
  }
});