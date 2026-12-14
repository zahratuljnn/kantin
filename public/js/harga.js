// Perhitungan harga di BROWSER, untuk ditampilkan ke pembeli sebelum memesan.
// Aturan lengkap ada di README.md bagian "Aturan Harga".

const PAJAK_PERSEN = 0.1; // pajak 10%
const BIAYA_LAYANAN = 2000; // biaya layanan per pesanan
const MAKS_DISKON = 10000; // diskon mahasiswa maksimal per pesanan

// keranjang: [{ id, nama, harga, jumlah }], mahasiswa: true/false
function hitungRincianBrowser(keranjang, mahasiswa = false) {
  if (keranjang.length === 0) {
    return { subtotal: 0, diskon: 0, pajak: 0, biaya_layanan: 0, total: 0 };
  }

  const subtotal = keranjang.reduce((jml, item) => jml + item.harga * item.jumlah, 0);
  // Diskon dari subtotal, dibulatkan ke bawah, maksimal Rp10.000.
  const diskon = mahasiswa === true ? Math.min(Math.floor(subtotal / 10), MAKS_DISKON) : 0;

  // Pajak dihitung setelah diskon. Biaya layanan tidak didiskon.
  const pajak = Math.round((subtotal - diskon) * PAJAK_PERSEN);
  const total = subtotal - diskon + pajak + BIAYA_LAYANAN;

  return { subtotal, diskon, pajak, biaya_layanan: BIAYA_LAYANAN, total };
}

function formatRupiah(angka) {
  return "Rp" + Number(angka).toLocaleString("id-ID");
}
