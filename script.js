const DEFAULT_FOTO_PROFIL = "foto-profil.jpg";

// Struktur data default untuk inisialisasi awal jika tabel kosong
const JABATAN_POOL = [
  { jabatan: "Dokter Umum", unit: "Poliklinik Umum & Rawat Jalan", pokok: 7500000, tunjangan: 2500000, shift: "08:00 - 14:00 WITA" },
  { jabatan: "Perawat", unit: "Ruang Tindakan & IGD Klinik", pokok: 4200000, tunjangan: 1100000, shift: "07:30 - 14:30 WITA" },
  { jabatan: "Apoteker", unit: "Instalasi Farmasi Klinik", pokok: 5400000, tunjangan: 1500000, shift: "08:00 - 15:00 WITA" },
  { jabatan: "Analis Laboratorium", unit: "Laboratorium Medis Klinik", pokok: 4600000, tunjangan: 1200000, shift: "07:30 - 14:30 WITA" },
  { jabatan: "Admin HRD", unit: "Administrasi & SIMPEG", pokok: 4500000, tunjangan: 1350000, shift: "08:00 - 15:00 WITA" },
  { jabatan: "Kepala Klinik", unit: "Manajemen Utama Klinik", pokok: 9000000, tunjangan: 3500000, shift: "08:30 - 15:30 WITA" }
];

const USERS_DB = [
  { username: "admin", password: "123", name: "Admin HRD", role: "Administrator" },
  { username: "pimpinan", password: "123", name: "dr. Hendra Wijaya", role: "Pimpinan Klinik" },
  { username: "staf", password: "123", name: "Odi Kase", role: "Staf Pegawai" }
];

// State Aplikasi Utama yang terhubung ke Supabase
let appData = {
  pegawai: [],
  kehadiran: [],
  cuti: [],
  jadwal: [],
  riwayat: [],
  pengumuman: []
};

// --- FUNGSI AMBIL DATA DARI SUPABASE ---
async function loadAppDataFromSupabase() {
  try {
    // Ambil data pegawai dari tabel 'pegawai' di Supabase
    const { data: pegawaiData, error: pegError } = await supabaseClient
      .from('pegawai')
      .select('*')
      .order('id', { ascending: true });

    if (pegError) {
      console.warn("Gagal mengambil tabel pegawai dari Supabase:", pegError.message);
    } else if (pegawaiData && pegawaiData.length > 0) {
      appData.pegawai = pegawaiData.map(p => ({
        id: p.id || p.id_pegawai,
        nip: p.nip || p.nip_nik,
        nama: p.nama || p.nama_lengkap,
        alamat: p.alamat || p.alamat_lengkap,
        unit: p.unit || "Klinik Indonesia Sehat",
        jabatan: p.jabatan || p.profesi_jabatan,
        penugasan: p.penugasan || "Poliklinik Umum",
        kehadiran: p.kehadiran || "98%",
        gajiPokok: Number(p.gaji_pokok || p.gajiPokok || 4500000),
        tunjangan: Number(p.tunjangan || 1200000),
        status: p.status || "Aktif",
        shift: p.shift || "08:00 - 15:00 WITA",
        fotoNama: p.foto_nama || DEFAULT_FOTO_PROFIL,
        fotoSrc: p.foto_src || DEFAULT_FOTO_PROFIL
      }));
    }

    // Jika data pegawai masih kosong sama sekali, buatkan data demo default
    if (appData.pegawai.length === 0) {
      appData.pegawai = generate80PegawaiDefault();
    }

    // Data pendukung sementara (bisa dikembangkan ke tabel Supabase lain jika perlu)
    appData.kehadiran = [
      { tanggal: "30 Nov 2026", nama: appData.pegawai[0]?.nama || "Odi Kase", jabatan: "Admin HRD", shift: "Shift Pagi", jamMasuk: "07:30 WITA", status: "Hadir" }
    ];
    appData.cuti = [];
    appData.jadwal = appData.pegawai.map(p => ({
      nama: p.nama,
      profesi: p.jabatan,
      hari: "Senin - Sabtu",
      jam: "08:00 - 15:00 WITA",
      unit: p.penugasan
    }));
    appData.riwayat = [
      { periode: "2025 - Sekarang", nama: "Odi Kase", jabatanLama: "Staf Administrasi", jabatanBaru: "Admin HRD", catatan: "Pengelolaan data pegawai & sistem SIMPEG" }
    ];
    appData.pengumuman = [
      { judul: "Sistem SIMPEG Terhubung ke Supabase", isi: "Database klinik kini aktif dan terhubung secara online.", tanggal: "30 Nov 2026" }
    ];

    renderAll();
  } catch (err) {
    console.error("Kesalahan koneksi Supabase:", err);
  }
}

function generate80PegawaiDefault() {
  const daftar = [];
  for (let i = 1; i <= 10; i++) {
    const numStr = String(i).padStart(3, "0");
    const prof = JABATAN_POOL[(i - 1) % JABATAN_POOL.length];
    daftar.push({
      id: `PGW-${numStr}`,
      nip: `537104120598${String(1000 + i)}`,
      nama: i === 1 ? "Odi Kase" : `Pegawai Contoh ${i}`,
      alamat: "Jl. Timor Raya No. 28, Kupang",
      unit: "Klinik Indonesia Sehat",
      jabatan: prof.jabatan,
      penugasan: prof.unit,
      kehadiran: "98%",
      gajiPokok: prof.pokok,
      tunjangan: prof.tunjangan,
      status: "Aktif",
      shift: prof.shift,
      fotoNama: DEFAULT_FOTO_PROFIL,
      fotoSrc: DEFAULT_FOTO_PROFIL
    });
  }
  return daftar;
}

function formatRupiah(angka) {
  return "Rp " + Number(angka || 0).toLocaleString("id-ID");
}

function getFormattedPrintDate() {
  const now = new Date();
  return `${now.toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" })} • ${now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}`;
}

function getSignatureDateOnly() {
  return `Kupang, ${new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" })}`;
}

function updatePrintHeaders(docLabel) {
  const fullDate = getFormattedPrintDate();
  const sigDate = getSignatureDateOnly();
  if (document.getElementById("printDocTitle")) document.getElementById("printDocTitle").textContent = docLabel;
  if (document.getElementById("printTanggalWaktu")) document.getElementById("printTanggalWaktu").textContent = fullDate;
  if (document.getElementById("printBiodataTanggal")) document.getElementById("printBiodataTanggal").textContent = fullDate;
  if (document.getElementById("ttdKotaTanggal")) document.getElementById("ttdKotaTanggal").textContent = sigDate;
  if (document.getElementById("ttdModalTanggal")) document.getElementById("ttdModalTanggal").textContent = sigDate;
}

function cetakHalamanResmi() {
  document.body.classList.remove("printing-biodata");
  updatePrintHeaders(document.getElementById("pageTitle")?.textContent || "Laporan SIMPEG");
  window.print();
}

function cetakBiodataUtuh() {
  const namaPegawai = document.getElementById("bioFieldNama")?.textContent || "Pegawai";
  updatePrintHeaders(`Biodata Utuh — ${namaPegawai}`);
  document.body.classList.add("printing-biodata");
  window.print();
  setTimeout(() => document.body.classList.remove("printing-biodata"), 300);
}

// LOGIN & SESI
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
    document.getElementById("loginError").textContent = "Username atau password salah.";
    return;
  }

  sessionStorage.setItem("simpeg_session", JSON.stringify(user));
  showApp(user);
});

function logoutUser() {
  sessionStorage.removeItem("simpeg_session");
  document.getElementById("appShell").classList.add("hidden");
  document.getElementById("loginScreen").classList.remove("hidden");
  document.getElementById("loginForm").reset();
}

function showApp(user) {
  document.getElementById("loginScreen").classList.add("hidden");
  document.getElementById("appShell").classList.remove("hidden");
  document.getElementById("currentUserBadge").textContent = `${user.name} (${user.role})`;
  loadAppDataFromSupabase();
}

function checkSession() {
  try {
    const raw = sessionStorage.getItem("simpeg_session");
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

// NAVIGASI MENU
const PAGE_META = {
  dashboard: { title: "Dashboard", subtitle: "Klinik Indonesia Sehat • Sistem Informasi Kepegawaian" },
  pegawai: { title: "Data Pegawai", subtitle: "Kelola biodata pegawai dan status" },
  kehadiran: { title: "Rekap Kehadiran", subtitle: "Pantau kehadiran harian pegawai" },
  cuti: { title: "Pengajuan Cuti", subtitle: "Ajukan dan verifikasi cuti pegawai" },
  penggajian: { title: "Penggajian", subtitle: "Rincian gaji pokok dan tunjangan" },
  jadwal: { title: "Jadwal Kerja", subtitle: "Pembagian shift kerja unit pelayanan" },
  riwayat: { title: "Riwayat Jabatan", subtitle: "Catatan jabatan dan penugasan" },
  pengumuman: { title: "Pengumuman", subtitle: "Informasi internal klinik" },
  profil: { title: "Profil Pembuat", subtitle: "Identitas pengembang sistem" }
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

    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarBackdrop").classList.remove("show");
  });
});

document.getElementById("openSidebarBtn").addEventListener("click", () => {
  document.getElementById("sidebar").classList.add("open");
  document.getElementById("sidebarBackdrop").classList.add("show");
});
document.getElementById("closeSidebarBtn").addEventListener("click", () => {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarBackdrop").classList.remove("show");
});
document.getElementById("sidebarBackdrop").addEventListener("click", () => {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarBackdrop").classList.remove("show");
});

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
}

function renderDashboard() {
  document.getElementById("statTotalPegawai").textContent = appData.pegawai.length;
  document.getElementById("statHadirHariIni").textContent = appData.kehadiran.filter(k => k.status === "Hadir").length;
  document.getElementById("statCutiProses").textContent = appData.pegawai.filter(p => p.status === "Cuti").length;
  const totalGaji = appData.pegawai.reduce((sum, p) => sum + Number(p.gajiPokok || 0) + Number(p.tunjangan || 0), 0);
  document.getElementById("statTotalGaji").textContent = formatRupiah(totalGaji);

  const profesiMap = {};
  appData.pegawai.forEach(p => { profesiMap[p.jabatan] = (profesiMap[p.jabatan] || 0) + 1; });
  document.getElementById("profesiSummaryList").innerHTML = Object.entries(profesiMap)
    .map(([jabatan, jumlah]) => `<div class="summary-item"><span>${jabatan}</span><strong>${jumlah} orang</strong></div>`).join("");

  document.getElementById("dashboardAnnouncements").innerHTML = appData.pengumuman.slice(0, 2)
    .map(item => `<div class="announcement-item"><h4>${item.judul}</h4><p>${item.isi}</p><span class="announcement-date">${item.tanggal}</span></div>`).join("");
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

  const filtered = appData.pegawai.filter(p => {
    const cocokStatus = filter === "Semua" || p.status === filter;
    const cocokCari = !search || p.nama.toLowerCase().includes(search) || p.id.toLowerCase().includes(search) || p.jabatan.toLowerCase().includes(search);
    return cocokStatus && cocokCari;
  });

  if (document.getElementById("jumlahTampilPegawai")) document.getElementById("jumlahTampilPegawai").textContent = filtered.length;

  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;color:#64748b;">Tidak ada data pegawai.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map((p) => {
    const realIndex = appData.pegawai.findIndex(item => item.id === p.id);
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
          <button type="button" class="btn btn-danger btn-sm" onclick="hapusPegawaiSupabase('${p.id}')">Hapus</button>
        </td>
      </tr>
    `;
  }).join("");
}

function lihatBiodataPegawai(index) {
  const p = appData.pegawai[index];
  if (!p) return;
  const totalGaji = Number(p.gajiPokok || 0) + Number(p.tunjangan || 0);

  document.getElementById("modalBiodataTitle").textContent = `Biodata Utuh — ${p.nama}`;
  document.getElementById("bioNamaUtama").textContent = p.nama;
  document.getElementById("bioKodeSub").textContent = `ID: ${p.id} • NIP/NIK: ${p.nip}`;
  document.getElementById("bioFieldId").textContent = p.id;
  document.getElementById("bioFieldNip").textContent = p.nip;
  document.getElementById("bioFieldNama").textContent = p.nama;
  document.getElementById("bioFieldAlamat").textContent = p.alamat;
  document.getElementById("bioFieldUnit").textContent = p.unit;
  document.getElementById("bioFieldJabatan").textContent = p.jabatan;
  document.getElementById("bioFieldPenugasan").textContent = p.penugasan;
  document.getElementById("bioFieldKehadiran").textContent = p.kehadiran;
  document.getElementById("bioFieldGaji").textContent = formatRupiah(totalGaji);

  const badgeEl = document.getElementById("bioFieldStatus");
  badgeEl.textContent = p.status;
  badgeEl.className = `status-badge ${getStatusClass(p.status)}`;

  document.getElementById("modalBiodata").classList.remove("hidden");
}

function tutupModalBiodata() {
  document.getElementById("modalBiodata").classList.add("hidden");
}

function bukaFormPegawai(index = null) {
  document.getElementById("pegawaiForm").reset();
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
  } else {
    const nextNum = String(appData.pegawai.length + 1).padStart(3, "0");
    document.getElementById("formPegawaiTitle").textContent = "Tambah Data Pegawai";
    document.getElementById("pegawaiEditIndex").value = "";
    document.getElementById("inputIdPegawai").value = `PGW-${nextNum}`;
  }
  document.getElementById("modalFormPegawai").classList.remove("hidden");
}

function tutupFormPegawai() {
  document.getElementById("modalFormPegawai").classList.add("hidden");
}

// SIMPAN KE SUPABASE
document.getElementById("pegawaiForm").addEventListener("submit", async function (e) {
  e.preventDefault();
  const id = document.getElementById("inputIdPegawai").value.trim();
  const record = {
    id: id,
    nip: document.getElementById("inputNipPegawai").value.trim(),
    nama: document.getElementById("inputNamaPegawai").value.trim(),
    alamat: document.getElementById("inputAlamatPegawai").value.trim(),
    jabatan: document.getElementById("inputJabatanPegawai").value,
    penugasan: document.getElementById("inputPenugasanPegawai").value.trim(),
    kehadiran: document.getElementById("inputKehadiran").value.trim() || "98%",
    gaji_pokok: Number(document.getElementById("inputGajiPokok").value || 0),
    tunjangan: Number(document.getElementById("inputTunjangan").value || 0),
    status: document.getElementById("inputStatusPegawai").value
  };

  const { error } = await supabaseClient
    .from('pegawai')
    .upsert([record], { onConflict: 'id' });

  if (error) {
    alert("Gagal menyimpan ke database Supabase: " + error.message);
  } else {
    alert("Data pegawai berhasil disimpan ke Supabase!");
    tutupFormPegawai();
    loadAppDataFromSupabase();
  }
});

async function hapusPegawaiSupabase(id) {
  if (confirm(`Hapus data pegawai dengan ID ${id}?`)) {
    const { error } = await supabaseClient
      .from('pegawai')
      .delete()
      .eq('id', id);

    if (error) {
      alert("Gagal menghapus data: " + error.message);
    } else {
      loadAppDataFromSupabase();
    }
  }
}

function exportPegawaiCSV() {
  const headers = ["ID", "NIP/NIK", "Nama Lengkap", "Jabatan", "Status"];
  const rows = appData.pegawai.map(p => [p.id, p.nip, p.nama, p.jabatan, p.status]);
  const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].map(e => e.join(",")).join("\n");
  const link = document.createElement("a");
  link.setAttribute("href", encodeURI(csvContent));
  link.setAttribute("download", "data_pegawai.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function renderKehadiranTable() {
  document.getElementById("kehadiranTableBody").innerHTML = appData.kehadiran.map(k => `
    <tr><td>${k.tanggal}</td><td><strong>${k.nama}</strong></td><td>${k.jabatan}</td><td>${k.shift}</td><td>${k.jamMasuk}</td><td><span class="status-badge ${getStatusClass(k.status)}">${k.status}</span></td></tr>
  `).join("");
}

function tambahAbsensiCepat() {
  const first = appData.pegawai[0];
  if (!first) return;
  appData.kehadiran.unshift({ tanggal: "Hari Ini", nama: first.nama, jabatan: first.jabatan, shift: "Pagi", jamMasuk: "08:00 WITA", status: "Hadir" });
  renderKehadiranTable();
}

function renderCutiOptions() {
  document.getElementById("cutiPegawai").innerHTML = appData.pegawai.map(p => `<option value="${p.nama}">${p.id} - ${p.nama}</option>`).join("");
}

document.getElementById("cutiForm").addEventListener("submit", function (e) {
  e.preventDefault();
  appData.cuti.unshift({
    id: Date.now(),
    nama: document.getElementById("cutiPegawai").value,
    jenis: document.getElementById("cutiJenis").value,
    durasi: document.getElementById("cutiDurasi").value,
    alasan: document.getElementById("cutiAlasan").value,
    status: "Menunggu"
  });
  this.reset();
  renderCutiTable();
});

function renderCutiTable() {
  document.getElementById("cutiTableBody").innerHTML = appData.cuti.map(c => `
    <tr><td><strong>${c.nama}</strong><br><small>${c.alasan}</small></td><td>${c.jenis} (${c.durasi} hari)</td><td><span class="status-badge status-menunggu">${c.status}</span></td><td>-</td></tr>
  `).join("");
}

function renderPenggajianTable() {
  document.getElementById("penggajianTableBody").innerHTML = appData.pegawai.map(p => `
    <tr><td><strong>${p.id}</strong></td><td>${p.nama}</td><td>${p.jabatan}</td><td>${formatRupiah(p.gajiPokok)}</td><td>${formatRupiah(p.tunjangan)}</td><td><strong>${formatRupiah(p.gajiPokok + p.tunjangan)}</strong></td></tr>
  `).join("");
}

function renderJadwalTable() {
  document.getElementById("jadwalTableBody").innerHTML = appData.jadwal.map(j => `
    <tr><td><strong>${j.nama}</strong></td><td>${j.profesi}</td><td>${j.hari}</td><td>${j.jam}</td><td>${j.unit}</td></tr>
  `).join("");
}

function renderRiwayatTable() {
  document.getElementById("riwayatTableBody").innerHTML = appData.riwayat.map(r => `
    <tr><td>${r.periode}</td><td><strong>${r.nama}</strong></td><td>${r.jabatanLama}</td><td>${r.jabatanBaru}</td><td>${r.catatan}</td></tr>
  `).join("");
}

document.getElementById("pengumumanForm").addEventListener("submit", function (e) {
  e.preventDefault();
  appData.pengumuman.unshift({
    judul: document.getElementById("pengumumanJudul").value,
    isi: document.getElementById("pengumumanIsi").value,
    tanggal: "Hari Ini"
  });
  this.reset();
  renderPengumuman();
});

function renderPengumuman() {
  document.getElementById("pengumumanListAll").innerHTML = appData.pengumuman.map(item => `
    <div class="announcement-item"><h4>${item.judul}</h4><p>${item.isi}</p><span class="announcement-date">${item.tanggal}</span></div>
  `).join("");
}

function resetDemoData() {
  loadAppDataFromSupabase();
}

window.addEventListener("click", function (e) {
  if (e.target.id === "modalBiodata") tutupModalBiodata();
  if (e.target.id === "modalFormPegawai") tutupFormPegawai();
});

checkSession();