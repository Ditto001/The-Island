const scenes = [
  {
    chapter: 'SIDANG KABINET PERTAMA', title: 'Siapa yang akan Anda lindungi?',
    role: 'Menteri Keuangan', name: 'Lena Arcel',
    question: 'Kas negara hanya cukup untuk satu pilihan besar. Kita bisa menaikkan pajak perusahaan dan membiayai layanan publik, atau memberi insentif industri untuk menyelamatkan pekerjaan.',
    choices: [
      ['Naikkan pajak perusahaan. Prioritaskan sekolah dan rumah sakit.', { support: 8, economy: -5, stability: 4, budget: 20 }],
      ['Berikan insentif industri untuk menyelamatkan pekerjaan.', { support: -2, economy: 9, stability: -2, budget: -10 }],
      ['Gunakan dana cadangan secara terbatas dan cari konsensus.', { support: 3, economy: 2, stability: 5, budget: -5 }]
    ]
  },
  {
    chapter: 'TUNTUTAN RAKYAT', title: 'Aksi buruh meluas',
    role: 'Pemimpin Serikat Pekerja', name: 'Mara Voss',
    question: 'Para buruh menuntut kenaikan upah minimum. Perusahaan mengancam akan berhenti beroperasi jika tuntutan dipenuhi tanpa subsidi.',
    choices: [
      ['Tawarkan pelatihan kerja dan bantuan sementara.', { support: -4, economy: 5, stability: 1, budget: -5 }],
      ['Naikkan upah minimum dan subsidi usaha kecil.', { support: 10, economy: -3, stability: -1, budget: -15 }],
      ['Pertemukan kedua pihak untuk mencapai kesepakatan.', { support: 4, economy: 2, stability: 7, budget: -8 }]
    ]
  },
  {
    chapter: 'KRISIS LISTRIK', title: 'Pulau dalam gelap',
    role: 'Menteri Energi', name: 'Dario Sen',
    question: 'Rumah sakit dan pelabuhan kekurangan listrik. Batu bara murah tetapi menambah polusi; proyek energi bersih perlu waktu dan biaya.',
    choices: [
      ['Pilih batu bara agar listrik cepat tersedia.', { support: -5, economy: 8, stability: 6, budget: -12 }],
      ['Percepat proyek energi surya dengan pinjaman.', { support: 7, economy: -2, stability: -3, budget: -22 }],
      ['Atur distribusi darurat dan wajibkan penghematan.', { support: 2, economy: -1, stability: 5, budget: -4 }]
    ]
  },
  {
    chapter: 'DIPLOMASI', title: 'Investasi atau kedaulatan?',
    role: 'Duta Besar Utara', name: 'Inez Calder',
    question: 'Negara tetangga menawarkan investasi besar dengan syarat membuka jalur militer. Menolak bisa mengisolasi Pulau secara ekonomi.',
    choices: [
      ['Terima investasi dengan kehadiran militer terbatas.', { support: -6, economy: 12, budget: 20, stability: -4 }],
      ['Tolak kesepakatan demi kedaulatan.', { support: 8, economy: -7, budget: -5, stability: -2 }],
      ['Tawar ulang: investasi tanpa pangkalan militer.', { support: 3, economy: 4, budget: 8, stability: 3 }]
    ]
  },
  {
    chapter: 'MINGGU PEMILU', title: 'Kepercayaan terakhir',
    role: 'Penasihat Politik', name: 'Oskar Vale',
    question: 'Masa jabatan pertama akan dinilai minggu ini. Keputusan terakhir harus menentukan warisan dan masa depan pemerintahan Anda.',
    choices: [
      ['Luncurkan reformasi dan buka pengawasan publik.', { support: 10, economy: -4, stability: 8, budget: -12 }],
      ['Utamakan stabilitas ekonomi dalam jangka pendek.', { support: -4, economy: 9, stability: 2, budget: -8 }],
      ['Berikan bantuan darurat kepada seluruh warga.', { support: 12, economy: -2, stability: 5, budget: -20 }]
    ]
  }
];

const initialStats = { support: 52, economy: 48, stability: 55, budget: 100 };
let stats = { ...initialStats };
let sceneIndex = 0;
const byId = (id) => document.getElementById(id);
const report = byId('report');

function renderStats() {
  for (const key of ['support', 'economy', 'stability']) {
    stats[key] = Math.max(0, Math.min(100, stats[key]));
    byId(key).textContent = `${stats[key]}%`;
    byId(`${key}Meter`).value = stats[key];
  }
  byId('budget').textContent = stats.budget;
}

function renderScene() {
  const scene = scenes[sceneIndex];
  byId('chapter').textContent = scene.chapter;
  byId('title').textContent = scene.title;
  byId('role').textContent = scene.role;
  byId('name').textContent = scene.name;
  byId('question').textContent = scene.question;
  byId('week').textContent = sceneIndex + 1;
  byId('progress').style.width = `${((sceneIndex + 1) / scenes.length) * 100}%`;

  const choices = byId('choices');
  choices.replaceChildren();
  scene.choices.forEach(([text, effects], index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'choice';
    button.textContent = `${String.fromCharCode(65 + index)}. ${text}`;
    button.addEventListener('click', () => makeDecision(text, effects), { once: true });
    choices.append(button);
  });
  renderStats();
}

function makeDecision(text, effects) {
  for (const [key, amount] of Object.entries(effects)) stats[key] += amount;
  renderStats();
  const critical = ['support', 'economy', 'stability'].filter((key) => stats[key] < 25);
  byId('reportTitle').textContent = critical.length ? 'Pemerintahan dalam bahaya' : 'Keputusan dicatat';
  byId('reportText').textContent = `${text}\n\n${critical.length
    ? `Indikator kritis: ${critical.join(', ')}. Institusi mulai menuntut jawaban.`
    : 'Kabinet mencatat dampaknya untuk sidang berikutnya.'}`;
  byId('continue').textContent = 'Lanjutkan';
  report.showModal();
}

function finishGame() {
  const average = (stats.support + stats.economy + stats.stability) / 3;
  let title;
  let message;
  if (stats.support < 25 || stats.stability < 20) {
    title = 'Pemerintahan Jatuh';
    message = 'Kepercayaan dan stabilitas runtuh. Masa jabatan Anda berakhir dalam krisis.';
  } else if (stats.budget < 0) {
    title = 'Negara Terjerat Utang';
    message = 'Kas negara defisit. Pemerintah harus menegosiasikan bantuan luar negeri.';
  } else if (average >= 65) {
    title = 'Warisan Terjaga';
    message = 'Pulau bertahan dengan dukungan dan institusi yang kuat.';
  } else {
    title = 'Pergulatan Berlanjut';
    message = 'Pulau bertahan, tetapi banyak janji masih menunggu penyelesaian.';
  }
  byId('reportTitle').textContent = title;
  byId('reportText').textContent = `${message}\n\nDukungan ${stats.support}% · Ekonomi ${stats.economy}% · Stabilitas ${stats.stability}% · Kas ${stats.budget} jt.`;
  const continueButton = byId('continue');
  continueButton.textContent = 'Main lagi';
  continueButton.onclick = () => window.location.reload();
  report.showModal();
}

byId('continue').addEventListener('click', () => {
  report.close();
  if (sceneIndex < scenes.length - 1) {
    sceneIndex += 1;
    renderScene();
  } else {
    finishGame();
  }
});
byId('restart').addEventListener('click', () => window.location.reload());
renderScene();
