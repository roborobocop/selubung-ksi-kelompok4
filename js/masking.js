// Nomor HP dan WA (aturan sama): awalan 08, 62, atau +62 lalu 8, total 10-13 digit jika ditulis dengan 08
// Pemisah yang dikenali: spasi, titik, strip, dan kurung, misalnya 0812.3456.7890 atau (0812) 3456-7890
// Awalan 62 tanpa + hanya dikenali jika cukup panjang, agar NIM 11 digit yang kebetulan berawalan 628 tidak salah baca
const PHONE = /(?<![\w+])\(?(?:\+62|0|62(?=[ .()-]{0,3}8(?:[ .)-]{0,2}\d){9}))[ .()-]{0,3}8(?:[ .)-]{0,2}\d){8,11}(?!\w)/g;
// NIM/NPM: tepat 11 digit berdiri sendiri
const NIM = /(?<![\w+])\d{11}(?!\w)/g;
// Angka sisa: 9 digit atau lebih (boleh dipisah spasi, titik, strip, atau garis miring) yang tidak dikenali sebagai data apa pun
const SISA = /\d{3,}(?:[ ./-]?\d{3,}){2,}/g;
// Isian berlabel, contoh "Nama: ...", "NPM: ...", "HP: ..."
// Isian berakhir di koma, titik koma, baris baru, atau sebelum label berikutnya
// Kata sambung "dan", "serta", atau "&" sebelum label berikutnya tidak ikut menjadi isian
const FIELD = /\b((nama(?:[ \t]+lengkap)?|npm|nim|hp|wa|telp|telepon(?:[ \t]+\d)?)[ \t]*:[ \t]*)([^\n,;]*?)(?=[ \t]*(?:$|[,;]|(?:(?:dan|serta|&)[ \t]+)?\b(?:No\.?[ \t]*)?(?:Nama|NPM|NIM|HP|WA|Telp|Telepon)\b[ \t]*[:+\d]))/gim;

// Parameter tiap isian
const VALID_NAME = /^\p{L}[\p{L}.'’-]*(?:[ \t]+\p{L}[\p{L}.'’-]*)*$/u;
const VALID_PHONE = new RegExp("^(?:" + PHONE.source + ")$");
const VALID_NIM = /^\d{11}$/;

// Kembalikan pesan kesalahan untuk setiap isian berlabel yang tidak sesuai
function validate(text) {
  const errors = [];
  for (const [, , label, value] of text.matchAll(FIELD)) {
    if (!value) continue;
    const key = label.toLowerCase();
    if (key.startsWith("nama")) {
      if (!VALID_NAME.test(value)) errors.push("Nama hanya boleh berisi huruf.");
    } else if (key === "npm" || key === "nim") {
      if (!VALID_NIM.test(value)) errors.push("NPM/NIM harus 11 digit angka, tanpa huruf atau simbol.");
    } else if (!VALID_PHONE.test(value)) {
      errors.push("Nomor HP/WA harus 10-13 digit angka, diawali 08, 62, atau +62 (pemisah boleh spasi, titik, strip, atau kurung).");
    }
  }
  return [...new Set(errors)];
}

// Sisakan huruf pertama tiap kata
function maskName(name) {
  return name.replace(/\p{L}[\p{L}.'’-]*/gu, w => w[0] + w.slice(1).replace(/\p{L}/gu, "*"));
}

// Nomor HP/WA ditulis ulang dengan awalan +62, lalu bagian tengahnya disamarkan
function maskPhone(value) {
  const digits = value.replace(/\D/g, "").replace(/^0/, "62");
  const body = "+" + digits.slice(0, 4) + "*".repeat(digits.length - 6) + digits.slice(-2);
  // Kurung buka yang tidak punya pasangan di dalam nomor (misalnya "(081234567890)") dipertahankan
  return (value.startsWith("(") && !value.includes(")") ? "(" : "") + body;
}

// NIM/NPM: sisakan 2 digit awal dan 2 digit akhir
function maskNim(value) {
  return value.slice(0, 2) + "*".repeat(value.length - 4) + value.slice(-2);
}

function maskText(text) {
  let phones = 0, nims = 0, names = 0;
  const errors = validate(text);
  // Ada isian tidak valid: tidak ada hasil, supaya data asli tidak ikut tersalin
  if (errors.length) return { errors, result: "", names, phones, nims, sisa: 0 };
  // Telepon diproses lebih dulu agar tidak bentrok dengan NIM
  const result = text
    .replace(FIELD, (m, prefix, label, value) => {
      if (!value || !label.toLowerCase().startsWith("nama")) return m;
      names++;
      return prefix + maskName(value);
    })
    .replace(PHONE, m => { phones++; return maskPhone(m); })
    .replace(NIM, m => { nims++; return maskNim(m); });
  // Kontrol tambahan: pindai ulang hasilnya, hitung angka panjang yang masih tersisa
  const sisa = (result.match(SISA) || []).length;
  return { errors, result, names, phones, nims, sisa };
}
