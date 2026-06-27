// Fungsi untuk memuat dan menghitung ulang seluruh data dari localStorage (Brankas Bersama)
function muatDataLaporan() {
    // 🔥 PERBAIKAN KUNCI: Sekarang sudah sama-sama pakai "brankas_struk_bersama"
    const listTransaksi = JSON.parse(localStorage.getItem("brankas_struk_bersama")) || [];
    const tbody = document.getElementById("baris-transaksi");
    
    // Reset tampilan tabel
    tbody.innerHTML = "";
    
    let totalNota = listTransaksi.length;
    let totalOmzet = 0;

    if (listTransaksi.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: #9ca3af; font-style: italic;">Belum ada data struk yang masuk...</td></tr>`;
    } else {
        // Susun baris tabel dari data transaksi
        listTransaksi.forEach((transaksi, index) => {
            totalOmzet += transaksi.total;
            
            // Menggabungkan rincian nama menu jualan agar rapi di tabel
            let detailBarang = transaksi.item.map(i => `${i.nama} (${i.jumlah}x)`).join(", ");
            
            tbody.innerHTML += `
                <tr>
                    <td>${transaksi.waktu.split(" ")[1] || transaksi.waktu}</td>
                    <td style="font-family: monospace; font-weight: 600; color: #60a5fa;">${transaksi.id}</td>
                    <td>${detailBarang}</td>
                    <td style="font-weight: 600; color: #34d399;">Rp ${transaksi.total.toLocaleString('id-ID')}</td>
                    <td style="text-align: center;">
                        <button onclick="editTransaksi(${index})" class="btn-aksi btn-edit">✏️ Edit</button>
                        <button onclick="hapusTransaksi(${index})" class="btn-aksi btn-hapus">❌ Hapus</button>
                    </td>
                </tr>
            `;
        });
    }

    // Hitung profit bersih (estimasi keuntungan 30%)
    let totalProfit = totalOmzet * 0.3;

    // Update angka di Kartu Indikator Atas
    document.getElementById("total-pembeli").innerText = totalNota + " Nota";
    document.getElementById("total-omzet").innerText = "Rp " + totalOmzet.toLocaleString('id-ID');
    document.getElementById("total-untung").innerText = "Rp " + totalProfit.toLocaleString('id-ID');
}

// 🔥 FITUR EDIT NOMINAL TOTAL TRANSAKSI
function editTransaksi(index) {
    const listTransaksi = JSON.parse(localStorage.getItem("brankas_struk_bersama")) || [];
    const transaksi = listTransaksi[index];
    
    // Tampilkan pop-up input untuk memasukkan nominal baru
    let nominalBaru = prompt(`Edit Total Bayar untuk Struk ID: ${transaksi.id}\n\nMasukkan nominal baru (angka saja):`, transaksi.total);
    
    if (nominalBaru !== null) {
        let nominalAngka = parseInt(nominalBaru.replace(/\D/g, ''));
        
        if (!isNaN(nominalAngka) && nominalAngka >= 0) {
            // Update nominal total di dalam data brankas
            listTransaksi[index].total = nominalAngka;
            
            // Simpan kembali ke brankas bersama
            localStorage.setItem("brankas_struk_bersama", JSON.stringify(listTransaksi));
            
            // Refresh tabel & hitung ulang omzet otomatis
            muatDataLaporan();
            alert("Data transaksi berhasil diperbarui!");
        } else {
            alert("Gagal! Nominal yang kamu masukkan tidak valid.");
        }
    }
}

// 🔥 FITUR HAPUS SATU BARIS TRANSAKSI
function hapusTransaksi(index) {
    const listTransaksi = JSON.parse(localStorage.getItem("brankas_struk_bersama")) || [];
    
    if (confirm(`Apakah kamu yakin ingin menghapus data nota ini dari brankas?`)) {
        // Hapus data berdasarkan urutan index-nya
        listTransaksi.splice(index, 1);
        
        // Simpan sisa data kembali ke brankas bersama
        localStorage.setItem("brankas_struk_bersama", JSON.stringify(listTransaksi));
        
        // Refresh tabel & hitung ulang omzet otomatis
        muatDataLaporan();
    }
}

// FUNGSI KOSONGKAN SEMUA RIWAYAT
function hapusSemuaRiwayat() {
    if (confirm("PERINGATAN!\nApakah Anda yakin ingin menghapus seluruh data di dalam brankas? Data tidak bisa dikembalikan.")) {
        localStorage.removeItem("brankas_struk_bersama");
        muatDataLaporan();
    }
}

// Jalankan fungsi otomatis saat halaman laporan dibuka
window.onload = muatDataLaporan;
