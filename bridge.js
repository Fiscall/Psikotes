/**
 * bridge.js - Skrip Penghubung antara Web Tes Anak dan Portal Utama
 */
(function () {
  const urlParams = new URLSearchParams(window.location.search);

  // Data kandidat yang dikirim dari Portal Utama
  window.KANDIDAT_PORTAL = {
    token: urlParams.get("token") || "",
    modul: urlParams.get("modul") || "",
    nama: urlParams.get("nama") || "",
    nik: urlParams.get("nik") || "",
    hp: urlParams.get("hp") || "",
    email: urlParams.get("email") || "",
    posisi: urlParams.get("posisi") || ""
  };

  // Fungsi untuk memberi sinyal ke Portal Utama bahwa tes ini sudah selesai (DONE)
  window.selesaikanModulTes = function (kodeModulOpsional) {
    const modulSelesai = kodeModulOpsional || window.KANDIDAT_PORTAL.modul;
    if (window.parent && window.parent !== window) {
      window.parent.postMessage(
        {
          type: "PSIKOTES_MODULE_DONE",
          modul: modulSelesai
        },
        "*"
      );
    } else {
      alert("Tes selesai! Data telah tersimpan.");
    }
  };
})();
