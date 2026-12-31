// @ts-nocheck

// Format angka ke Rupiah
const rupiah = value => new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0
}).format(value);

// Fungsi mengisi seluruh data nasabah & bukti pencairan otomatis saat login
function loadCustomerToUI(phone) {
  const data = customers[phone];
  if (!data) return;

  // 1. Isi Data Nasabah & Tenor
  if (document.getElementById("custName")) {
    document.getElementById("custName").textContent = data.nama;
  }
  if (document.getElementById("custNik")) {
    document.getElementById("custNik").textContent = data.nik;
  }
  if (document.getElementById("custAddress")) {
    document.getElementById("custAddress").textContent = data.alamat;
  }
  if (document.getElementById("homeTenor")) {
    document.getElementById("homeTenor").textContent = data.tenor;
  }

  // 2. Isi Tagihan (Beranda, Pesanan, Pembayaran)
  const formattedTagihan = rupiah(data.tagihan);
  if (document.getElementById("homeBillAmount")) {
    document.getElementById("homeBillAmount").textContent = formattedTagihan;
  }
  if (document.getElementById("homeBillDetail")) {
    document.getElementById("homeBillDetail").textContent = formattedTagihan;
  }
  if (document.getElementById("orderAmount")) {
    document.getElementById("orderAmount").textContent = formattedTagihan;
  }
  if (document.getElementById("paymentBillAmount")) {
    document.getElementById("paymentBillAmount").textContent = formattedTagihan;
  }

  // 3. Isi Bukti Pencairan & Logo Bank
  if (document.getElementById("disburseName")) {
    document.getElementById("disburseName").textContent = data.pencairan.nama;
  }
  if (document.getElementById("disburseAccount")) {
    document.getElementById("disburseAccount").textContent = data.pencairan.rekening;
  }
  if (document.getElementById("disburseAmount")) {
    document.getElementById("disburseAmount").textContent = rupiah(data.pencairan.nominalPokok);
  }

  const logoEl = document.getElementById("disburseBankLogo");
  if (logoEl && bankLogos[data.pencairan.bank]) {
    logoEl.src = bankLogos[data.pencairan.bank];
    logoEl.alt = data.pencairan.bank;
  }
}
