// Halaman uji otomatis: tiap kasus dijalankan lewat maskText() yang sama dengan aplikasi
// Tiga jenis pengujian sesuai ketentuan tugas: kondisi normal, kondisi bermasalah, dan kondisi setelah kontrol diterapkan
const NORMAL = "Normal";
const MASALAH = "Bermasalah";
const KONTROL = "Setelah kontrol";

// harap: hasil yang diharapkan, atau ditolak: true jika isian harus ditolak tanpa hasil
const KASUS = [
  { jenis: NORMAL, nama: "Nama berlabel",
    masuk: "Nama: Budi Contoh",
    harap: { hasil: "Nama: B*** C*****", nama: 1, telepon: 0, nim: 0, sisa: 0 } },
  { jenis: NORMAL, nama: "NPM 11 digit",
    masuk: "NPM: 99000000001",
    harap: { hasil: "NPM: 99*******01", nama: 0, telepon: 0, nim: 1, sisa: 0 } },
  { jenis: NORMAL, nama: "Telepon awalan 08",
    masuk: "HP: 081234567890",
    harap: { hasil: "HP: +6281*******90", nama: 0, telepon: 1, nim: 0, sisa: 0 } },
  { jenis: NORMAL, nama: "Contoh lengkap, empat isian",
    masuk: "Nama: Budi Contoh\nNPM: 99000000001\nHP: 081234567890\nWA: +62 812-0000-1234",
    harap: { hasil: "Nama: B*** C*****\nNPM: 99*******01\nHP: +6281*******90\nWA: +6281*******34", nama: 1, telepon: 2, nim: 1, sisa: 0 } },
  { jenis: NORMAL, nama: "Telepon 10 digit (batas bawah)",
    masuk: "HP: 0812345678",
    harap: { hasil: "HP: +6281*****78", nama: 0, telepon: 1, nim: 0, sisa: 0 } },
  { jenis: NORMAL, nama: "Telepon 13 digit (batas atas)",
    masuk: "HP: 0812345678901",
    harap: { hasil: "HP: +6281********01", nama: 0, telepon: 1, nim: 0, sisa: 0 } },
  { jenis: NORMAL, nama: "Teks tanpa data pribadi",
    masuk: "Rapat tanggal 2026-12-20 pukul 19:18 di ruang 3.",
    harap: { hasil: "Rapat tanggal 2026-12-20 pukul 19:18 di ruang 3.", nama: 0, telepon: 0, nim: 0, sisa: 0 } },

  { jenis: MASALAH, nama: "Nama berisi angka",
    masuk: "Nama: Budi123",
    harap: { ditolak: true } },
  { jenis: MASALAH, nama: "NPM hanya 10 digit",
    masuk: "NPM: 9900000001",
    harap: { ditolak: true } },
  { jenis: MASALAH, nama: "Telepon berawalan 07",
    masuk: "HP: 071234567890",
    harap: { ditolak: true } },

  { jenis: KONTROL, nama: "Telepon dengan titik",
    masuk: "HP: 0812.3456.7890",
    harap: { hasil: "HP: +6281*******90", nama: 0, telepon: 1, nim: 0, sisa: 0 } },
  { jenis: KONTROL, nama: "Awalan 62 tanpa plus",
    masuk: "Hubungi 6281234567890 ya",
    harap: { hasil: "Hubungi +6281*******90 ya", nama: 0, telepon: 1, nim: 0, sisa: 0 } },
  { jenis: KONTROL, nama: "Telepon berkurung",
    masuk: "Telp (0812) 3456-7890",
    harap: { hasil: "Telp +6281*******90", nama: 0, telepon: 1, nim: 0, sisa: 0 } },
  { jenis: KONTROL, nama: "Kata \"dan\" tidak ikut tersamarkan",
    masuk: "Nama: Budi Contoh dan HP: 081234567890",
    harap: { hasil: "Nama: B*** C***** dan HP: +6281*******90", nama: 1, telepon: 1, nim: 0, sisa: 0 } },
  { jenis: KONTROL, nama: "Pemisah garis miring memicu peringatan",
    masuk: "Kontak 0812/3456/7890",
    harap: { hasil: "Kontak 0812/3456/7890", nama: 0, telepon: 0, nim: 0, sisa: 1 } },
  { jenis: KONTROL, nama: "Angka 12 digit tidak dikenal memicu peringatan",
    masuk: "Pesanan 123456789012 sudah dikirim",
    harap: { hasil: "Pesanan 123456789012 sudah dikirim", nama: 0, telepon: 0, nim: 0, sisa: 1 } }
];

const ringkas = h => `${h.hasil}\n[${h.nama} nama, ${h.telepon} telepon, ${h.nim} NIM, ${h.sisa} angka sisa]`;
const TEKS_DITOLAK = "Ditolak, tanpa hasil";

// Jalankan satu kasus, kembalikan teks hasil sebenarnya dan status lulus
function jalankan(k) {
  const r = maskText(k.masuk);
  if (k.harap.ditolak) {
    const lulus = r.errors.length > 0 && r.result === "";
    return { aktual: lulus ? TEKS_DITOLAK : "Tidak ditolak: " + r.result, lulus };
  }
  const aktual = { hasil: r.result, nama: r.names, telepon: r.phones, nim: r.nims, sisa: r.sisa };
  const lulus = r.errors.length === 0 && Object.keys(aktual).every(key => aktual[key] === k.harap[key]);
  return { aktual: ringkas(aktual), lulus };
}

const sel = (teks, label, kelas) => {
  const td = document.createElement("td");
  td.dataset.label = label;
  if (kelas) td.className = kelas;
  td.textContent = teks;
  return td;
};

const tbody = document.getElementById("baris");
const hitung = {};
let lulusSemua = 0;

KASUS.forEach((k, i) => {
  const { aktual, lulus } = jalankan(k);
  const tr = document.createElement("tr");
  tr.append(
    sel(i + 1, "No"),
    sel(k.jenis, "Jenis"),
    sel(k.nama, "Kasus"),
    sel(k.masuk, "Masukan", "kode"),
    sel(k.harap.ditolak ? TEKS_DITOLAK : ringkas(k.harap), "Diharapkan", "kode"),
    sel(aktual, "Hasil", "kode"),
    sel(lulus ? "LULUS" : "GAGAL", "Status", lulus ? "lulus" : "gagal")
  );
  tbody.append(tr);
  hitung[k.jenis] = hitung[k.jenis] || { lulus: 0, total: 0 };
  hitung[k.jenis].total++;
  if (lulus) { hitung[k.jenis].lulus++; lulusSemua++; }
});

const rincian = Object.entries(hitung).map(([j, h]) => `${j}: ${h.lulus} dari ${h.total}`).join(" | ");
const ringkasan = document.getElementById("ringkas");
ringkasan.textContent = `${lulusSemua} dari ${KASUS.length} kasus LULUS. ${rincian}`;
ringkasan.className = lulusSemua === KASUS.length ? "ok" : "warn";
