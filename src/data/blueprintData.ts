import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif (SAS I)
 * Kurikulum Merdeka - Fase B (Kelas IV) Mata Pelajaran Matematika
 * Lingkup Materi: Bilangan Cacah sampai 10.000, Pecahan & Persen, Pola Bilangan & Gambar
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan default 20 butir soal PG Kurikulum Merdeka Matematika Kelas IV (SAS I)
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Membaca dan menulis bilangan cacah sampai 10.000 serta memahami nilai tempatnya.',
    indikatorSoal:
      'Disajikan bilangan empat angka dalam konteks ketinggian tempat, peserta didik dapat menentukan cara membaca bilangan tersebut.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Membaca dan menulis bilangan cacah sampai 10.000 serta memahami nilai tempatnya.',
    indikatorSoal:
      'Disajikan nama bilangan dalam konteks harga barang, peserta didik dapat menuliskan lambang bilangannya dengan tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Menentukan nilai tempat angka penyusun bilangan cacah sampai 10.000.',
    indikatorSoal:
      'Disajikan bilangan empat angka, peserta didik dapat menentukan nilai tempat salah satu angka penyusunnya.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Melakukan komposisi dan dekomposisi bilangan cacah sampai 10.000 berdasarkan nilai tempat.',
    indikatorSoal:
      'Disajikan uraian nilai tempat ribuan, ratusan, puluhan, dan satuan, peserta didik dapat menyusun bilangan yang terbentuk.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Melakukan komposisi dan dekomposisi bilangan cacah sampai 10.000 berdasarkan nilai tempat.',
    indikatorSoal:
      'Disajikan bilangan empat angka, peserta didik dapat menguraikan (mendekomposisi) bilangan tersebut berdasarkan nilai tempatnya.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Membandingkan dan mengurutkan bilangan cacah sampai 10.000.',
    indikatorSoal:
      'Disajikan dua bilangan empat angka, peserta didik dapat menentukan tanda perbandingan (>, <, atau =) yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Membandingkan dan mengurutkan bilangan cacah sampai 10.000.',
    indikatorSoal:
      'Disajikan empat bilangan empat angka secara acak, peserta didik dapat mengurutkannya dari yang terkecil ke yang terbesar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Menyelesaikan operasi penjumlahan dan pengurangan bilangan cacah sampai 10.000 dalam kehidupan sehari-hari.',
    indikatorSoal:
      'Disajikan soal cerita penjualan buah dalam dua hari, peserta didik dapat menghitung jumlah seluruhnya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Menyelesaikan operasi penjumlahan dan pengurangan bilangan cacah sampai 10.000 dalam kehidupan sehari-hari.',
    indikatorSoal:
      'Disajikan soal cerita persediaan dan penjualan beras, peserta didik dapat menghitung sisa persediaan dengan tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Menyelesaikan operasi penjumlahan dan pengurangan bilangan cacah sampai 10.000 dalam kehidupan sehari-hari.',
    indikatorSoal:
      'Disajikan operasi hitung penjumlahan dua bilangan empat angka, peserta didik dapat menentukan hasilnya.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Menyelesaikan operasi perkalian dan pembagian bilangan cacah dalam konteks soal cerita.',
    indikatorSoal:
      'Disajikan soal cerita pengemasan kotak kue harian, peserta didik dapat menghitung total kemasan selama beberapa hari.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Menyelesaikan operasi perkalian dan pembagian bilangan cacah dalam konteks soal cerita.',
    indikatorSoal:
      'Disajikan soal cerita pembagian buah tomat kepada beberapa orang sama banyak, peserta didik dapat menghitung bagian tiap orang.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Mengenal konsep pecahan biasa, mengurutkan pecahan, serta menentukan pecahan senilai.',
    indikatorSoal:
      'Disajikan gambar lingkaran yang dibagi menjadi beberapa bagian sama besar dengan sebagian diarsir, peserta didik dapat menentukan nilai pecahannya.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Mengenal konsep pecahan biasa, mengurutkan pecahan, serta menentukan pecahan senilai.',
    indikatorSoal:
      'Disajikan empat gambar pecahan berpenyebut sama, peserta didik dapat mengurutkan pecahan tersebut dari terbesar ke terkecil.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Mengenal konsep pecahan biasa, mengurutkan pecahan, serta menentukan pecahan senilai.',
    indikatorSoal:
      'Disajikan sebuah pecahan biasa, peserta didik dapat menentukan pecahan lain yang senilai dengannya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Mengubah pecahan biasa berpenyebut 10 dan 100 menjadi bentuk desimal dan persen.',
    indikatorSoal:
      'Disajikan pecahan perseratusan, peserta didik dapat mengubahnya menjadi bentuk bilangan desimal dengan tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Mengubah pecahan biasa berpenyebut 10 dan 100 menjadi bentuk desimal dan persen.',
    indikatorSoal:
      'Disajikan pecahan berpenyebut sepuluh, peserta didik dapat mengubahnya menjadi bentuk persen.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Mengidentifikasi, meniru, dan mengembangkan pola gambar atau bilangan membesar dan mengecil.',
    indikatorSoal:
      'Disajikan barisan bilangan dengan selisih berkurang tetap, peserta didik dapat menentukan suku berikutnya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Mengidentifikasi, meniru, dan mengembangkan pola gambar atau bilangan membesar dan mengecil.',
    indikatorSoal:
      'Disajikan barisan bilangan dengan dua suku yang belum diketahui (p dan q), peserta didik dapat menghitung jumlah p + q.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Mengidentifikasi, meniru, dan mengembangkan pola gambar atau bilangan membesar dan mengecil.',
    indikatorSoal:
      'Disajikan tiga susunan gambar kumpulan lingkaran yang berkurang secara teratur, peserta didik dapat menentukan banyak lingkaran berikutnya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / C1-C2)';
    case 'L2':
      return 'L2 (Aplikasi / C3)';
    case 'L3':
      return 'L3 (Penalaran / C4-C6 HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu memahami dan menerapkan konsep ${q.topic} dalam pemecahan masalah matematika.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan permasalahan tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('pola') || t.includes('aljabar')) {
    return 'Aljabar';
  }
  return 'Bilangan';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  const elemenCountMap: Record<string, number> = {};
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG - Opsi A, B, C, D)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    ...(typeCountMap.pgk > 0
      ? [
          {
            type: 'pgk',
            label: 'Pilihan Ganda Kompleks (PGK)',
            count: typeCountMap.pgk,
            percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
          },
        ]
      : []),
    ...(typeCountMap.pgk_kategori > 0
      ? [
          {
            type: 'pgk_kategori',
            label: 'Benar / Salah (PGK Kategori)',
            count: typeCountMap.pgk_kategori,
            percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
          },
        ]
      : []),
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
