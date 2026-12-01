/* buatkode · Kanvas Pemrograman — a filled-in canvas students can study.
   window.KANVAS_EXAMPLE[lang] has the same shape as the canvas state. The Python code is shared. */
(function () {
  "use strict";

  const CODE = [
    'n1 = float(input("Nilai 1: "))',
    'n2 = float(input("Nilai 2: "))',
    'n3 = float(input("Nilai 3: "))',
    "rata = (n1 + n2 + n3) / 3",
    "if rata >= 60:",
    '    status = "LULUS"',
    "else:",
    '    status = "TIDAK LULUS"',
    'print("Rata-rata:", round(rata, 2))',
    'print("Status:", status)'
  ].join("\n");

  const TRACE_ROWS = [
    ["1", "70.0", "", "", "", "", ""],
    ["2", "", "50.0", "", "", "", ""],
    ["3", "", "", "90.0", "", "", ""],
    ["4", "", "", "", "70.0", "", ""],
    ["5", "", "", "", "70.0 >= 60 → True", "", ""],
    ["6", "", "", "", "", "LULUS", ""],
    ["9", "", "", "", "", "", "Rata-rata: 70.0"],
    ["10", "", "", "", "", "", "Status: LULUS"]
  ];

  const id = {
    meta: {
      nama: "Contoh Mahasiswa", nim: "1202260000", kelas: "SI-50-01", tanggal: "2026-09-24",
      judul: "Rata-rata tiga nilai ujian",
      soal: "Buatlah program yang membaca tiga nilai ujian seorang mahasiswa (0–100), lalu menampilkan rata-ratanya (dibulatkan 2 angka di belakang koma) dan status kelulusannya. Mahasiswa LULUS jika rata-ratanya minimal 60; selain itu TIDAK LULUS."
    },
    understand: {
      readTwice: true,
      a: [
        "Menghitung rata-rata dari tiga nilai, lalu menentukan apakah mahasiswa lulus atau tidak berdasarkan rata-rata itu.",
        "Ada tiga nilai ujian, masing-masing 0 sampai 100. Batas lulus adalah rata-rata 60.",
        "Dua hal: angka rata-rata (2 angka di belakang koma) dan tulisan LULUS atau TIDAK LULUS.",
        "Nilai bisa desimal, jadi pakai float. Rata-rata tepat 60 berarti LULUS (“minimal 60”). Saya anggap input selalu angka yang valid.",
        "Apakah nilai di luar 0–100 perlu ditolak? Saya akan bertanya ke dosen; untuk sekarang saya anggap input selalu valid."
      ]
    },
    inputs: [
      { name: "n1", type: "float", desc: "nilai ujian 1 (0–100)" },
      { name: "n2", type: "float", desc: "nilai ujian 2 (0–100)" },
      { name: "n3", type: "float", desc: "nilai ujian 3 (0–100)" }
    ],
    temps: [],
    outputs: [
      { name: "rata", type: "float", desc: "rata-rata tiga nilai, 2 angka di belakang koma" },
      { name: "status", type: "str", desc: "\"LULUS\" atau \"TIDAK LULUS\"" }
    ],
    pseudo: "MULAI\nBACA n1, n2, n3\nrata ← (n1 + n2 + n3) / 3\nJIKA rata >= 60 MAKA\n    status ← \"LULUS\"\nSELAIN ITU\n    status ← \"TIDAK LULUS\"\nTAMPILKAN rata, status\nSELESAI",
    flow: [
      { kind: "start", text: "Mulai", jump: "" },
      { kind: "io", text: "Baca n1, n2, n3", jump: "" },
      { kind: "proc", text: "rata ← (n1 + n2 + n3) / 3", jump: "" },
      { kind: "dec", text: "rata >= 60 ?", jump: "6" },
      { kind: "proc", text: "status ← \"LULUS\"", jump: "7" },
      { kind: "proc", text: "status ← \"TIDAK LULUS\"", jump: "" },
      { kind: "io", text: "Tampilkan rata, status", jump: "" },
      { kind: "start", text: "Selesai", jump: "" }
    ],
    code: CODE,
    trace: {
      vars: ["n1", "n2", "n3", "rata", "status"],
      rows: TRACE_ROWS,
      testCase: "70, 50, 90",
      expected: "Rata-rata: 70.0 / Status: LULUS",
      actual: "Rata-rata: 70.0 / Status: LULUS",
      match: "yes"
    },
    reflect: {
      a: [
        "Ya. Saya juga menguji 60, 60, 60 (hasilnya LULUS) dan 59, 60, 60 (hasilnya TIDAK LULUS, rata-rata 59.67).",
        "Error sintaks: lupa titik dua setelah if rata >= 60. Pesan SyntaxError menunjuk baris 5, lalu saya tambahkan titik duanya. Error runtime: ValueError saat saya mengetik “tujuh puluh”; untuk soal ini input dianggap selalu angka.",
        "Di rancangan saya tidak menulis pembulatan. Saat menjalankan kode, 59.666666 terlihat tidak rapi, jadi saya tambahkan round(rata, 2) sesuai soal.",
        "Menulis aturan output (berapa angka di belakang koma) di bagian 1, supaya tidak terlewat saat merancang."
      ]
    }
  };

  const en = JSON.parse(JSON.stringify(id));
  en.meta.nama = "Example Student";
  en.meta.judul = "Average of three exam scores";
  en.meta.soal = "Write a program that reads a student's three exam scores (0–100), then shows their average (rounded to 2 decimal places) and whether they pass. The student PASSES (LULUS) if the average is at least 60; otherwise they FAIL (TIDAK LULUS).";
  en.understand.a = [
    "Work out the average of three scores, then decide from that average whether the student passes.",
    "Three exam scores, each from 0 to 100. The pass mark is an average of 60.",
    "Two things: the average (2 decimal places) and the word LULUS or TIDAK LULUS.",
    "Scores can be decimals, so use float. An average of exactly 60 passes (“at least 60”). I assume the input is always a valid number.",
    "Should scores outside 0–100 be rejected? I'll ask the lecturer; for now I assume the input is always valid."
  ];
  en.inputs.forEach((v, i) => { v.desc = `exam score ${i + 1} (0–100)`; });
  en.outputs[0].desc = "average of the three scores, 2 decimal places";
  en.outputs[1].desc = "\"LULUS\" (pass) or \"TIDAK LULUS\" (fail)";
  en.pseudo = "START\nREAD n1, n2, n3\nrata ← (n1 + n2 + n3) / 3\nIF rata >= 60 THEN\n    status ← \"LULUS\"\nELSE\n    status ← \"TIDAK LULUS\"\nDISPLAY rata, status\nEND";
  en.flow[0].text = "Start";
  en.flow[1].text = "Read n1, n2, n3";
  en.flow[6].text = "Display rata, status";
  en.flow[7].text = "End";
  en.reflect.a = [
    "Yes. I also tested 60, 60, 60 (LULUS) and 59, 60, 60 (TIDAK LULUS, average 59.67).",
    "Syntax error: I forgot the colon after if rata >= 60. The SyntaxError pointed at line 5, so I added the colon. Runtime error: a ValueError when I typed “seventy”; for this problem the input is assumed to be a number.",
    "My plan didn't round the average. When I ran the code, 59.666666 looked untidy, so I added round(rata, 2) as the problem asks.",
    "Write the output rules (how many decimal places) in section 1, so I don't miss them while planning."
  ];

  window.KANVAS_EXAMPLE = { id, en };
})();
