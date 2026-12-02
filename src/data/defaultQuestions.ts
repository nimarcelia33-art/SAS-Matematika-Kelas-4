import { Question } from '../types';

export const INITIAL_QUESTIONS: Question[] = [
  // ============================================================================
  // LINGKUP MATERI 1: BILANGAN CACAH SAMPAI 10.000 (SOAL NO. 1 - 12)
  // ============================================================================
  {
    id: 1,
    type: 'pg',
    topic: 'Bilangan Cacah sampai 10.000',
    elemen: 'Bilangan',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    tujuanPembelajaran:
      'Membaca dan menulis bilangan cacah sampai 10.000 serta memahami nilai tempatnya.',
    indikatorSoal:
      'Disajikan bilangan empat angka dalam konteks ketinggian tempat, peserta didik dapat menentukan cara membaca bilangan tersebut.',
    text: 'Puncak Jaya memiliki ketinggian 4.884 mdpl. Cara membaca bilangan 4.884 yang tepat adalah ....',
    options: [
      { id: 'A', text: 'empat ribu delapan puluh empat' },
      { id: 'B', text: 'empat ribu delapan ratus empat' },
      { id: 'C', text: 'empat ribu delapan ratus empat puluh delapan' },
      { id: 'D', text: 'empat ribu delapan ratus delapan puluh empat' },
    ],
    correctAnswer: 'D',
    explanation:
      'Angka 4 menempati ribuan (empat ribu), angka 8 menempati ratusan (delapan ratus), angka 8 menempati puluhan (delapan puluh), dan angka 4 menempati satuan (empat). Jadi, 4.884 dibaca empat ribu delapan ratus delapan puluh empat.',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Bilangan Cacah sampai 10.000',
    elemen: 'Bilangan',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    tujuanPembelajaran:
      'Membaca dan menulis bilangan cacah sampai 10.000 serta memahami nilai tempatnya.',
    indikatorSoal:
      'Disajikan nama bilangan dalam konteks harga barang, peserta didik dapat menuliskan lambang bilangannya dengan tepat.',
    text: 'Rika membeli sebuah buku dengan harga dua ribu tiga ratus lima puluh rupiah. Lambang bilangan harga buku yang dibeli Rika adalah ....',
    options: [
      { id: 'A', text: 'Rp2.335,00' },
      { id: 'B', text: 'Rp2.350,00' },
      { id: 'C', text: 'Rp2.530,00' },
      { id: 'D', text: 'Rp2.305,00' },
    ],
    correctAnswer: 'B',
    explanation:
      'Dua ribu (2.000) + tiga ratus (300) + lima puluh (50) = 2.350. Dalam penulisan nilai uang rupiah, ditulis Rp2.350,00.',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'Nilai Tempat Bilangan',
    elemen: 'Bilangan',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    tujuanPembelajaran:
      'Menentukan nilai tempat angka penyusun bilangan cacah sampai 10.000.',
    indikatorSoal:
      'Disajikan bilangan empat angka, peserta didik dapat menentukan nilai tempat salah satu angka penyusunnya.',
    text: 'Nilai tempat angka 6 pada bilangan 7.642 adalah ....',
    options: [
      { id: 'A', text: 'satuan' },
      { id: 'B', text: 'puluhan' },
      { id: 'C', text: 'ratusan' },
      { id: 'D', text: 'ribuan' },
    ],
    correctAnswer: 'C',
    explanation:
      'Pada bilangan 7.642: angka 7 = ribuan, angka 6 = ratusan, angka 4 = puluhan, dan angka 2 = satuan. Jadi, angka 6 menempati nilai tempat ratusan.',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'Komposisi Bilangan',
    elemen: 'Bilangan',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    tujuanPembelajaran:
      'Melakukan komposisi dan dekomposisi bilangan cacah sampai 10.000 berdasarkan nilai tempat.',
    indikatorSoal:
      'Disajikan uraian nilai tempat ribuan, ratusan, puluhan, dan satuan, peserta didik dapat menyusun bilangan yang terbentuk.',
    text: 'Hasil dari 4 ribuan + 5 ratusan + 3 puluhan + 0 satuan adalah ....',
    options: [
      { id: 'A', text: '4.530' },
      { id: 'B', text: '4.350' },
      { id: 'C', text: '4.503' },
      { id: 'D', text: '4.305' },
    ],
    correctAnswer: 'A',
    explanation:
      '4 ribuan = 4.000, 5 ratusan = 500, 3 puluhan = 30, dan 0 satuan = 0. Jika dijumlahkan: 4.000 + 500 + 30 + 0 = 4.530.',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'Dekomposisi Bilangan',
    elemen: 'Bilangan',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    tujuanPembelajaran:
      'Melakukan komposisi dan dekomposisi bilangan cacah sampai 10.000 berdasarkan nilai tempat.',
    indikatorSoal:
      'Disajikan bilangan empat angka, peserta didik dapat menguraikan (mendekomposisi) bilangan tersebut berdasarkan nilai tempatnya.',
    text: 'Dekomposisi bilangan 5.829 berdasarkan nilai tempat yang tepat adalah ....',
    options: [
      { id: 'A', text: '5.000 + 80 + 20 + 9' },
      { id: 'B', text: '5.000 + 800 + 20 + 9' },
      { id: 'C', text: '5.000 + 8.000 + 2 + 9' },
      { id: 'D', text: '500 + 8.000 + 20 + 90' },
    ],
    correctAnswer: 'B',
    explanation:
      'Bilangan 5.829 terdiri atas 5 ribuan (5.000), 8 ratusan (800), 2 puluhan (20), dan 9 satuan (9). Jadi dekomposisinya adalah 5.000 + 800 + 20 + 9.',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'Membandingkan Bilangan',
    elemen: 'Bilangan',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    tujuanPembelajaran:
      'Membandingkan dan mengurutkan bilangan cacah sampai 10.000.',
    indikatorSoal:
      'Disajikan dua bilangan empat angka, peserta didik dapat menentukan tanda perbandingan (>, <, atau =) yang tepat.',
    text: 'Tanda perbandingan yang tepat untuk melengkapi 6.702 .... 6.227 adalah ....',
    options: [
      { id: 'A', text: '=' },
      { id: 'B', text: '>' },
      { id: 'C', text: '<' },
      { id: 'D', text: '≥' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pada 6.702 dan 6.227, angka ribuannya sama (6), namun angka ratusannya berbeda: 7 > 2. Oleh karena itu, 6.702 lebih besar dari 6.227 (6.702 > 6.227).',
  },
  {
    id: 7,
    type: 'pg',
    topic: 'Mengurutkan Bilangan',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    tujuanPembelajaran:
      'Membandingkan dan mengurutkan bilangan cacah sampai 10.000.',
    indikatorSoal:
      'Disajikan empat bilangan empat angka secara acak, peserta didik dapat mengurutkannya dari yang terkecil ke yang terbesar.',
    text: 'Perhatikan bilangan-bilangan berikut!\n4.520, 4.250, 4.502, 4.025\nUrutan bilangan tersebut dari yang terkecil ke yang terbesar adalah ....',
    options: [
      { id: 'A', text: '4.025, 4.250, 4.502, 4.520' },
      { id: 'B', text: '4.025, 4.502, 4.250, 4.520' },
      { id: 'C', text: '4.250, 4.025, 4.520, 4.502' },
      { id: 'D', text: '4.520, 4.502, 4.250, 4.025' },
    ],
    correctAnswer: 'A',
    explanation:
      'Keempat bilangan memiliki ribuan yang sama (4). Bandingkan ratusannya: 4.025 (0 ratusan) paling kecil, diikuti 4.250 (2 ratusan). Untuk 4.502 dan 4.520 (sama-sama 5 ratusan), bandingkan puluhannya: 0 < 2 sehingga 4.502 < 4.520. Urutan terkecil ke terbesar: 4.025, 4.250, 4.502, 4.520.',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Penjumlahan Bilangan Cacah',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    tujuanPembelajaran:
      'Menyelesaikan operasi penjumlahan dan pengurangan bilangan cacah sampai 10.000 dalam kehidupan sehari-hari.',
    indikatorSoal:
      'Disajikan soal cerita penjualan buah dalam dua hari, peserta didik dapat menghitung jumlah seluruhnya.',
    text: 'Pak Dani adalah seorang penjual buah di Pasar Senen. Pada hari Senin ia berhasil menjual 2.340 buah jeruk, dan pada hari Selasa ia menjual 1.250 buah jeruk. Jumlah seluruh buah jeruk yang terjual dalam dua hari tersebut adalah ....',
    options: [
      { id: 'A', text: '3.690' },
      { id: 'B', text: '3.590' },
      { id: 'C', text: '3.950' },
      { id: 'D', text: '3.960' },
    ],
    correctAnswer: 'B',
    explanation:
      'Jumlah jeruk terjual = 2.340 + 1.250 = 3.590 buah jeruk.',
  },
  {
    id: 9,
    type: 'pg',
    topic: 'Pengurangan Bilangan Cacah',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    tujuanPembelajaran:
      'Menyelesaikan operasi penjumlahan dan pengurangan bilangan cacah sampai 10.000 dalam kehidupan sehari-hari.',
    indikatorSoal:
      'Disajikan soal cerita persediaan dan penjualan beras, peserta didik dapat menghitung sisa persediaan dengan tepat.',
    text: 'Sebuah koperasi memiliki 4.850 bungkus beras. Sebanyak 1.325 bungkus beras telah terjual. Sisa beras di koperasi tersebut adalah ....',
    options: [
      { id: 'A', text: '3.515' },
      { id: 'B', text: '3.525' },
      { id: 'C', text: '3.535' },
      { id: 'D', text: '3.545' },
    ],
    correctAnswer: 'B',
    explanation:
      'Sisa beras = persediaan awal − beras terjual = 4.850 − 1.325 = 3.525 bungkus.',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'Penjumlahan Bilangan Cacah',
    elemen: 'Bilangan',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    tujuanPembelajaran:
      'Menyelesaikan operasi penjumlahan dan pengurangan bilangan cacah sampai 10.000 dalam kehidupan sehari-hari.',
    indikatorSoal:
      'Disajikan operasi hitung penjumlahan dua bilangan empat angka, peserta didik dapat menentukan hasilnya.',
    text: 'Hasil dari 4.210 + 3.345 adalah ....',
    options: [
      { id: 'A', text: '7.555' },
      { id: 'B', text: '7.545' },
      { id: 'C', text: '7.544' },
      { id: 'D', text: '7.565' },
    ],
    correctAnswer: 'A',
    explanation:
      'Penjumlahan bersusun: satuan (0+5=5), puluhan (1+4=5), ratusan (2+3=5), ribuan (4+3=7). Hasilnya adalah 7.555.',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'Perkalian Bilangan Cacah',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    tujuanPembelajaran:
      'Menyelesaikan operasi perkalian dan pembagian bilangan cacah dalam konteks soal cerita.',
    indikatorSoal:
      'Disajikan soal cerita pengemasan kotak kue harian, peserta didik dapat menghitung total kemasan selama beberapa hari.',
    text: 'Sebuah pabrik mengemas 250 kotak kue setiap hari. Jumlah kotak kue yang dikemas selama 24 hari adalah ....',
    options: [
      { id: 'A', text: '5.000 kotak kue' },
      { id: 'B', text: '5.500 kotak kue' },
      { id: 'C', text: '6.000 kotak kue' },
      { id: 'D', text: '6.500 kotak kue' },
    ],
    correctAnswer: 'C',
    explanation:
      'Total kotak kue = 250 × 24. Karena 250 × 4 = 1.000 dan 24 = 4 × 6, maka 250 × 24 = 1.000 × 6 = 6.000 kotak kue.',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'Pembagian Bilangan Cacah',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    tujuanPembelajaran:
      'Menyelesaikan operasi perkalian dan pembagian bilangan cacah dalam konteks soal cerita.',
    indikatorSoal:
      'Disajikan soal cerita pembagian buah tomat kepada beberapa orang sama banyak, peserta didik dapat menghitung bagian tiap orang.',
    text: 'Nenek memetik 85 buah tomat dan akan membagikannya kepada 5 orang tetangga sama banyak. Banyak tomat yang diterima setiap tetangga adalah ....',
    options: [
      { id: 'A', text: '18' },
      { id: 'B', text: '17' },
      { id: 'C', text: '16' },
      { id: 'D', text: '15' },
    ],
    correctAnswer: 'B',
    explanation:
      'Banyak tomat tiap tetangga = 85 ÷ 5 = 17 buah tomat (karena 5 × 17 = 85).',
  },

  // ============================================================================
  // LINGKUP MATERI 2: PECAHAN, DESIMAL, DAN PERSEN (SOAL NO. 13 - 17)
  // ============================================================================
  {
    id: 13,
    type: 'pg',
    topic: 'Konsep Pecahan Biasa',
    elemen: 'Bilangan',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    tujuanPembelajaran:
      'Mengenal konsep pecahan biasa, mengurutkan pecahan, serta menentukan pecahan senilai.',
    indikatorSoal:
      'Disajikan gambar lingkaran yang dibagi menjadi beberapa bagian sama besar dengan sebagian diarsir, peserta didik dapat menentukan nilai pecahannya.',
    text: 'Perhatikan gambar lingkaran di bawah ini!\nBagian yang diarsir menunjukkan pecahan ....',
    diagram: 'fraction_2_6',
    options: [
      { id: 'A', text: '2/5' },
      { id: 'B', text: '2/6' },
      { id: 'C', text: '1/5' },
      { id: 'D', text: '1/6' },
    ],
    correctAnswer: 'B',
    explanation:
      'Lingkaran tersebut dibagi menjadi 6 bagian yang sama besar (penyebut = 6), dan terdapat 2 bagian yang diarsir (pembilang = 2). Jadi, bagian yang diarsir menunjukkan pecahan 2/6.',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'Mengurutkan Pecahan',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    tujuanPembelajaran:
      'Mengenal konsep pecahan biasa, mengurutkan pecahan, serta menentukan pecahan senilai.',
    indikatorSoal:
      'Disajikan empat gambar pecahan berpenyebut sama, peserta didik dapat mengurutkan pecahan tersebut dari terbesar ke terkecil.',
    text: 'Perhatikan gambar pecahan berikut ini!\nUrutan pecahan di atas dari yang terbesar ke yang terkecil adalah ....',
    diagram: 'fraction_order_6',
    options: [
      { id: 'A', text: '2/6, 1/6, 5/6, 4/6' },
      { id: 'B', text: '5/6, 1/6, 2/6, 4/6' },
      { id: 'C', text: '5/6, 4/6, 2/6, 1/6' },
      { id: 'D', text: '5/6, 4/6, 1/6, 2/6' },
    ],
    correctAnswer: 'C',
    explanation:
      'Karena keempat pecahan berpenyebut sama yaitu 6, urutan dari yang terbesar ke yang terkecil dilihat dari pembilangnya yang paling besar: 5 > 4 > 2 > 1. Jadi urutannya adalah 5/6, 4/6, 2/6, 1/6.',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'Pecahan Senilai',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    tujuanPembelajaran:
      'Mengenal konsep pecahan biasa, mengurutkan pecahan, serta menentukan pecahan senilai.',
    indikatorSoal:
      'Disajikan sebuah pecahan biasa, peserta didik dapat menentukan pecahan lain yang senilai dengannya.',
    text: 'Pecahan yang senilai dengan 2/5 adalah ....',
    options: [
      { id: 'A', text: '4/12' },
      { id: 'B', text: '4/10' },
      { id: 'C', text: '6/12' },
      { id: 'D', text: '8/10' },
    ],
    correctAnswer: 'B',
    explanation:
      'Untuk memperoleh pecahan senilai dengan 2/5, kalikan pembilang dan penyebut dengan bilangan yang sama (misalnya dikali 2): (2 × 2) / (5 × 2) = 4/10.',
  },
  {
    id: 16,
    type: 'pg',
    topic: 'Pecahan Desimal',
    elemen: 'Bilangan',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    tujuanPembelajaran:
      'Mengubah pecahan biasa berpenyebut 10 dan 100 menjadi bentuk desimal dan persen.',
    indikatorSoal:
      'Disajikan pecahan perseratusan, peserta didik dapat mengubahnya menjadi bentuk bilangan desimal dengan tepat.',
    text: 'Bentuk desimal dari pecahan 45/100 adalah ....',
    options: [
      { id: 'A', text: '04,5' },
      { id: 'B', text: '0,45' },
      { id: 'C', text: '1,45' },
      { id: 'D', text: '4,50' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pecahan perseratusan memiliki dua angka di belakang koma. Maka 45/100 = 0,45.',
  },
  {
    id: 17,
    type: 'pg',
    topic: 'Persen',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    tujuanPembelajaran:
      'Mengubah pecahan biasa berpenyebut 10 dan 100 menjadi bentuk desimal dan persen.',
    indikatorSoal:
      'Disajikan pecahan berpenyebut sepuluh, peserta didik dapat mengubahnya menjadi bentuk persen.',
    text: 'Bentuk persen dari bilangan 9/10 adalah ....',
    options: [
      { id: 'A', text: '9%' },
      { id: 'B', text: '19%' },
      { id: 'C', text: '90%' },
      { id: 'D', text: '109%' },
    ],
    correctAnswer: 'C',
    explanation:
      'Persen berarti perseratus (%). Ubah penyebut 10 menjadi 100 dengan mengalikan pembilang dan penyebut dengan 10: 9/10 = (9 × 10)/(10 × 10) = 90/100 = 90%.',
  },

  // ============================================================================
  // LINGKUP MATERI 3: POLA BILANGAN DAN POLA GAMBAR (SOAL NO. 18 - 20)
  // ============================================================================
  {
    id: 18,
    type: 'pg',
    topic: 'Pola Bilangan Mengecil',
    elemen: 'Aljabar',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    tujuanPembelajaran:
      'Mengidentifikasi, meniru, dan mengembangkan pola gambar atau bilangan membesar dan mengecil.',
    indikatorSoal:
      'Disajikan barisan bilangan dengan selisih berkurang tetap, peserta didik dapat menentukan suku berikutnya.',
    text: 'Perhatikan pola bilangan mengecil berikut!\n30, 25, 20, 15, ....\nBilangan yang tepat untuk melanjutkan pola bilangan tersebut adalah ....',
    options: [
      { id: 'A', text: '0' },
      { id: 'B', text: '5' },
      { id: 'C', text: '10' },
      { id: 'D', text: '15' },
    ],
    correctAnswer: 'C',
    explanation:
      'Pola bilangan berkurang 5 secara tetap pada setiap suku berikutnya (30 − 5 = 25, 25 − 5 = 20, 20 − 5 = 15). Maka suku berikutnya adalah 15 − 5 = 10.',
  },
  {
    id: 19,
    type: 'pg',
    topic: 'Pola Bilangan Membesar',
    elemen: 'Aljabar',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    tujuanPembelajaran:
      'Mengidentifikasi, meniru, dan mengembangkan pola gambar atau bilangan membesar dan mengecil.',
    indikatorSoal:
      'Disajikan barisan bilangan dengan dua suku yang belum diketahui (p dan q), peserta didik dapat menghitung jumlah p + q.',
    text: 'Perhatikan pola bilangan berikut!\n4, 7, 10, 13, p, q\nHasil dari p + q adalah ....',
    options: [
      { id: 'A', text: '35' },
      { id: 'B', text: '19' },
      { id: 'C', text: '16' },
      { id: 'D', text: '3' },
    ],
    correctAnswer: 'A',
    explanation:
      'Pola bilangan bertambah 3 setiap suku (4 + 3 = 7, 7 + 3 = 10, 10 + 3 = 13). Maka p = 13 + 3 = 16 dan q = 16 + 3 = 19. Jadi, p + q = 16 + 19 = 35.',
  },
  {
    id: 20,
    type: 'pg',
    topic: 'Pola Gambar',
    elemen: 'Aljabar',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    tujuanPembelajaran:
      'Mengidentifikasi, meniru, dan mengembangkan pola gambar atau bilangan membesar dan mengecil.',
    indikatorSoal:
      'Disajikan tiga susunan gambar kumpulan lingkaran yang berkurang secara teratur, peserta didik dapat menentukan banyak lingkaran berikutnya.',
    text: 'Perhatikan pola gambar berikut!\nBanyak lingkaran pada pola gambar berikutnya adalah ....',
    diagram: 'pattern_circles',
    options: [
      { id: 'A', text: '0' },
      { id: 'B', text: '2' },
      { id: 'C', text: '4' },
      { id: 'D', text: '6' },
    ],
    correctAnswer: 'B',
    explanation:
      'Banyak lingkaran pada kotak pertama adalah 8 (2×4), kotak kedua adalah 6 (2×3), dan kotak ketiga adalah 4 (2×2). Setiap langkah berkurang 2 lingkaran, sehingga pola gambar berikutnya memiliki 4 − 2 = 2 lingkaran.',
  },
];
