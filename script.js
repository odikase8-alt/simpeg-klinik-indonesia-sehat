const STORAGE_KEYS = {
  SESSION: "simpeg_kis_session_v80",
  DATA: "simpeg_kis_data_v80"
};

const USERS_DB = [
  { username: "admin", password: "123", name: "Admin HRD", role: "Administrator" },
  { username: "pimpinan", password: "123", name: "dr. Hendra Wijaya", role: "Pimpinan Klinik" },
  { username: "staf", password: "123", name: "Odi Kase", role: "Staf Pegawai" }
];

const DEFAULT_FOTO_PROFIL = "foto-profil.jpg";

const NAMA_DEPAN = [
  "Odi", "Maria", "Rina", "Budi", "Siti", "Agus", "Dewi", "Yohanes", "Tri", "Rizky",
  "Putri", "Dian", "Hendra", "Lestari", "Fajar", "Nadia", "Antonius", "Yuliana", "Andi", "Melati",
  "Kurniawan", "Vina", "Samuel", "Ayu", "Wahyu", "Febri", "Tania", "Bagas", "Clarissa", "Immanuel",
  "Sari", "Dimas", "Ratna", "Eko", "Indah", "Rian", "Novita", "Gideon", "Mega", "Arif"
];

const NAMA_BELAKANG = [
  "Kase", "Natalia", "Wulandari", "Santoso", "Rahmawati", "Pratama", "Lestari", "Dethan",
  "Wijaya", "Saputra", "Anggraini", "Puspitasari", "Hidayat", "Maharani", "Kurnia", "Sihaloho",
  "Nugroho", "Tampubolon", "Bara", "Liem"
];

const JABATAN_POOL = [
  { jabatan: "Dokter Umum", unit: "Poliklinik Umum & Rawat Jalan", pokok: 7500000, tunjangan: 2500000, shift: "08:00 - 14:00 WITA" },
  { jabatan: "Perawat", unit: "Ruang Tindakan & IGD Klinik", pokok: 4200000, tunjangan: 1100000, shift: "07:30 - 14:30 WITA" },
  { jabatan: "Apoteker", unit: "Instalasi Farmasi Klinik", pokok: 5400000, tunjangan: 1500000, shift: "08:00 - 15:00 WITA" },
  { jabatan: "Analis Laboratorium", unit: "Laboratorium Medis Klinik", pokok: 4600000, tunjangan: 1200000, shift: "07:30 - 14:30 WITA" },
  { jabatan: "Admin HRD", unit: "Administrasi & SIMPEG", pokok: 4500000, tunjangan: 1350000, shift: "08:00 - 15:00 WITA" },
  { jabatan: "Kepala Klinik", unit: "Manajemen Utama Klinik", pokok: 9000000, tunjangan: 3500000, shift: "08:30 - 15:30 WITA" }
];

const ALAMAT_POOL = [
  "Jl. Timor Raya No. 28, Kota Kupang, NTT",
  "Jl. El Tari No. 15, Oebobo, Kota Kupang, NTT",
  "Jl. Frans Seda No. 40, Kelapa Lima, Kota Kupang, NTT",
  "Jl. W.J. Lalamentik No. 82, Oebufu, Kota Kupang, NTT",
  "Jl. Piet A. Tallo No. 19, Maulafa, Kota Kupang, NTT",
  "Jl. Jenderal Sudirman No. 54, Alak, Kota Kupang, NTT"
];

function capitalizeWords(str) {
  return str
    .split(" ")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function generate80Pegawai() {
  const daftar = [];

  for (let i = 1; i <= 80; i++) {
    const numStr = String(i).padStart(3, "0");
    const id = `PGW-${numStr}`;
    const nip = `537104120598${String(1000 + i)}`;

    let nama = "";
    let prof = JABATAN_POOL[(i - 1) % JABATAN_POOL.length];
    let alamat = ALAMAT_POOL[(i - 1) % ALAMAT_POOL.length];
    let kehadiran = `${92 + (i % 8)}%`;
    let status = i % 16 === 0 ? "Cuti" : i % 29 === 0 ? "Nonaktif" : "Aktif";

    if (i === 1) {
      nama = "Odi Kase";
      prof = JABATAN_POOL[4];
      kehadiran = "99%";
      status = "Aktif";
    } else if (i === 2) {
      nama = "dr. Maria Natalia";
      prof = JABATAN_POOL[0];
      kehadiran = "98%";
      status = "Aktif";
    } else if (i === 3) {
      nama = "Rina Wulandari, S.Kep";
      prof = JABATAN_POOL[1];
      kehadiran = "96%";
      status = "Cuti";
    } else {
      const depan = capitalizeWords(NAMA_DEPAN[(i - 1) % NAMA_DEPAN.length]);
      const belakang = capitalizeWords(NAMA_BELAKANG[(i * 3) % NAMA_BELAKANG.length]);
      nama = prof.jabatan === "Dokter Umum" || prof.jabatan === "Kepala Klinik"
        ? `dr. ${depan} ${belakang}`
        : `${depan} ${belakang}`;
    }

    daftar.push({
      id,
      nip,
      nama,
      alamat,
      unit: "Klinik Indonesia Sehat",
      jabatan: prof.jabatan,
      penugasan: prof.unit,
      kehadiran,
      gajiPokok: prof.pokok + ((i % 5) * 100000),
      tunjangan: prof.tunjangan + ((i % 4) * 50000),
      status,
      shift: prof.shift,
      fotoNama: DEFAULT_FOTO_PROFIL,
      fotoSrc: DEFAULT_FOTO_PROFIL
    });
  }

  return daftar;
}

function createInitialData() {
  const pegawai80 = generate80Pegawai();

  const kehadiran80 = pegawai80.map((p, idx) => {
    const isCuti = p.status === "Cuti";
    const isNonaktif = p.status === "Nonaktif";
    return {
      tanggal: "30 Nov 2026",
      nama: p.nama,
      jabatan: p.jabatan,
      shift: idx % 3 === 0 ? "Shift Pagi" : idx % 3 === 1 ? "Shift Siang" : "Shift Malam",
      jamMasuk: isCuti || isNonaktif ? "-" : `07:${String(30 + (idx % 28)).padStart(2, "0")} WITA`,
      status: isCuti ? "Cuti" : isNonaktif ? "Izin" : "Hadir"
    };
  });

  const jadwal80 = pegawai80.map((p, idx) => ({
    nama: p.nama,
    profesi: p.jabatan,
    hari: idx % 7 === 0 ? "Senin - Jumat" : "Senin - Sabtu",
    jam: p.shift || "08:00 - 15:00 WITA",
    unit: p.penugasan
  }));

  return {
    pegawai: pegawai80,
    kehadiran: kehadiran80,
    cuti: [
      { id: 1, nama: pegawai80[2].nama, jenis: "Cuti Tahunan", durasi: 3, alasan: "Acara keluarga di luar kota", status: "Menunggu" },
      { id: 2, nama: pegawai80[15].nama, jenis: "Cuti Sakit", durasi: 2, alasan: "Pemulihan kesehatan sesuai surat dokter", status: "Disetujui" },
      { id: 3, nama: pegawai80[31].nama, jenis: "Keperluan Keluarga", durasi: 2, alasan: "Keperluan keluarga mendesak", status: "Menunggu" }
    ],
    jadwal: jadwal80,
    riwayat: [
      { periode: "2025 - Sekarang", nama: "Odi Kase", jabatanLama: "Staf Administrasi", jabatanBaru: "Admin HRD", catatan: "Pengelolaan data 80 pegawai & sistem SIMPEG" },
      { periode: "2024 - Sekarang", nama: "dr. Maria Natalia", jabatanLama: "Dokter Internship", jabatanBaru: "Dokter Umum", catatan: "Penugasan pelayanan medis utama" },
      { periode: "2024 - Sekarang", nama: pegawai80[5].nama, jabatanLama: "Perawat Pelaksana", jabatanBaru: "Apoteker", catatan: "Koordinasi logistik obat & farmasi klinik" }
    ],
    pengumuman: [
      {
        judul: "Data 80 Pegawai Klinik Indonesia Sehat Aktif",
        isi: "Seluruh 80 data pegawai (PGW-001 s.d. PGW-080) beserta biodata lengkap, foto profil, kehadiran, jadwal shift, dan penggajian telah dimuat ke dalam sistem.",
        tanggal: "30 Nov 2026"
      },
      {
        judul: "Ketertiban Absensi & Pengajuan Cuti",
        isi: "Pengajuan cuti harap diajukan minimal 2 hari sebelum tanggal pelaksanaan agar pengaturan shift tetap berjalan lancar.",
        tanggal: "28 Nov 2026"
      }
    ]
  };
}

let appData = loadAppData();

function loadAppData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.DATA);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed.pegawai) && parsed.pegawai.length >= 80) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn("Gagal membaca data tersimpan:", err);
  }
  const initial = createInitialData();
  saveAppData(initial);
  return initial;
}

function saveAppData(data = appData) {
  try {
    localStorage.setItem(STORAGE_KEYS.DATA, JSON.stringify(data));
  } catch (err) {
    console.warn("Gagal menyimpan data:", err);
  }
}

function formatRupiah(angka) {
  return "Rp " + Number(angka || 0).toLocaleString("id-ID");
}

function getFormattedPrintDate() {
  const now = new Date();
  const tanggal = now.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
  const jam = now.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit"
  });
  return `${tanggal} • ${jam}`;
}

function getSignatureDateOnly() {
  const now = new Date();
  const tanggal = now.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
  return `Kupang, ${tanggal}`;
}

function updatePrintHeaders(docLabel) {
  const fullDate = getFormattedPrintDate();
  const sigDate = getSignatureDateOnly();
  const docTitleEl = document.getElementById("printDocTitle");
  const tglEl = document.getElementById("printTanggalWaktu");
  const bioTglEl = document.getElementById("printBiodataTanggal");
  const ttdKotaEl = document.getElementById("ttdKotaTanggal");
  const ttdModalEl = document.getElementById("ttdModalTanggal");

  if (docTitleEl) docTitleEl.textContent = docLabel;
  if (tglEl) tglEl.textContent = fullDate;
  if (bioTglEl) bioTglEl.textContent = fullDate;
  if (ttdKotaEl) ttdKotaEl.textContent = sigDate;
  if (ttdModalEl) ttdModalEl.textContent = sigDate;
}

function cetakHalamanResmi() {
  document.body.classList.remove("printing-biodata");
  const aktifLabel = document.getElementById("pageTitle")?.textContent || "Laporan SIMPEG";
  updatePrintHeaders(aktifLabel);
  window.print();
}

function cetakBiodataUtuh() {
  const namaPegawai = document.getElementById("bioFieldNama")?.textContent || "Pegawai";
  updatePrintHeaders(`Biodata Utuh — ${namaPegawai}`);
  document.body.classList.add("printing-biodata");
  window.print();
  setTimeout(() => {
    document.body.classList.remove("printing-biodata");
  }, 300);
}

// LOGIN & SESSION
function fillDemoAccount(username, password) {
  document.getElementById("loginUsername").value = username;
  document.getElementById("loginPassword").value = password;
  document.getElementById("loginError").textContent = "";
}

document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const username = document.getElementById("loginUsername").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value.trim();

  const user = USERS_DB.find((u) => u.username === username && u.password === password);
  if (!user) {
    document.getElementById("loginError").textContent = "Username atau password salah. Gunakan akun demo di bawah.";
    return;
  }

  sessionStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(user));
  showApp(user);
});

function logoutUser() {
  sessionStorage.removeItem(STORAGE_KEYS.SESSION);
  document.getElementById("appShell").classList.add("hidden");
  document.getElementById("loginScreen").classList.remove("hidden");
  document.getElementById("loginForm").reset();
}

function showApp(user) {
  document.getElementById("loginScreen").classList.add("hidden");
  document.getElementById("appShell").classList.remove("hidden");
  document.getElementById("currentUserBadge").textContent = `${user.name} (${user.role})`;
  renderAll();
}

function checkSession() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEYS.SESSION);
    if (raw) {
      showApp(JSON.parse(raw));
      return;
    }
  } catch (err) {
    console.warn(err);
  }
  document.getElementById("loginScreen").classList.remove("hidden");
  document.getElementById("appShell").classList.add("hidden");
}

// NAVIGASI MENU & SIDEBAR MOBILE
const PAGE_META = {
  dashboard: { title: "Dashboard", subtitle: "Klinik Indonesia Sehat • Sistem Informasi Kepegawaian" },
  pegawai: { title: "Data Pegawai", subtitle: "Kelola biodata 80 pegawai, foto profil, dan status" },
  kehadiran: { title: "Rekap Kehadiran", subtitle: "Pantau kehadiran harian seluruh pegawai klinik" },
  cuti: { title: "Pengajuan Cuti", subtitle: "Ajukan dan verifikasi cuti pegawai" },
  penggajian: { title: "Penggajian", subtitle: "Rincian gaji pokok dan tunjangan seluruh pegawai" },
  jadwal: { title: "Jadwal Kerja", subtitle: "Pembagian shift kerja unit pelayanan klinik" },
  riwayat: { title: "Riwayat Jabatan", subtitle: "Catatan jabatan dan penugasan pegawai" },
  pengumuman: { title: "Pengumuman", subtitle: "Informasi dan pengumuman internal klinik" },
  profil: { title: "Profil Pembuat", subtitle: "Identitas pengembang sistem informasi kepegawaian" }
};

document.querySelectorAll(".nav-item").forEach((btn) => {
  btn.addEventListener("click", function () {
    const targetPage = this.dataset.page;
    document.querySelectorAll(".nav-item").forEach((b) => b.classList.remove("active"));
    this.classList.add("active");

    document.querySelectorAll(".page-section").forEach((sec) => sec.classList.remove("active"));
    document.getElementById(`page-${targetPage}`).classList.add("active");

    const meta = PAGE_META[targetPage] || PAGE_META.dashboard;
    document.getElementById("pageTitle").textContent = meta.title;
    document.getElementById("pageSubtitle").textContent = meta.subtitle;
    updatePrintHeaders(meta.title);

    closeSidebar();
  });
});

function openSidebar() {
  document.getElementById("sidebar").classList.add("open");
  document.getElementById("sidebarBackdrop").classList.add("show");
}

function closeSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarBackdrop").classList.remove("show");
}

document.getElementById("openSidebarBtn").addEventListener("click", openSidebar);
document.getElementById("closeSidebarBtn").addEventListener("click", closeSidebar);
document.getElementById("sidebarBackdrop").addEventListener("click", closeSidebar);

// RENDER SEMUA KOMPONEN
function renderAll() {
  renderDashboard();
  renderPegawaiTable();
  renderKehadiranTable();
  renderCutiOptions();
  renderCutiTable();
  renderPenggajianTable();
  renderJadwalTable();
  renderRiwayatTable();
  renderPengumuman();
  updatePrintHeaders(document.getElementById("pageTitle")?.textContent || "Dashboard");
}

function renderDashboard() {
  const totalPegawai = appData.pegawai.length;
  const hadirHariIni = appData.kehadiran.filter((k) => k.status === "Hadir").length;
  const cutiProses = appData.cuti.filter((c) => c.status === "Menunggu").length +
    appData.pegawai.filter((p) => p.status === "Cuti").length;
  const totalGaji = appData.pegawai.reduce(
    (sum, p) => sum + Number(p.gajiPokok || 0) + Number(p.tunjangan || 0),
    0
  );

  document.getElementById("statTotalPegawai").textContent = totalPegawai;
  document.getElementById("statHadirHariIni").textContent = hadirHariIni;
  document.getElementById("statCutiProses").textContent = cutiProses;
  document.getElementById("statTotalGaji").textContent = formatRupiah(totalGaji);

  const profesiMap = {};
  appData.pegawai.forEach((p) => {
    profesiMap[p.jabatan] = (profesiMap[p.jabatan] || 0) + 1;
  });

  const profesiList = document.getElementById("profesiSummaryList");
  profesiList.innerHTML = Object.entries(profesiMap)
    .map(
      ([jabatan, jumlah]) => `
      <div class="summary-item">
        <span>${jabatan}</span>
        <strong>${jumlah} orang</strong>
      </div>
    `
    )
    .join("");

  const dashAnn = document.getElementById("dashboardAnnouncements");
  dashAnn.innerHTML = appData.pengumuman
    .slice(0, 2)
    .map(
      (item) => `
      <div class="announcement-item">
        <h4>${item.judul}</h4>
        <p>${item.isi}</p>
        <span class="announcement-date">${item.tanggal}</span>
      </div>
    `
    )
    .join("");
}

function getStatusClass(status) {
  const s = (status || "").toLowerCase();
  if (s === "aktif" || s === "disetujui" || s === "hadir") return "status-aktif";
  if (s === "cuti" || s === "menunggu" || s === "izin") return "status-cuti";
  return "status-nonaktif";
}

function renderPegawaiTable() {
  const search = (document.getElementById("searchPegawai")?.value || "").trim().toLowerCase();
  const filter = document.getElementById("filterStatusPegawai").value;
  const tbody = document.getElementById("pegawaiTableBody");

  const filtered = appData.pegawai.filter((p) => {
    const cocokStatus = filter === "Semua" || p.status === filter;
    const cocokCari =
      !search ||
      p.nama.toLowerCase().includes(search) ||
      p.id.toLowerCase().includes(search) ||
      p.nip.toLowerCase().includes(search) ||
      p.jabatan.toLowerCase().includes(search) ||
      p.penugasan.toLowerCase().includes(search);
    return cocokStatus && cocokCari;
  });

  const counterEl = document.getElementById("jumlahTampilPegawai");
  if (counterEl) counterEl.textContent = filtered.length;

  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;color:#64748b;">Tidak ada data pegawai sesuai pencarian/filter.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered
    .map((p) => {
      const realIndex = appData.pegawai.findIndex((item) => item.id === p.id);
      return `
        <tr>
          <td><strong>${p.id}</strong></td>
          <td>${p.nip}</td>
          <td><strong>${p.nama}</strong></td>
          <td>${p.jabatan}</td>
          <td>${p.penugasan}</td>
          <td>${p.kehadiran}</td>
          <td><span class="status-badge ${getStatusClass(p.status)}">${p.status}</span></td>
          <td class="action-cell no-print">
            <button type="button" class="btn btn-outline btn-sm" onclick="lihatBiodataPegawai(${realIndex})">View</button>
            <button type="button" class="btn btn-primary btn-sm" onclick="bukaFormPegawai(${realIndex})">Edit</button>
            <button type="button" class="btn btn-danger btn-sm" onclick="hapusPegawai(${realIndex})">Hapus</button>
          </td>
        </tr>
      `;
    })
    .join("");
}

// MODAL BIODATA UTUH
function lihatBiodataPegawai(index) {
  const p = appData.pegawai[index];
  if (!p) return;

  const totalGaji = Number(p.gajiPokok || 0) + Number(p.tunjangan || 0);
  const fotoSrc = p.fotoSrc || DEFAULT_FOTO_PROFIL;
  const fotoNama = p.fotoNama || DEFAULT_FOTO_PROFIL;

  document.getElementById("modalBiodataTitle").textContent = `Biodata Utuh — ${p.nama}`;
  document.getElementById("bioNamaUtama").textContent = p.nama;
  document.getElementById("bioKodeSub").textContent = `ID: ${p.id} • NIP/NIK: ${p.nip}`;
  document.getElementById("bioNamaFileFoto").textContent = `Foto Profil: ${fotoNama}`;

  const imgEl = document.getElementById("bioFotoImg");
  imgEl.src = fotoSrc;
  imgEl.onerror = function () {
    this.onerror = null;
    this.src = DEFAULT_FOTO_PROFIL;
  };

  document.getElementById("bioFieldId").textContent = p.id;
  document.getElementById("bioFieldNip").textContent = p.nip;
  document.getElementById("bioFieldNama").textContent = p.nama;
  document.getElementById("bioFieldAlamat").textContent = p.alamat;
  document.getElementById("bioFieldUnit").textContent = p.unit || "Klinik Indonesia Sehat";
  document.getElementById("bioFieldJabatan").textContent = p.jabatan;
  document.getElementById("bioFieldPenugasan").textContent = p.penugasan;
  document.getElementById("bioFieldKehadiran").textContent = p.kehadiran;
  document.getElementById("bioFieldGaji").textContent = formatRupiah(totalGaji);

  const badgeEl = document.getElementById("bioFieldStatus");
  badgeEl.textContent = p.status;
  badgeEl.className = `status-badge ${getStatusClass(p.status)}`;

  updatePrintHeaders(`Biodata Utuh — ${p.nama}`);
  document.getElementById("modalBiodata").classList.remove("hidden");
}

function tutupModalBiodata() {
  document.body.classList.remove("printing-biodata");
  document.getElementById("modalBiodata").classList.add("hidden");
}

// TAMBAH / EDIT / HAPUS PEGAWAI
let tempUploadedFoto = null;

function bukaFormPegawai(index = null) {
  tempUploadedFoto = null;
  document.getElementById("pegawaiForm").reset();
  document.getElementById("inputFotoFile").value = "";

  if (index !== null && appData.pegawai[index]) {
    const p = appData.pegawai[index];
    document.getElementById("formPegawaiTitle").textContent = "Edit Data Pegawai";
    document.getElementById("pegawaiEditIndex").value = index;
    document.getElementById("inputIdPegawai").value = p.id;
    document.getElementById("inputNipPegawai").value = p.nip;
    document.getElementById("inputNamaPegawai").value = p.nama;
    document.getElementById("inputAlamatPegawai").value = p.alamat;
    document.getElementById("inputJabatanPegawai").value = p.jabatan;
    document.getElementById("inputPenugasanPegawai").value = p.penugasan;
    document.getElementById("inputGajiPokok").value = p.gajiPokok;
    document.getElementById("inputTunjangan").value = p.tunjangan;
    document.getElementById("inputKehadiran").value = p.kehadiran;
    document.getElementById("inputStatusPegawai").value = p.status;
    document.getElementById("currentFotoInfo").textContent = `Foto saat ini: ${p.fotoNama || DEFAULT_FOTO_PROFIL}`;
  } else {
    const nextNum = String(appData.pegawai.length + 1).padStart(3, "0");
    document.getElementById("formPegawaiTitle").textContent = "Tambah Data Pegawai";
    document.getElementById("pegawaiEditIndex").value = "";
    document.getElementById("inputIdPegawai").value = `PGW-${nextNum}`;
    document.getElementById("currentFotoInfo").textContent = `Foto default: ${DEFAULT_FOTO_PROFIL}`;
  }

  document.getElementById("modalFormPegawai").classList.remove("hidden");
}

function tutupFormPegawai() {
  document.getElementById("modalFormPegawai").classList.add("hidden");
}

document.getElementById("inputFotoFile").addEventListener("change", function (e) {
  const file = e.target.files[0];
  if (!file) {
    tempUploadedFoto = null;
    return;
  }

  const reader = new FileReader();
  reader.onload = function (ev) {
    tempUploadedFoto = {
      fotoNama: file.name,
      fotoSrc: ev.target.result
    };
    document.getElementById("currentFotoInfo").textContent = `Foto terpilih: ${file.name}`;
  };
  reader.readAsDataURL(file);
});

document.getElementById("pegawaiForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const editIdxRaw = document.getElementById("pegawaiEditIndex").value;
  const existing = editIdxRaw !== "" ? appData.pegawai[Number(editIdxRaw)] : null;

  const newRecord = {
    id: document.getElementById("inputIdPegawai").value.trim(),
    nip: document.getElementById("inputNipPegawai").value.trim(),
    nama: document.getElementById("inputNamaPegawai").value.trim(),
    alamat: document.getElementById("inputAlamatPegawai").value.trim(),
    unit: existing?.unit || "Klinik Indonesia Sehat",
    jabatan: document.getElementById("inputJabatanPegawai").value,
    penugasan: document.getElementById("inputPenugasanPegawai").value.trim(),
    kehadiran: document.getElementById("inputKehadiran").value.trim() || "98%",
    gajiPokok: Number(document.getElementById("inputGajiPokok").value || 0),
    tunjangan: Number(document.getElementById("inputTunjangan").value || 0),
    status: document.getElementById("inputStatusPegawai").value,
    shift: existing?.shift || "08:00 - 15:00 WITA",
    fotoNama: tempUploadedFoto ? tempUploadedFoto.fotoNama : existing?.fotoNama || DEFAULT_FOTO_PROFIL,
    fotoSrc: tempUploadedFoto ? tempUploadedFoto.fotoSrc : existing?.fotoSrc || DEFAULT_FOTO_PROFIL
  };

  if (editIdxRaw !== "") {
    appData.pegawai[Number(editIdxRaw)] = newRecord;
  } else {
    appData.pegawai.push(newRecord);
  }

  saveAppData();
  renderAll();
  tutupFormPegawai();
});

function hapusPegawai(index) {
  const target = appData.pegawai[index];
  if (!target) return;
  if (confirm(`Hapus data pegawai "${target.nama}"?`)) {
    appData.pegawai.splice(index, 1);
    saveAppData();
    renderAll();
  }
}

function exportPegawaiCSV() {
  const headers = ["ID", "NIP/NIK", "Nama Lengkap", "Alamat", "Jabatan", "Penugasan", "Kehadiran", "Gaji Total", "Status"];
  const rows = appData.pegawai.map((p) => [
    p.id,
    p.nip,
    p.nama,
    p.alamat,
    p.jabatan,
    p.penugasan,
    p.kehadiran,
    Number(p.gajiPokok || 0) + Number(p.tunjangan || 0),
    p.status
  ]);

  const csvContent =
    "data:text/csv;charset=utf-8," +
    [headers, ...rows].map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");

  const link = document.createElement("a");
  link.setAttribute("href", encodeURI(csvContent));
  link.setAttribute("download", "data_80_pegawai_klinik_indonesia_sehat.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// KEHADIRAN, CUTI, PENGGAJIAN, JADWAL, RIWAYAT, PENGUMUMAN
function renderKehadiranTable() {
  document.getElementById("kehadiranTableBody").innerHTML = appData.kehadiran
    .map(
      (k) => `
      <tr>
        <td>${k.tanggal}</td>
        <td><strong>${k.nama}</strong></td>
        <td>${k.jabatan}</td>
        <td>${k.shift}</td>
        <td>${k.jamMasuk}</td>
        <td><span class="status-badge ${getStatusClass(k.status)}">${k.status}</span></td>
      </tr>
    `
    )
    .join("");
}

function tambahAbsensiCepat() {
  const firstPegawai = appData.pegawai[0];
  if (!firstPegawai) return;
  const now = new Date();
  const jam = now.toTimeString().slice(0, 5) + " WITA";
  appData.kehadiran.unshift({
    tanggal: now.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" }),
    nama: firstPegawai.nama,
    jabatan: firstPegawai.jabatan,
    shift: "Shift Pagi",
    jamMasuk: jam,
    status: "Hadir"
  });
  saveAppData();
  renderDashboard();
  renderKehadiranTable();
}

function renderCutiOptions() {
  const select = document.getElementById("cutiPegawai");
  select.innerHTML = appData.pegawai.map((p) => `<option value="${p.nama}">${p.id} - ${p.nama} (${p.jabatan})</option>`).join("");
}

document.getElementById("cutiForm").addEventListener("submit", function (e) {
  e.preventDefault();
  appData.cuti.unshift({
    id: Date.now(),
    nama: document.getElementById("cutiPegawai").value,
    jenis: document.getElementById("cutiJenis").value,
    durasi: Number(document.getElementById("cutiDurasi").value || 1),
    alasan: document.getElementById("cutiAlasan").value.trim(),
    status: "Menunggu"
  });
  saveAppData();
  this.reset();
  renderDashboard();
  renderCutiTable();
});

function ubahStatusCuti(id, statusBaru) {
  const item = appData.cuti.find((c) => c.id === id);
  if (!item) return;
  item.status = statusBaru;
  saveAppData();
  renderDashboard();
  renderCutiTable();
}

function renderCutiTable() {
  document.getElementById("cutiTableBody").innerHTML = appData.cuti
    .map(
      (c) => `
      <tr>
        <td>
          <strong>${c.nama}</strong><br />
          <small style="color:#64748b;">${c.alasan}</small>
        </td>
        <td>${c.jenis} (${c.durasi} hari)</td>
        <td><span class="status-badge ${getStatusClass(c.status)}">${c.status}</span></td>
        <td class="action-cell no-print">
          <button type="button" class="btn btn-primary btn-sm" onclick="ubahStatusCuti(${c.id}, 'Disetujui')">Setujui</button>
          <button type="button" class="btn btn-danger btn-sm" onclick="ubahStatusCuti(${c.id}, 'Ditolak')">Tolak</button>
        </td>
      </tr>
    `
    )
    .join("");
}

function renderPenggajianTable() {
  document.getElementById("penggajianTableBody").innerHTML = appData.pegawai
    .map((p) => {
      const pokok = Number(p.gajiPokok || 0);
      const tunjangan = Number(p.tunjangan || 0);
      return `
        <tr>
          <td><strong>${p.id}</strong></td>
          <td>${p.nama}</td>
          <td>${p.jabatan}</td>
          <td>${formatRupiah(pokok)}</td>
          <td>${formatRupiah(tunjangan)}</td>
          <td><strong>${formatRupiah(pokok + tunjangan)}</strong></td>
        </tr>
      `;
    })
    .join("");
}

function renderJadwalTable() {
  document.getElementById("jadwalTableBody").innerHTML = appData.jadwal
    .map(
      (j) => `
      <tr>
        <td><strong>${j.nama}</strong></td>
        <td>${j.profesi}</td>
        <td>${j.hari}</td>
        <td>${j.jam}</td>
        <td>${j.unit}</td>
      </tr>
    `
    )
    .join("");
}

function renderRiwayatTable() {
  document.getElementById("riwayatTableBody").innerHTML = appData.riwayat
    .map(
      (r) => `
      <tr>
        <td>${r.periode}</td>
        <td><strong>${r.nama}</strong></td>
        <td>${r.jabatanLama}</td>
        <td>${r.jabatanBaru}</td>
        <td>${r.catatan}</td>
      </tr>
    `
    )
    .join("");
}

document.getElementById("pengumumanForm").addEventListener("submit", function (e) {
  e.preventDefault();
  appData.pengumuman.unshift({
    judul: document.getElementById("pengumumanJudul").value.trim(),
    isi: document.getElementById("pengumumanIsi").value.trim(),
    tanggal: new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" })
  });
  saveAppData();
  this.reset();
  renderDashboard();
  renderPengumuman();
});

function renderPengumuman() {
  document.getElementById("pengumumanListAll").innerHTML = appData.pengumuman
    .map(
      (item) => `
      <div class="announcement-item">
        <h4>${item.judul}</h4>
        <p>${item.isi}</p>
        <span class="announcement-date">${item.tanggal}</span>
      </div>
    `
    )
    .join("");
}

function resetDemoData() {
  if (confirm("Kembalikan seluruh data ke 80 data pegawai awal demo?")) {
    appData = createInitialData();
    saveAppData(appData);
    renderAll();
  }
}

window.addEventListener("click", function (e) {
  if (e.target.id === "modalBiodata") tutupModalBiodata();
  if (e.target.id === "modalFormPegawai") tutupFormPegawai();
});

checkSession();