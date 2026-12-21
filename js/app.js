const $ = id => document.getElementById(id);

// Halaman Cara Kerja: tampilkan pola yang benar-benar dipakai
if ($("regexPhone")) {
  $("regexName").textContent = VALID_NAME.toString();
  $("regexPhone").textContent = PHONE.toString();
  $("regexNim").textContent = NIM.toString();
  $("regexSisa").textContent = SISA.toString();
}

// Halaman utama
if ($("input")) {
  let masked = "";

  const setStatus = (text, type) => {
    $("status").textContent = text;
    $("status").className = type || "";
  };
  const setCounts = (names, phones, nims) => {
    $("count").textContent = `${names} nama, ${phones} telepon, ${nims} NIM`;
  };
  // Hasil lama dihapus setiap input berubah, supaya tidak salah salin
  const reset = () => {
    masked = "";
    $("output").textContent = "";
    setCounts(0, 0, 0);
    setStatus("");
  };

  $("mask").onclick = () => {
    reset();
    const text = $("input").value;
    if (!text.trim()) return setStatus("Input tidak boleh kosong.", "warn");

    const { errors, result, phones, nims, names, sisa } = maskText(text);
    if (errors.length) return setStatus("Ditolak. " + errors.join(" "), "warn");
    if (names + phones + nims === 0) {
      if (sisa) return setStatus(`Tidak ada data yang dikenali, tetapi ada ${sisa} angka panjang (9 digit atau lebih). Periksa sendiri sebelum dibagikan.`, "warn");
      return setStatus("Tidak ada data terdeteksi.", "warn");
    }

    masked = result;
    $("output").textContent = result;
    setCounts(names, phones, nims);

    // Peringatan angka sisa: ada angka panjang yang tidak dikenali dan belum tersamarkan
    if (sisa) {
      return setStatus(`Selesai, tetapi masih ada ${sisa} angka panjang (9 digit atau lebih) yang tidak dikenali dan belum tersamarkan. Periksa hasilnya sebelum dibagikan. Teks asli tidak dihapus supaya bisa diperbaiki.`, "warn");
    }
    // Opsi: teks asli dihapus dari layar agar tidak tertinggal untuk di-screenshot
    if ($("wipe").checked) {
      $("input").value = "";
      return setStatus("Selesai. Teks asli sudah dihapus dari layar. Periksa hasilnya sebelum dibagikan.", "ok");
    }
    setStatus("Selesai. Periksa hasilnya sebelum dibagikan, dan jangan screenshot teks asli.", "ok");
  };

  $("sample").onclick = () => {
    reset();
    $("input").value = "Nama: Budi Contoh\nNPM: 99000000001\nHP: 081234567890\nWA: +62 812-0000-1234";
  };
  $("clear").onclick = () => { reset(); $("input").value = ""; };
  $("input").oninput = reset;

  // Yang disalin dan dibagikan hanya hasil penyamaran
  $("copy").onclick = async () => {
    if (!masked) return setStatus("Belum ada hasil untuk disalin.", "warn");
    try {
      await navigator.clipboard.writeText(masked);
      setStatus("Hasil penyamaran disalin.", "ok");
    } catch {
      setStatus("Gagal menyalin otomatis. Blok teks hasil lalu salin manual.", "warn");
    }
  };

  $("share").onclick = async () => {
    if (!masked) return setStatus("Belum ada hasil untuk dibagikan.", "warn");
    if (!navigator.share) return setStatus("Browser ini tidak mendukung Bagikan. Gunakan tombol Salin.", "warn");
    try { await navigator.share({ text: masked }); }
    catch (e) { if (e.name !== "AbortError") setStatus("Gagal membagikan. Gunakan tombol Salin.", "warn"); }
  };
}
