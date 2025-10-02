// Menunggu hingga seluruh konten halaman dimuat sebelum menjalankan skrip
document.addEventListener('DOMContentLoaded', () => {

    // Mendapatkan elemen-elemen dari HTML
    const formAbsensi = document.getElementById('form-absensi');
    const inputNama = document.getElementById('nama-siswa');
    const daftarHadir = document.getElementById('daftar-hadir');
    const tombolHapus = document.getElementById('hapus-data');

    // Kunci untuk menyimpan data di Local Storage
    const STORAGE_KEY = 'data_absensi_siswa';

    // Fungsi untuk mendapatkan data dari Local Storage
    const ambilDataDariStorage = () => {
        const dataJSON = localStorage.getItem(STORAGE_KEY);
        // Jika ada data, ubah dari JSON ke array. Jika tidak, kembalikan array kosong.
        return dataJSON ? JSON.parse(dataJSON) : [];
    };

    // Fungsi untuk menyimpan data ke Local Storage
    const simpanDataKeStorage = (data) => {
        // Ubah data array ke format JSON sebelum disimpan
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    };

    // Fungsi untuk menampilkan (merender) daftar kehadiran ke halaman
    const renderDaftarHadir = () => {
        // Ambil data terbaru dari storage
        const dataAbsensi = ambilDataDariStorage();
        
        // Kosongkan daftar sebelum menampilkan yang baru
        daftarHadir.innerHTML = '';

        if (dataAbsensi.length === 0) {
            daftarHadir.innerHTML = '<li>Belum ada yang hadir.</li>';
            return;
        }

        // Loop melalui setiap data absensi dan buat elemen list (li)
        dataAbsensi.forEach(siswa => {
            const listItem = document.createElement('li');
            
            // Format waktu agar lebih mudah dibaca
            const waktuFormatted = new Date(siswa.waktu).toLocaleString('id-ID', {
                dateStyle: 'medium',
                timeStyle: 'short'
            });

            listItem.innerHTML = `
                <span class="nama">${siswa.nama}</span>
                <span class="waktu">Hadir pada: ${waktuFormatted}</span>
            `;
            daftarHadir.appendChild(listItem);
        });
    };

    // Event listener untuk form saat disubmit
    formAbsensi.addEventListener('submit', (event) => {
        // Mencegah halaman refresh saat form disubmit
        event.preventDefault();

        // Ambil nama dari input dan hapus spasi di awal/akhir
        const namaSiswa = inputNama.value.trim();

        // Validasi jika nama tidak diisi
        if (namaSiswa === '') {
            alert('Nama tidak boleh kosong!');
            return;
        }

        // Buat objek data absensi baru
        const absensiBaru = {
            nama: namaSiswa,
            waktu: new Date().toISOString() // Simpan waktu dalam format standar
        };

        // Ambil data yang sudah ada, tambahkan data baru
        const dataAbsensi = ambilDataDariStorage();
        dataAbsensi.push(absensiBaru);

        // Simpan kembali data yang sudah diperbarui ke storage
        simpanDataKeStorage(dataAbsensi);

        // Tampilkan ulang daftar kehadiran
        renderDaftarHadir();

        // Kosongkan input field setelah berhasil
        inputNama.value = '';
    });

    // Event listener untuk tombol hapus data
    tombolHapus.addEventListener('click', () => {
        // Konfirmasi sebelum menghapus
        const konfirmasi = confirm('Apakah Anda yakin ingin menghapus semua data absensi?');

        if (konfirmasi) {
            // Hapus data dari Local Storage
            localStorage.removeItem(STORAGE_KEY);
            // Tampilkan ulang daftar (sekarang akan kosong)
            renderDaftarHadir();
        }
    });

    // Panggil fungsi render saat halaman pertama kali dimuat
    // untuk menampilkan data yang mungkin sudah tersimpan sebelumnya
    renderDaftarHadir();
});