const DB_KEY = "simpeg_klinik_indonesia_sehat_no_edit_del_v2";
const AUTH_SESSION_KEY = "simpeg_klinik_auth_session_v1";

// Daftar akun pengguna yang diizinkan masuk
const USERS_DB = [
  { username: "admin", password: "password_admin", nama: "Admin HRD", role: "Administrator" },
  { username: "pimpinan", password: "password_pimpinan", nama: "dr. Hendra Wijaya", role: "Pimpinan Klinik" },
  { username: "staf", password: "password_staf", nama: "Staf Kepegawaian", role: "Operator" }
];

const profilPembuat = {
  nama: "Odi Kase",
  role: "Pengembang Sistem Informasi Kepegawaian (SIMPEG)",
  kampus: "Universitas Citra Bangsa • S1 Teknologi Informasi",
  lokasi: "Kota Kupang, Nusa Tenggara Timur"
};

// Generator 80 Data Pegawai Klinik Indonesia Sehat
function generate80Pegawai() {
  const dataAwal = [
    {
      id: 1,
      noStr: "STR-3111100126001",
      nama: "dr. Hendra Wijaya",
      profesi: "Dokter Umum",
      unit: "Poli Umum & IGD",
      shift: "Pagi (07.00 - 14.00)",
      status: "Aktif",
      gajiPokok: 6500000,
      tunjangan: 2500000,
      hp: "081234560001",
      tglMasuk: "2023-03-10"
    },
    {
      id: 2,
      noStr: "STR-140152126002",
      nama: "Ns. Rini Marlina, S.Kep",
      profesi: "Perawat",
      unit: "Poli Umum & IGD",
      shift: "Pagi (07.00 - 14.00)",
      status: "Aktif",
      gajiPokok: 3800000,
      tunjangan: 1200000,
      hp: "081234560002",
      tglMasuk: "2022-08-01"
    },
    {
      id: 3,
      noStr: "STR-150252126003",
      nama: "Dewi Lestari, A.Md.Keb",
      profesi: "Bidan",
      unit: "Poli KIA & Kebidanan",
      shift: "Siang (14.00 - 21.00)",
      status: "Cuti",
      gajiPokok: 3600000,
      tunjangan: 1000000,
      hp: "081234560003",
      tglMasuk: "2023-06-20"
    }
  ];

  const namaDepan = [
    "Aditya", "Bagas", "Citra", "Dian", "Eka", "Fajar", "Gita", "Hadi",
    "Indah", "Joko", "Kartika", "Lukman", "Maya", "Nanda", "Oktavia", "Putra",
    "Qori", "Rina", "Surya", "Tari", "Umar", "Vina", "Wahyu", "Yulia", "Zainal",
    "Agus", "Bella", "Candra", "Desi", "Erik", "Fitri", "Galih", "Hana", "Irfan",
    "Julia", "Kurniawan", "Laras", "Melati", "Nugroho", "Putri", "Rama", "Sari",
    "Taufik", "Utami", "Vicky", "Wulan", "Yusuf", "Zahra", "Arif", "Ratna"
  ];

  const namaBelakang = [
    "Pratama", "Saputra", "Wulandari", "Kusuma", "Santoso", "Permata", "Nugraha",
    "Rahmawati", "Setiawan", "Anggraini", "Hidayat", "Puspita", "Wibowo", "Maharani",
    "Kurnia", "Firmansyah", "Lestari", "Susanto", "Handayani", "Maulana", "Safitri",
    "Ramadhan", "Kartini", "Gunawan", "Oktaviani", "Suryadi", "Melinda", "Halim",
    "Purnama", "Yulianti", "Syahputra", "Novitasari", "Hermawan", "Ayu", "Hakim"
  ];

  const konfigurasiProfesi = [
    { profesi: "Dokter Umum", unit: "Poli Umum & IGD", prefix: "dr. ", suffix: "", gaji: 6500000, tunj: 2500000 },
    { profesi: "Dokter Gigi", unit: "Poli Gigi", prefix: "drg. ", suffix: "", gaji: 6200000, tunj: 2200000 },
    { profesi: "Perawat", unit: "Poli Umum & IGD", prefix: "Ns. ", suffix: ", S.Kep", gaji: 3800000, tunj: 1200000 },
    { profesi: "Bidan", unit: "Poli KIA & Kebidanan", prefix: "", suffix: ", A.Md.Keb", gaji: 3600000, tunj: 1000000 },
    { profesi: "Apoteker", unit: "Instalasi Farmasi", prefix: "apt. ", suffix: ", S.Farm", gaji: 4500000, tunj: 1500000 },
    { profesi: "Administrasi", unit: "Pendaftaran & Kasir", prefix: "", suffix: ", S.E", gaji: 3200000, tunj: 800000 }
  ];

  const daftarShift = [
    "Pagi (07.00 - 14.00)",
    "Siang (14.00 - 21.00)",
    "Malam (21.00 - 07.00)"
  ];

  const hasil = [...dataAwal];

  for (let i = 4; i <= 80; i++) {
    const cfg = konfigurasiProfesi[(i - 4) % konfigurasiProfesi.length];
    const depan = namaDepan[(i * 3) % namaDepan.length];
    const belakang = namaBelakang[(i * 7) % namaBelakang.length];
    const namaLengkap = `${cfg.prefix}${depan} ${belakang}${cfg.suffix}`;

    const urut = String(i).padStart(4, "0");
    const tahun = 2021 + (i % 5);
    const bulan = String((i % 12) + 1).padStart(2, "0");
    const hari = String((i % 27) + 1).padStart(2, "0");

    let status = "Aktif";
    if (i % 19 === 0) status = "Cuti";
    else if (i % 29 === 0) status = "Non-Aktif";

    hasil.push({
      id: i,
      noStr: `STR-311110012${urut}`,
      nama: namaLengkap,
      profesi: cfg.profesi,
      unit: cfg.unit,
      shift: daftarShift[i % daftarShift.length],
      status: status,
      gajiPokok: cfg.gaji,
      tunjangan: cfg.tunj,
      hp: `08123456${urut}`,
      tglMasuk: `${tahun}-${bulan}-${hari}`
    });
  }

  return hasil;
}

const defaultState = {
  potonganGaji: 150000,
  pegawai: generate80Pegawai(),
  kehadiran: [
    { id: 1, tanggal: "2026-11-28", pegawaiId: 1, status: "Hadir", catatan: "Shift pagi IGD" },
    { id: 2, tanggal: "2026-11-28", pegawaiId: 2, status: "Hadir", catatan: "Triage & rawat luka" }
  ],
  cuti: [
    {
      id: 1,
      pegawaiId: 3,
      jenis: "Cuti Tahunan",
      mulai: "2026-11-26",
      selesai: "2026-11-30",
      alasan: "Keperluan keluarga",
      status: "Disetujui"
    }
  ],
  jadwal: [
    { id: 1, hari: "Senin", pegawaiId: 1, shift: "Pagi (07.00 - 14.00)", area: "Poli Umum" },
    { id: 2, hari: "Senin", pegawaiId: 2, shift: "Pagi (07.00 - 14.00)", area: "IGD & Rawat Jalan" }
  ],
  riwayat: [
    { id: 1, pegawaiId: 1, jabatan: "Dokter Pelaksana", unit: "Poli Umum & IGD", tahun: "2023 - Sekarang" },
    { id: 2, pegawaiId: 2, jabatan: "Perawat Klinis II", unit: "Poli Umum & IGD", tahun: "2022 - Sekarang" }
  ],
  pengumuman: [
    {
      id: 1,
      judul: "Update Jadwal Shift Akhir Tahun",
      kategori: "Jadwal",
      isi: "Mohon seluruh tenaga medis dan staf memeriksa pembagian shift pada menu Jadwal Kerja.",
      tanggal: "28 Nov 2026"
    },
    {
      id: 2,
      judul: "Kelengkapan Dokumen STR / SIP",
      kategori: "Penting",
      isi: "Pastikan nomor STR/SIP pada Data Pegawai selalu diperbarui sebelum masa berlaku berakhir.",
      tanggal: "25 Nov 2026"
    }
  ]
};

let state = JSON.parse(localStorage.getItem(DB_KEY)) || structuredClone(defaultState);

/* --- LOGIKA AUTENTIKASI (LOGIN & LOGOUT) --- */
const loginScreen = document.getElementById("loginScreen");
const appShell = document.getElementById("appShell");
const formLogin = document.getElementById("formLogin");
const loginError = document.getElementById("loginError");
const userBadge = document.getElementById("userBadge");

function cekSesiLogin() {
  const savedUser = JSON.parse(sessionStorage.getItem(AUTH_SESSION_KEY));
  if (savedUser) {
    loginScreen.classList.add("hidden");
    appShell.classList.remove("hidden");
    userBadge.textContent = `${savedUser.nama} (${savedUser.role})`;
    renderAll();
  } else {
    appShell.classList.add("hidden");
    loginScreen.classList.remove("hidden");
  }
}

document.getElementById("btnIsiDemoLogin").addEventListener("click", () => {
  document.getElementById("loginUsername").value = "admin";
  document.getElementById("loginPassword").value = "password_admin";
  loginError.classList.add("hidden");
});

formLogin.addEventListener("submit", (e) => {
  e.preventDefault();
  const uname = document.getElementById("loginUsername").value.trim().toLowerCase();
  const pass = document.getElementById("loginPassword").value;

  const found = USERS_DB.find((u) => u.username === uname && u.password === pass);
  if (!found) {
    loginError.classList.remove("hidden");
    return;
  }

  loginError.classList.add("hidden");
  sessionStorage.setItem(
    AUTH_SESSION_KEY,
    JSON.stringify({ username: found.username, nama: found.nama, role: found.role })
  );
  formLogin.reset();
  cekSesiLogin();
});

document.getElementById("btnLogout").addEventListener("click", () => {
  if (!confirm("Yakin ingin keluar dari sistem SIMPEG?")) return;
  sessionStorage.removeItem(AUTH_SESSION_KEY);
  cekSesiLogin();
});

/* --- LOGIKA UTAMA APLIKASI --- */
const pageMeta = {
  dashboard: ["Dashboard", "Ringkasan Operasional Klinik Indonesia Sehat"],
  pegawai: ["Data Pegawai", "Registrasi, Daftar Pegawai & Cetak Dokumen"],
  kehadiran: ["Rekap Kehadiran", "Pencatatan Absensi Harian Pegawai"],
  cuti: ["Pengajuan Cuti", "Manajemen & Persetujuan Cuti Pegawai"],
  penggajian: ["Penggajian", "Perhitungan & Rekap Gaji Bulanan"],
  jadwal: ["Jadwal Kerja", "Pengaturan Shift Tenaga Medis & Staf"],
  riwayat: ["Riwayat Jabatan", "Catatan Jabatan & Mutasi Unit"],
  pengumuman: ["Pengumuman", "Informasi Internal Klinik Indonesia Sehat"],
  profil: ["Profil Pembuat", "Informasi Pengembang Sistem"]
};

function saveState() {
  localStorage.setItem(DB_KEY, JSON.stringify(state));
}

function formatTanggalCetak() {
  return new Date().toLocaleString("id-ID", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function rupiah(n) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(Number(n) || 0);
}

function namaPegawai(id) {
  const p = state.pegawai.find((x) => x.id === Number(id));
  return p ? p.nama : "Pegawai";
}

function unitPegawai(id) {
  const p = state.pegawai.find((x) => x.id === Number(id));
  return p ? p.unit : "-";
}

function profesiPegawai(id) {
  const p = state.pegawai.find((x) => x.id === Number(id));
  return p ? p.profesi : "-";
}

function isiSelectPegawai() {
  const selects = ["kPegawaiId", "cPegawaiId", "jPegawaiId", "rPegawaiId"];
  selects.forEach((selId) => {
    const el = document.getElementById(selId);
    if (!el) return;
    const prev = el.value;
    el.innerHTML = state.pegawai
      .map((p) => `<option value="${p.id}">${p.nama} (${p.profesi})</option>`)
      .join("");
    if (prev) el.value = prev;
  });
}

function renderAll() {
  isiSelectPegawai();
  renderDashboard();
  renderPegawai();
  renderKehadiran();
  renderCuti();
  renderPenggajian();
  renderJadwal();
  renderRiwayat();
  renderPengumuman();
  renderProfil();
}

const sidebar = document.getElementById("sidebar");
document.getElementById("btnToggleSidebar").addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

document.querySelectorAll(".nav-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    const page = btn.dataset.page;
    document.querySelectorAll(".nav-item").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    document.querySelectorAll(".page").forEach((sec) => sec.classList.remove("active"));
    document.getElementById(`page-${page}`).classList.add("active");

    const [title, sub] = pageMeta[page] || ["SIMPEG", ""];
    document.getElementById("pageTitle").textContent = title;
    document.getElementById("pageSubtitle").textContent = sub;
    sidebar.classList.remove("open");
  });
});

function renderDashboard() {
  document.getElementById("dashTotalPegawai").textContent = state.pegawai.length;
  const hadirCount = state.kehadiran.filter((k) => k.status === "Hadir").length;
  document.getElementById("dashHadir").textContent = hadirCount;
  const cutiCount = state.pegawai.filter((p) => p.status === "Cuti").length;
  document.getElementById("dashCuti").textContent = cutiCount;

  const pot = Number(state.potonganGaji) || 0;
  const totalGaji = state.pegawai.reduce(
    (sum, p) => sum + Math.max(0, (Number(p.gajiPokok) || 0) + (Number(p.tunjangan) || 0) - pot),
    0
  );
  document.getElementById("dashGaji").textContent = rupiah(totalGaji);

  const mapProfesi = {};
  state.pegawai.forEach((p) => {
    mapProfesi[p.profesi] = (mapProfesi[p.profesi] || 0) + 1;
  });

  document.getElementById("dashProfesiList").innerHTML =
    Object.entries(mapProfesi)
      .map(
        ([prof, jml]) =>
          `<div class="summary-row"><strong>${prof}</strong>: ${jml} orang</div>`
      )
      .join("") || `<p class="hint">Belum ada data pegawai.</p>`;

  document.getElementById("dashPengumumanList").innerHTML =
    state.pengumuman
      .slice(0, 3)
      .map(
        (m) => `
      <div class="announce-box">
        <strong>[${m.kategori}] ${m.judul}</strong>
        <p>${m.isi}</p>
        <small>${m.tanggal}</small>
      </div>`
      )
      .join("") || `<p class="hint">Belum ada pengumuman.</p>`;
}

const formPegawai = document.getElementById("formPegawai");
const cariPegawai = document.getElementById("cariPegawai");
const filterProfesiPegawai = document.getElementById("filterProfesiPegawai");

function getFilteredPegawai() {
  const q = cariPegawai.value.trim().toLowerCase();
  const prof = filterProfesiPegawai.value;
  return state.pegawai.filter((p) => {
    const matchQ =
      p.nama.toLowerCase().includes(q) ||
      p.noStr.toLowerCase().includes(q) ||
      p.unit.toLowerCase().includes(q);
    const matchP = prof === "ALL" || p.profesi === prof;
    return matchQ && matchP;
  });
}

function renderPegawai() {
  const list = getFilteredPegawai();
  const tbody = document.getElementById("tabelPegawaiBody");
  tbody.innerHTML = "";

  list.forEach((p) => {
    const badgeClass =
      p.status === "Cuti" ? "badge-warn" : p.status === "Non-Aktif" ? "badge-bad" : "badge-ok";
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${p.noStr}</strong></td>
      <td>${p.nama}</td>
      <td>${p.profesi}</td>
      <td>${p.unit}</td>
      <td>${p.shift}</td>
      <td>${p.hp}</td>
      <td><span class="badge ${badgeClass}">${p.status}</span></td>
      <td class="no-print">
        <button class="btn-sm btn-print-row" onclick="cetakFormPegawaiById(${p.id})">Cetak Form</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function isiFormPegawai(p) {
  document.getElementById("pNoStr").value = p.noStr || "";
  document.getElementById("pNama").value = p.nama || "";
  document.getElementById("pProfesi").value = p.profesi || "";
  document.getElementById("pUnit").value = p.unit || "";
  document.getElementById("pShift").value = p.shift || "Pagi (07.00 - 14.00)";
  document.getElementById("pStatus").value = p.status || "Aktif";
  document.getElementById("pGajiPokok").value = p.gajiPokok ?? 3500000;
  document.getElementById("pTunjangan").value = p.tunjangan ?? 1000000;
  document.getElementById("pHp").value = p.hp || "";
  document.getElementById("pTglMasuk").value = p.tglMasuk || "";
}

formPegawai.addEventListener("submit", (e) => {
  e.preventDefault();
  const payload = {
    noStr: document.getElementById("pNoStr").value.trim(),
    nama: document.getElementById("pNama").value.trim(),
    profesi: document.getElementById("pProfesi").value,
    unit: document.getElementById("pUnit").value,
    shift: document.getElementById("pShift").value,
    status: document.getElementById("pStatus").value,
    gajiPokok: Number(document.getElementById("pGajiPokok").value) || 0,
    tunjangan: Number(document.getElementById("pTunjangan").value) || 0,
    hp: document.getElementById("pHp").value.trim(),
    tglMasuk: document.getElementById("pTglMasuk").value
  };

  state.pegawai.push({ id: Date.now(), ...payload });
  saveState();
  formPegawai.reset();
  renderAll();
});

cariPegawai.addEventListener("input", renderPegawai);
filterProfesiPegawai.addEventListener("change", renderPegawai);

function jalankanCetak(modeClass = "") {
  const tglCetak = formatTanggalCetak();
  const aktifBtn = document.querySelector(".nav-item.active");
  const namaMenu = aktifBtn ? aktifBtn.textContent.trim() : "Laporan";

  document.getElementById("printGlobalJudul").textContent =
    `REKAP ${namaMenu.toUpperCase()} — KLINIK INDONESIA SEHAT`;
  document.getElementById("metaCetakGlobal").textContent = `Tanggal Cetak: ${tglCetak}`;

  if (modeClass) document.body.classList.add(modeClass);
  window.print();
  setTimeout(() => {
    if (modeClass) document.body.classList.remove(modeClass);
  }, 250);
}

function cetakFormRegistrasi() {
  const tglCetak = formatTanggalCetak();
  const namaVal = document.getElementById("pNama").value.trim() || "________________________";
  document.getElementById("sigNamaReg").textContent = `( ${namaVal} )`;
  document.getElementById("metaCetakReg").textContent = `Tanggal Cetak: ${tglCetak}`;
  jalankanCetak("print-reg");
}

function cetakFormPegawaiById(id) {
  const p = state.pegawai.find((x) => x.id === id);
  if (!p) return;
  isiFormPegawai(p);
  cetakFormRegistrasi();
}

function cetakDaftarPegawai() {
  const tglCetak = formatTanggalCetak();
  const list = getFilteredPegawai();
  document.getElementById("metaCetakDaftar").textContent =
    `Total: ${list.length} pegawai | Tanggal Cetak: ${tglCetak}`;
  jalankanCetak("print-daftar");
}

document.getElementById("btnCetakFormReg").addEventListener("click", cetakFormRegistrasi);
document.getElementById("btnCetakDaftarPegawai").addEventListener("click", cetakDaftarPegawai);
document.getElementById("btnCetakHalaman").addEventListener("click", () => jalankanCetak(""));

document.getElementById("btnExportCsvPegawai").addEventListener("click", () => {
  const list = getFilteredPegawai();
  const header = ["No STR/ID", "Nama", "Profesi", "Unit", "Shift", "Status", "Gaji Pokok", "Tunjangan", "HP"];
  const rows = list.map((p) => [
    `"${p.noStr}"`, `"${p.nama}"`, `"${p.profesi}"`, `"${p.unit}"`,
    `"${p.shift}"`, `"${p.status}"`, p.gajiPokok, p.tunjangan, `"${p.hp}"`
  ]);
  const csv = "data:text/csv;charset=utf-8," + [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const a = document.createElement("a");
  a.href = encodeURI(csv);
  a.download = "daftar_pegawai_klinik_indonesia_sehat.csv";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
});

document.getElementById("kTanggal").valueAsDate = new Date();

document.getElementById("formKehadiran").addEventListener("submit", (e) => {
  e.preventDefault();
  state.kehadiran.unshift({
    id: Date.now(),
    tanggal: document.getElementById("kTanggal").value,
    pegawaiId: Number(document.getElementById("kPegawaiId").value),
    status: document.getElementById("kStatus").value,
    catatan: document.getElementById("kKet").value.trim()
  });
  saveState();
  renderAll();
  document.getElementById("kKet").value = "";
});

function renderKehadiran() {
  const tbody = document.getElementById("tabelKehadiranBody");
  tbody.innerHTML = state.kehadiran
    .map(
      (k) => `
    <tr>
      <td>${k.tanggal}</td>
      <td>${namaPegawai(k.pegawaiId)}</td>
      <td>${unitPegawai(k.pegawaiId)}</td>
      <td><span class="badge ${k.status === "Hadir" ? "badge-ok" : "badge-warn"}">${k.status}</span></td>
      <td>${k.catatan || "-"}</td>
    </tr>`
    )
    .join("");
}

document.getElementById("formCuti").addEventListener("submit", (e) => {
  e.preventDefault();
  state.cuti.unshift({
    id: Date.now(),
    pegawaiId: Number(document.getElementById("cPegawaiId").value),
    jenis: document.getElementById("cJenis").value,
    mulai: document.getElementById("cMulai").value,
    selesai: document.getElementById("cSelesai").value,
    alasan: document.getElementById("cAlasan").value.trim(),
    status: "Menunggu"
  });
  saveState();
  renderAll();
  e.target.reset();
});

function setStatusCuti(id, keputusan) {
  const c = state.cuti.find((x) => x.id === id);
  if (!c) return;
  c.status = keputusan;

  const p = state.pegawai.find((x) => x.id === c.pegawaiId);
  if (p) {
    p.status = keputusan === "Disetujui" ? "Cuti" : "Aktif";
  }
  saveState();
  renderAll();
}

function renderCuti() {
  const tbody = document.getElementById("tabelCutiBody");
  tbody.innerHTML = state.cuti
    .map((c) => {
      const cls = c.status === "Disetujui" ? "badge-ok" : c.status === "Ditolak" ? "badge-bad" : "badge-warn";
      return `
      <tr>
        <td>${namaPegawai(c.pegawaiId)}</td>
        <td>${c.jenis}</td>
        <td>${c.mulai} s/d ${c.selesai}</td>
        <td>${c.alasan}</td>
        <td><span class="badge ${cls}">${c.status}</span></td>
        <td class="no-print">
          <button class="btn-sm btn-ok" onclick="setStatusCuti(${c.id}, 'Disetujui')">Setujui</button>
          <button class="btn-sm btn-rej" onclick="setStatusCuti(${c.id}, 'Ditolak')">Tolak</button>
        </td>
      </tr>`;
    })
    .join("");
}

document.getElementById("gPotonganDefault").value = state.potonganGaji ?? 150000;

document.getElementById("btnHitungUlangGaji").addEventListener("click", () => {
  state.potonganGaji = Number(document.getElementById("gPotonganDefault").value) || 0;
  saveState();
  renderAll();
});

document.getElementById("btnCetakGaji").addEventListener("click", () => jalankanCetak(""));

function renderPenggajian() {
  const pot = Number(state.potonganGaji) || 0;
  const tbody = document.getElementById("tabelGajiBody");
  tbody.innerHTML = state.pegawai
    .map((p) => {
      const pokok = Number(p.gajiPokok) || 0;
      const tunj = Number(p.tunjangan) || 0;
      const bersih = Math.max(0, pokok + tunj - pot);
      return `
      <tr>
        <td>${p.nama}</td>
        <td>${p.profesi}</td>
        <td>${rupiah(pokok)}</td>
        <td>${rupiah(tunj)}</td>
        <td>${rupiah(pot)}</td>
        <td><strong>${rupiah(bersih)}</strong></td>
      </tr>`;
    })
    .join("");
}

document.getElementById("formJadwal").addEventListener("submit", (e) => {
  e.preventDefault();
  state.jadwal.push({
    id: Date.now(),
    hari: document.getElementById("jHari").value,
    pegawaiId: Number(document.getElementById("jPegawaiId").value),
    shift: document.getElementById("jShift").value,
    area: document.getElementById("jArea").value.trim()
  });
  saveState();
  renderAll();
  document.getElementById("jArea").value = "";
});

function renderJadwal() {
  document.getElementById("tabelJadwalBody").innerHTML = state.jadwal
    .map(
      (j) => `
    <tr>
      <td>${j.hari}</td>
      <td>${namaPegawai(j.pegawaiId)}</td>
      <td>${profesiPegawai(j.pegawaiId)}</td>
      <td>${j.shift}</td>
      <td>${j.area}</td>
    </tr>`
    )
    .join("");
}

document.getElementById("formRiwayat").addEventListener("submit", (e) => {
  e.preventDefault();
  state.riwayat.unshift({
    id: Date.now(),
    pegawaiId: Number(document.getElementById("rPegawaiId").value),
    jabatan: document.getElementById("rJabatan").value.trim(),
    unit: document.getElementById("rUnit").value.trim(),
    tahun: document.getElementById("rTahun").value.trim()
  });
  saveState();
  renderAll();
  e.target.reset();
});

function renderRiwayat() {
  document.getElementById("tabelRiwayatBody").innerHTML = state.riwayat
    .map(
      (r) => `
    <tr>
      <td>${namaPegawai(r.pegawaiId)}</td>
      <td>${r.jabatan}</td>
      <td>${r.unit}</td>
      <td>${r.tahun}</td>
    </tr>`
    )
    .join("");
}

document.getElementById("formPengumuman").addEventListener("submit", (e) => {
  e.preventDefault();
  state.pengumuman.unshift({
    id: Date.now(),
    judul: document.getElementById("mJudul").value.trim(),
    kategori: document.getElementById("mKategori").value,
    isi: document.getElementById("mIsi").value.trim(),
    tanggal: new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" })
  });
  saveState();
  renderAll();
  e.target.reset();
});

function renderPengumuman() {
  document.getElementById("daftarPengumumanFull").innerHTML = state.pengumuman
    .map(
      (m) => `
    <div class="announce-box">
      <span class="badge">${m.kategori}</span>
      <strong style="margin-left:0.35rem">${m.judul}</strong>
      <p style="margin-top:0.3rem">${m.isi}</p>
      <small>Dipublikasikan: ${m.tanggal}</small>
    </div>`
    )
    .join("");
}

function renderProfil() {
  document.getElementById("profNama").textContent = profilPembuat.nama;
  document.getElementById("profRole").textContent = profilPembuat.role;
  document.getElementById("profKampus").textContent = profilPembuat.kampus;
  document.getElementById("profLokasi").textContent = profilPembuat.lokasi;
}

document.getElementById("btnResetSemua").addEventListener("click", () => {
  if (!confirm("Kembalikan seluruh data SIMPEG ke data awal demo?")) return;
  state = structuredClone(defaultState);
  saveState();
  renderAll();
});

// Jalankan pengecekan sesi saat halaman dimuat
cekSesiLogin();