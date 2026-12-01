/* buatkode · Kanvas Pemrograman — interface text in Bahasa Indonesia and English.
   The language comes from ?lang=id|en, then the last choice saved in this browser, then Indonesian. */
(function () {
  "use strict";

  const S = {
    id: {
      skip: "Lewati ke kanvas", siteName: "Kanvas Pemrograman",
      navCanvas: "Kanvas", navWhy: "Kenapa kanvas?", navPlans: "Programming Plans",
      eyebrow: "kanvas pemecahan masalah",
      h1a: "Rancang dulu.", h1b: "Baru tulis kodenya.",
      heroIntent: "Programmer berpengalaman tidak langsung mengetik kode. Mereka <b>memahami soal</b>, menentukan <b>input, proses, dan output</b>, lalu menguji rancangannya di atas kertas. Kanvas ini menuntunmu melakukan hal yang sama, satu bagian demi satu bagian.",
      ctaStart: "Mulai mengisi kanvas", ctaExample: "Lihat contoh terisi",
      heroStats: "Tersimpan otomatis <b>di browser ini</b> · simpan sebagai <b>file</b> atau <b>cetak ke PDF</b> untuk dikumpulkan · tidak ada data yang dikirim ke server",
      heroCardTitle: "kanvas.<b>urutan()</b>",
      heroSteps: ["Pahami masalah", "Input · proses · output", "Tulis kode manual", "Telusuri (tracing)", "Uji dan refleksi"],
      heroCardFoot: "# buntu? kembali ke kanvas",
      export: "Simpan file", import: "Buka file", print: "Cetak / PDF", reset: "Kanvas baru",
      exportTitle: "Unduh kanvas sebagai file .json (bisa dibuka lagi nanti)",
      importTitle: "Buka file kanvas .json yang pernah kamu simpan",
      printTitle: "Cetak kanvas atau simpan sebagai PDF",
      resetTitle: "Kosongkan kanvas dan mulai soal baru",
      saved: "✓ Tersimpan di browser", saving: "Menyimpan…", notSaved: "Browser tidak mengizinkan penyimpanan",
      confirmReset: "Kosongkan seluruh kanvas? Simpan dulu sebagai file jika masih kamu perlukan.",
      confirmExample: "Contoh akan menggantikan isi kanvasmu sekarang. Simpan dulu sebagai file jika masih kamu perlukan. Lanjutkan?",
      importFail: "File ini bukan file kanvas yang valid.",
      exampleLoaded: "Contoh dimuat. Baca setiap bagian, lalu tekan “Kanvas baru” untuk mengerjakan soalmu sendiri.",
      stageNames: ["Identitas", "Memahami", "I-P-O", "Kode", "Tracing", "Refleksi"],
      s0Title: "Identitas dan soal",
      fNama: "Nama", fNim: "NIM", fKelas: "Kelas", fTanggal: "Tanggal", fJudul: "Judul soal", fSoal: "Teks soal",
      phJudul: "mis. Rata-rata tiga nilai ujian", phSoal: "Tempelkan atau tulis teks soal di sini, supaya kamu bisa membacanya ulang saat merancang.",
      tipsLabel: "Petunjuk dan contoh",

      s1Title: "Memahami Masalah",
      s1Intro: "Baca soal minimal dua kali. Lalu jawab setiap pertanyaan dengan kata-kata kamu sendiri, tanpa menyalin teks soal.",
      readTwice: "Saya sudah membaca soal minimal dua kali.",
      q1: [
        ["Apa yang diminta oleh soal ini?", "Tuliskan ulang dalam satu atau dua kalimat."],
        ["Informasi apa saja yang diketahui?", ""],
        ["Apa yang harus dihasilkan oleh program?", ""],
        ["Aturan, batasan, atau asumsi apa saja yang berlaku?", "Misalnya rentang nilai, banyaknya data, satuan."],
        ["Kata atau bagian soal mana yang belum jelas?", "Pertanyaan apa yang akan saya ajukan kepada dosen?"]
      ],
      s1Tips: "<ul><li><b>Tulis ulang, jangan salin.</b> Jika kamu bisa menjelaskan soal dengan kalimatmu sendiri, kamu sudah memahaminya.</li><li>Garis bawahi <b>angka, satuan, dan kata kerja</b> di soal (hitung, tampilkan, cari, ulangi). Kata kerja biasanya menjadi langkah proses.</li><li>Pikirkan <b>kasus khusus</b>: bagaimana jika inputnya nol, negatif, atau kosong?</li><li>Tidak ada yang belum jelas? Coba tanyakan: “bagaimana output-nya ditampilkan, dan berapa angka di belakang koma?”</li></ul>",

      s2Title: "Menentukan Input, Output, dan Data",
      s2Intro: "Tuliskan semua data yang dibaca oleh program, semua hasil yang harus ditampilkan, dan nilai-nilai sementara yang diperlukan selama proses.",
      ipoInHint: "Tuliskan variabel input", ipoOutHint: "Tuliskan nilai output", ipoProc: "PROSES",
      ipoProcHint: "Tuliskan setiap langkah yang kamu lakukan, termasuk yang tampak sepele. Langkah-langkah inilah yang akan menjadi algoritmamu.",
      tempVars: "Variabel bantu (nilai sementara)",
      addVar: "+ Variabel", varName: "nama", varDesc: "keterangan (mis. nilai ujian 0–100)", remove: "Hapus",
      typeOther: "lainnya",
      pseudoHint: "Satu langkah per baris. Kata kunci yang dikenali: <code>MULAI</code> <code>BACA</code> <code>HITUNG</code> <code>JIKA … MAKA</code> <code>SELAIN ITU</code> <code>SELAMA</code> <code>UNTUK</code> <code>TAMPILKAN</code> <code>SELESAI</code>. Pakai <code>←</code> (atau <code>&lt;-</code>) untuk mengisi variabel.",
      pseudoPh: "MULAI\nBACA ...\n...\nTAMPILKAN ...\nSELESAI",
      flowFromPseudo: "Buat dari pseudocode", flowSvg: "Unduh SVG", flowAdd: "+ Langkah",
      flowLegend: "Jika langkah keputusan bernilai <b>Tidak</b>, pilih langkah tujuannya. Langkah lain bisa <b>lompat</b> ke langkah tertentu (untuk perulangan atau melewati cabang).",
      kinds: { start: "Mulai / Selesai", io: "Input / Output", proc: "Proses", dec: "Keputusan" },
      flowText: "isi langkah", noJump: "↓ lanjut", jumpNo: "Tidak → {n}", jumpTo: "lompat → {n}",
      up: "Naik", down: "Turun", yes: "Ya", no: "Tidak",
      flowEmpty: "Belum ada langkah. Tambahkan langkah atau buat dari pseudocode.",
      confirmFlowReplace: "Ganti flowchart yang sekarang dengan hasil dari pseudocode?",
      pseudoEmpty: "Pseudocode masih kosong.",
      s2Tips: "<ul><li><b>Input</b> adalah data yang dibaca program (biasanya dengan <code>input()</code>). <b>Output</b> adalah apa yang ditampilkan (biasanya dengan <code>print()</code>).</li><li>Beri setiap variabel <b>nama yang bermakna</b> dan <b>tipe data</b>: <code>int</code> untuk bilangan bulat, <code>float</code> untuk bilangan desimal, <code>str</code> untuk teks.</li><li><b>Variabel bantu</b> menyimpan hasil sementara, misalnya <code>total</code> sebelum dibagi menjadi <code>rata</code>.</li><li>Tulis <b>pseudocode</b> dulu, lalu ubah menjadi <b>flowchart</b> dengan tombol “Buat dari pseudocode”. Periksa: apakah setiap input dibaca, dan setiap output ditampilkan?</li></ul>",

      s3Title: "Menulis Kode secara Manual",
      s3Intro: "Ubah pseudocode atau flowchart kamu menjadi kode. Satu baris untuk satu instruksi. Tulis sendiri, tanpa menjalankannya dulu.",
      s3Tips: "<ul><li>Terjemahkan <b>satu langkah pseudocode</b> menjadi satu atau beberapa baris kode. Gunakan pseudocode di samping sebagai panduan.</li><li><code>BACA x</code> → <code>x = int(input())</code> atau <code>float(input())</code>. <code>TAMPILKAN x</code> → <code>print(x)</code>. <code>JIKA … MAKA</code> → <code>if …:</code> dengan isi yang <b>menjorok 4 spasi</b>.</li><li>Tekan <kbd>Tab</kbd> untuk menjorokkan 4 spasi. Halaman ini <b>tidak menjalankan kode</b>; kamu akan menelusurinya sendiri di bagian 4.</li></ul>",
      yourPseudo: "Pseudocode kamu (bagian 2)", consistency: "Cek konsistensi",
      noPseudo: "(belum ada pseudocode)",
      orderNote: "Bagian {list} belum terisi. Isi dulu sebelum menulis kode: kode yang baik berasal dari rancangan yang jelas.",
      cInPseudo: "di pseudocode", cInCode: "di kode", cNoVars: "Tuliskan variabel di bagian 2, lalu periksa apakah semuanya dipakai di pseudocode dan kode.",
      cInputRead: "Ada <code>input()</code> untuk input", cOutputPrint: "Ada <code>print()</code> untuk output",
      cLines: "{a} baris kode · {b} langkah pseudocode",
      codePh: "# tulis kode Python di sini, satu instruksi per baris",

      s4Title: "Menelusuri Algoritma (<i>Tracing</i>)",
      s4Intro: "Jalankan kode kamu secara manual menggunakan satu kasus uji dengan input normal. Tulis nama setiap variabel di judul kolom, lalu catat nilainya setelah setiap langkah. Apakah output akhir sesuai dengan output yang diharapkan?",
      s4Tips: "<ul><li>Satu baris tabel = <b>satu baris kode yang dijalankan</b>. Tulis nomor barisnya di kolom pertama.</li><li>Tuliskan nilai variabel <b>hanya saat berubah</b>; sel kosong berarti nilainya sama seperti sebelumnya.</li><li>Pada <code>if</code>, tulis hasil kondisinya (mis. <code>70 &gt;= 60 → True</code>) agar terlihat cabang mana yang dijalankan.</li><li>Tentukan <b>output yang diharapkan</b> dengan menghitung sendiri <b>sebelum</b> menelusuri kode.</li></ul>",
      traceFillVars: "Ambil nama variabel dari bagian 2", traceAddCol: "+ Kolom variabel", traceAddRow: "+ Baris",
      tStep: "Langkah / baris", tVar: "Variabel", tOut: "Output", tVarPh: "nama", removeCol: "Hapus kolom", removeRow: "Hapus baris",
      tCase: "Kasus uji yang digunakan", tExpected: "Output yang diharapkan", tActual: "Output hasil penelusuran", tMatch: "Sesuai?",
      phCase: "mis. 70, 50, 90",
      matchSame: "Output penelusuran sama dengan yang diharapkan. Lanjutkan dengan menjalankan kode di Python (bagian 5).",
      matchDiff: "Output belum sama. Cari baris pertama tempat nilai variabel mulai berbeda dari perkiraanmu: di situlah kesalahannya.",
      matchSaysYes: "Kamu memilih “Ya”, tetapi kedua output tidak sama persis. Periksa lagi.",

      s5Title: "Implementasi, Pengujian, dan Refleksi",
      s5Intro: "Isi bagian ini setelah kamu menulis dan menjalankan program Python.",
      q5: [
        ["Apakah kode program kamu berjalan dengan baik?", ""],
        ["Jika ada error, error apa saja yang muncul (sintaks, runtime, logika)?", "Bagaimana cara saya memperbaikinya?"],
        ["Di bagian mana kode saya berbeda dari rancangan, dan mengapa?", ""],
        ["Apa yang akan saya lakukan dengan cara berbeda di lain waktu?", ""]
      ],
      s5Tips: "<ul><li><b>Error sintaks</b>: Python menolak menjalankan kode (mis. lupa titik dua). <b>Error runtime</b>: program berhenti saat berjalan (mis. <code>ValueError</code> karena input bukan angka). <b>Error logika</b>: program berjalan, tetapi hasilnya salah.</li><li>Uji juga dengan <b>input batas</b> (mis. tepat 60) dan <b>input tidak biasa</b>, bukan hanya input normal.</li><li>Refleksi yang baik menyebut <b>hal konkret</b>: “lain kali saya akan menulis kasus uji sebelum kode”, bukan “lain kali lebih teliti”.</li></ul>",

      statusEmpty: "belum diisi", statusPart: "{p}% terisi", statusDone: "✓ lengkap",
      whyTitle: "Kenapa memakai kanvas?",
      why: [
        ["🧭", "Memisahkan berpikir dari mengetik", "Saat merancang dan menulis kode bersamaan, kamu harus memikirkan logika dan sintaks sekaligus. Kanvas memisahkan keduanya, sehingga pikiranmu tidak kelebihan beban."],
        ["🔁", "Urutan seorang pemecah masalah", "Lima bagian kanvas mengikuti langkah Polya: pahami masalah, susun rencana, jalankan rencana, lalu tinjau kembali. Tracing adalah cara memeriksa rencana sebelum komputer melakukannya."],
        ["🧩", "Tempat kembali saat buntu", "Ketika kode tidak berjalan, kembali ke kanvas. Biasanya masalahnya ada pada pemahaman soal (bagian 1) atau rancangan (bagian 2), bukan pada sintaks."]
      ],
      licence: "Lisensi",
      footer: "Kanvas Pemecahan Masalah Pemrograman, versi 1.0, mata kuliah Algoritma dan Pemrograman (BBK1AAB4). © 2026 Muhammad Azani Hasibuan. Teks <a href=\"https://creativecommons.org/licenses/by-sa/4.0/\">CC BY-SA 4.0</a> · kode <a href=\"LICENSE\">MIT</a>.",
      printTitle1: "Kanvas Pemecahan Masalah Pemrograman", printSub: "Analisis dan rancang solusi kamu sebelum menulis kode Python.",
      pQ: "Pertanyaan", pA: "Jawaban", pLine: "Baris ke-", pCode: "Kode", pCodeHead: "Langkah yang saya kerjakan secara manual",
      fileBase: "kanvas"
    },

    en: {
      skip: "Skip to the canvas", siteName: "Programming Canvas",
      navCanvas: "Canvas", navWhy: "Why a canvas?", navPlans: "Programming Plans",
      eyebrow: "problem-solving canvas",
      h1a: "Plan it first.", h1b: "Then write the code.",
      heroIntent: "Experienced programmers don't start by typing code. They <b>understand the problem</b>, decide the <b>input, process and output</b>, then test the plan on paper. This canvas walks you through the same steps, one section at a time.",
      ctaStart: "Start filling in the canvas", ctaExample: "See a worked example",
      heroStats: "Saved automatically <b>in this browser</b> · save as a <b>file</b> or <b>print to PDF</b> to hand in · nothing is sent to a server",
      heroCardTitle: "canvas.<b>order()</b>",
      heroSteps: ["Understand the problem", "Input · process · output", "Write the code by hand", "Trace it", "Test and reflect"],
      heroCardFoot: "# stuck? go back to the canvas",
      export: "Save file", import: "Open file", print: "Print / PDF", reset: "New canvas",
      exportTitle: "Download the canvas as a .json file (you can open it again later)",
      importTitle: "Open a canvas .json file you saved earlier",
      printTitle: "Print the canvas or save it as a PDF",
      resetTitle: "Clear the canvas and start a new problem",
      saved: "✓ Saved in this browser", saving: "Saving…", notSaved: "This browser doesn't allow saving",
      confirmReset: "Clear the whole canvas? Save it as a file first if you still need it.",
      confirmExample: "The example will replace what's on your canvas now. Save it as a file first if you still need it. Continue?",
      importFail: "This isn't a valid canvas file.",
      exampleLoaded: "Example loaded. Read each section, then press “New canvas” to work on your own problem.",
      stageNames: ["Details", "Understand", "I-P-O", "Code", "Trace", "Reflect"],
      s0Title: "Your details and the problem",
      fNama: "Name", fNim: "Student ID", fKelas: "Class", fTanggal: "Date", fJudul: "Problem title", fSoal: "Problem statement",
      phJudul: "e.g. Average of three exam scores", phSoal: "Paste or type the problem statement here, so you can reread it while you plan.",
      tipsLabel: "Hints and examples",

      s1Title: "Understand the Problem",
      s1Intro: "Read the problem at least twice. Then answer each question in your own words, without copying the problem text.",
      readTwice: "I have read the problem at least twice.",
      q1: [
        ["What is this problem asking for?", "Restate it in one or two sentences."],
        ["What information is given?", ""],
        ["What must the program produce?", ""],
        ["What rules, limits or assumptions apply?", "For example value ranges, how much data, units."],
        ["Which words or parts of the problem are unclear?", "What will I ask the lecturer?"]
      ],
      s1Tips: "<ul><li><b>Restate, don't copy.</b> If you can explain the problem in your own words, you understand it.</li><li>Underline the <b>numbers, units and verbs</b> in the problem (count, show, find, repeat). The verbs usually become process steps.</li><li>Think about <b>special cases</b>: what if the input is zero, negative or empty?</li><li>Nothing unclear? Try asking: “how should the output look, and how many decimal places?”</li></ul>",

      s2Title: "Decide the Input, Output and Data",
      s2Intro: "Write down every piece of data the program reads, every result it must show, and the temporary values it needs along the way.",
      ipoInHint: "Write the input variables", ipoOutHint: "Write the output values", ipoProc: "PROCESS",
      ipoProcHint: "Write every step you take, even the ones that look trivial. These steps become your algorithm.",
      tempVars: "Helper variables (temporary values)",
      addVar: "+ Variable", varName: "name", varDesc: "description (e.g. exam score 0–100)", remove: "Remove",
      typeOther: "other",
      pseudoHint: "One step per line. Keywords it recognises: <code>START</code> <code>READ</code> <code>COMPUTE</code> <code>IF … THEN</code> <code>ELSE</code> <code>WHILE</code> <code>FOR</code> <code>DISPLAY</code> <code>END</code>. Use <code>←</code> (or <code>&lt;-</code>) to set a variable.",
      pseudoPh: "START\nREAD ...\n...\nDISPLAY ...\nEND",
      flowFromPseudo: "Build from pseudocode", flowSvg: "Download SVG", flowAdd: "+ Step",
      flowLegend: "When a decision is <b>No</b>, choose the step it goes to. Other steps can <b>jump</b> to a given step (for loops, or to skip a branch).",
      kinds: { start: "Start / End", io: "Input / Output", proc: "Process", dec: "Decision" },
      flowText: "step text", noJump: "↓ next", jumpNo: "No → {n}", jumpTo: "jump → {n}",
      up: "Move up", down: "Move down", yes: "Yes", no: "No",
      flowEmpty: "No steps yet. Add a step or build them from your pseudocode.",
      confirmFlowReplace: "Replace the current flowchart with one built from your pseudocode?",
      pseudoEmpty: "Your pseudocode is empty.",
      s2Tips: "<ul><li><b>Input</b> is the data the program reads (usually with <code>input()</code>). <b>Output</b> is what it shows (usually with <code>print()</code>).</li><li>Give each variable a <b>meaningful name</b> and a <b>data type</b>: <code>int</code> for whole numbers, <code>float</code> for decimals, <code>str</code> for text.</li><li><b>Helper variables</b> hold in-between results, such as <code>total</code> before it is divided into <code>average</code>.</li><li>Write the <b>pseudocode</b> first, then turn it into a <b>flowchart</b> with “Build from pseudocode”. Check: is every input read, and every output shown?</li></ul>",

      s3Title: "Write the Code by Hand",
      s3Intro: "Turn your pseudocode or flowchart into code. One line per instruction. Write it yourself, without running it yet.",
      s3Tips: "<ul><li>Translate <b>one pseudocode step</b> into one or more lines of code. Use the pseudocode beside the editor as your guide.</li><li><code>READ x</code> → <code>x = int(input())</code> or <code>float(input())</code>. <code>DISPLAY x</code> → <code>print(x)</code>. <code>IF … THEN</code> → <code>if …:</code> with its body <b>indented 4 spaces</b>.</li><li>Press <kbd>Tab</kbd> to indent 4 spaces. This page <b>doesn't run code</b>; you'll trace it yourself in section 4.</li></ul>",
      yourPseudo: "Your pseudocode (section 2)", consistency: "Consistency check",
      noPseudo: "(no pseudocode yet)",
      orderNote: "Section {list} is still empty. Fill it in before you write code: good code comes from a clear plan.",
      cInPseudo: "in pseudocode", cInCode: "in code", cNoVars: "List your variables in section 2, then check that each one is used in the pseudocode and the code.",
      cInputRead: "An <code>input()</code> reads the input", cOutputPrint: "A <code>print()</code> shows the output",
      cLines: "{a} lines of code · {b} pseudocode steps",
      codePh: "# write your Python code here, one instruction per line",

      s4Title: "Trace the Algorithm",
      s4Intro: "Run your code by hand with one test case with normal input. Write each variable's name in a column heading, then record its value after every step. Does the final output match the expected output?",
      s4Tips: "<ul><li>One table row = <b>one line of code being run</b>. Write its line number in the first column.</li><li>Write a variable's value <b>only when it changes</b>; an empty cell means it kept its previous value.</li><li>On an <code>if</code>, write what the condition gives (e.g. <code>70 &gt;= 60 → True</code>) so it's clear which branch runs.</li><li>Work out the <b>expected output</b> yourself <b>before</b> you trace the code.</li></ul>",
      traceFillVars: "Use the variable names from section 2", traceAddCol: "+ Variable column", traceAddRow: "+ Row",
      tStep: "Step / line", tVar: "Variable", tOut: "Output", tVarPh: "name", removeCol: "Remove column", removeRow: "Remove row",
      tCase: "Test case used", tExpected: "Expected output", tActual: "Output from the trace", tMatch: "Match?",
      phCase: "e.g. 70, 50, 90",
      matchSame: "The traced output matches the expected output. Next, run the code in Python (section 5).",
      matchDiff: "The outputs don't match yet. Find the first row where a variable's value differs from what you expected: that's where the mistake is.",
      matchSaysYes: "You chose “Yes”, but the two outputs aren't exactly the same. Check again.",

      s5Title: "Implement, Test and Reflect",
      s5Intro: "Fill in this section after you have written and run your Python program.",
      q5: [
        ["Does your program run correctly?", ""],
        ["If there were errors, which ones (syntax, runtime, logic)?", "How did I fix them?"],
        ["Where does my code differ from my plan, and why?", ""],
        ["What will I do differently next time?", ""]
      ],
      s5Tips: "<ul><li><b>Syntax error</b>: Python refuses to run the code (e.g. a missing colon). <b>Runtime error</b>: the program stops while running (e.g. <code>ValueError</code> because the input isn't a number). <b>Logic error</b>: the program runs, but the result is wrong.</li><li>Test with <b>boundary input</b> too (e.g. exactly 60) and <b>unusual input</b>, not only normal input.</li><li>A good reflection names <b>something concrete</b>: “next time I'll write test cases before the code”, not “next time I'll be more careful”.</li></ul>",

      statusEmpty: "empty", statusPart: "{p}% done", statusDone: "✓ complete",
      whyTitle: "Why use a canvas?",
      why: [
        ["🧭", "Thinking apart from typing", "When you design and write code at the same time, you juggle logic and syntax at once. The canvas separates the two, so your working memory isn't overloaded."],
        ["🔁", "A problem solver's order", "The five sections follow Polya's steps: understand the problem, devise a plan, carry it out, look back. Tracing checks the plan before the computer does."],
        ["🧩", "A place to return to when stuck", "When the code won't work, go back to the canvas. The problem is usually in understanding (section 1) or the plan (section 2), not the syntax."]
      ],
      licence: "Licence",
      footer: "Programming Problem-Solving Canvas, version 1.0, for Algorithms and Programming (BBK1AAB4). © 2026 Muhammad Azani Hasibuan. Text <a href=\"https://creativecommons.org/licenses/by-sa/4.0/\">CC BY-SA 4.0</a> · code <a href=\"LICENSE\">MIT</a>.",
      printTitle1: "Programming Problem-Solving Canvas", printSub: "Analyse and design your solution before you write Python code.",
      pQ: "Question", pA: "Answer", pLine: "Line", pCode: "Code", pCodeHead: "The steps I worked out by hand",
      fileBase: "canvas"
    }
  };

  function pick() {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "id" || q === "en") { try { localStorage.setItem("kanvas.lang", q); } catch (e) { /* ignore */ } return q; }
    try { const s = localStorage.getItem("kanvas.lang"); if (s === "id" || s === "en") return s; } catch (e) { /* ignore */ }
    return "id";
  }
  const LANG = pick();
  document.documentElement.lang = LANG;

  function t(key, vars) {
    let v = S[LANG][key];
    if (v === undefined) v = S.id[key];
    if (v === undefined) return key;
    if (typeof v === "string" && vars) v = v.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
    return v;
  }

  function apply(root = document) {
    root.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    root.querySelectorAll("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    root.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    root.querySelectorAll("[data-i18n-title]").forEach((el) => { el.title = t(el.dataset.i18nTitle); });
    root.querySelectorAll(".lang-switch a").forEach((a) => {
      if (a.dataset.lang === LANG) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    document.title = `${t("siteName")} · buatkode`;
  }

  window.I18N = { lang: LANG, t, apply };
})();
