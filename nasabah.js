// @ts-nocheck

const bankLogos = {
  BCA: "LogoBca.svg",
  BRI: "LogoBri.svg",
  BNI: "LogoBni.svg",
  Mandiri: "LogoMandiri.svg",
  BSI: "LogoBsi.svg",
  CIMBNiaga: "LogoCimbNiaga.svg"
};

const customers = {
  "08818114828": {
    status: "LUNAS",
    nama: "Nasabah Uji 01 (Budi)",
    nik: "SIMULASI-NIK-0001",
    alamat: "Jl. Contoh Simulasi No. 1, Jakarta Selatan",
    tenor: "7 Hari",
    tagihan: 2000000,
    fotoKtp: "ktp1.jpg",
    fotoSelfie: "selfie1.jpg",
    pencairan: {
      nama: "Nasabah Uji 01 (Budi)",
      bank: "BCA",
      rekening: "0000-0001-01",
      nominalPokok: 1800000
    }
  },
  "081200000002": {
    status: "LUNAS",
    nama: "Nasabah Uji 02 (Siti)",
    nik: "SIMULASI-NIK-0002",
    alamat: "Jl. Melati Indah No. 12, Jakarta Selatan",
    tenor: "14 Hari",
    tagihan: 1200000,
    fotoKtp: "ktp2.jpg",
    fotoSelfie: "selfie2.jpg",
    pencairan: {
      nama: "Nasabah Uji 02 (Siti)",
      bank: "BRI",
      rekening: "0000-0002-02",
      nominalPokok: 1000000
    }
  },
  "081200000003": {
    status: "BELUM_BAYAR",
    nama: "Nasabah Uji 03 (Andi)",
    nik: "SIMULASI-NIK-0003",
    alamat: "Jl. Merdeka Raya No. 8, Bandung",
    tenor: "7 Hari",
    tagihan: 600000,
    fotoKtp: "ktp3.jpg",
    fotoSelfie: "selfie3.jpg",
    pencairan: {
      nama: "Nasabah Uji 03 (Andi)",
      bank: "BNI",
      rekening: "0000-0003-03",
      nominalPokok: 500000
    }
  },
  "081200000004": {
    status: "LUNAS",
    nama: "Nasabah Uji 04 (Dewi)",
    nik: "SIMULASI-NIK-0004",
    alamat: "Jl. Anggrek Bulan No. 45, Surabaya",
    tenor: "14 Hari",
    tagihan: 1750000,
    fotoKtp: "ktp4.jpg",
    fotoSelfie: "selfie4.jpg",
    pencairan: {
      nama: "Nasabah Uji 04 (Dewi)",
      bank: "Mandiri",
      rekening: "0000-0004-04",
      nominalPokok: 1500000
    }
  },
  "081200000005": {
    status: "BELUM_BAYAR",
    nama: "Nasabah Uji 05 (Rizky)",
    nik: "SIMULASI-NIK-0005",
    alamat: "Jl. Kenanga Putih No. 19, Yogyakarta",
    tenor: "7 Hari",
    tagihan: 950000,
    fotoKtp: "ktp5.jpg",
    fotoSelfie: "selfie5.jpg",
    pencairan: {
      nama: "Nasabah Uji 05 (Rizky)",
      bank: "BCA",
      rekening: "0000-0005-05",
      nominalPokok: 800000
    }
  },
  "081200000006": {
    status: "BELUM_BAYAR",
    nama: "Nasabah Uji 06 (Nurul)",
    nik: "SIMULASI-NIK-0006",
    alamat: "Jl. Mawar Merah No. 3, Semarang",
    tenor: "21 Hari",
    tagihan: 2300000,
    fotoKtp: "ktp6.jpg",
    fotoSelfie: "selfie6.jpg",
    pencairan: {
      nama: "Nasabah Uji 06 (Nurul)",
      bank: "BSI",
      rekening: "0000-0006-06",
      nominalPokok: 2000000
    }
  },
  "081200000007": {
    status: "LUNAS",
    nama: "Nasabah Uji 07 (Hendra)",
    nik: "SIMULASI-NIK-0007",
    alamat: "Jl. Diponegoro No. 27, Medan",
    tenor: "14 Hari",
    tagihan: 1400000,
    fotoKtp: "ktp7.jpg",
    fotoSelfie: "selfie7.jpg",
    pencairan: {
      nama: "Nasabah Uji 07 (Hendra)",
      bank: "BRI",
      rekening: "0000-0007-07",
      nominalPokok: 1200000
    }
  },
  "081200000008": {
    status: "BELUM_BAYAR",
    nama: "Nasabah Uji 08 (Rina)",
    nik: "SIMULASI-NIK-0008",
    alamat: "Jl. Sudirman Kav. 10, Makassar",
    tenor: "7 Hari",
    tagihan: 720000,
    fotoKtp: "ktp8.jpg",
    fotoSelfie: "selfie8.jpg",
    pencairan: {
      nama: "Nasabah Uji 08 (Rina)",
      bank: "CIMBNiaga",
      rekening: "0000-0008-08",
      nominalPokok: 600000
    }
  },
  "081200000009": {
    status: "LUNAS",
    nama: "Nasabah Uji 09 (Fajar)",
    nik: "SIMULASI-NIK-0009",
    alamat: "Jl. Ahmad Yani No. 88, Palembang",
    tenor: "30 Hari",
    tagihan: 3450000,
    fotoKtp: "ktp9.jpg",
    fotoSelfie: "selfie9.jpg",
    pencairan: {
      nama: "Nasabah Uji 09 (Fajar)",
      bank: "Mandiri",
      rekening: "0000-0009-09",
      nominalPokok: 3000000
    }
  },
  "081200000010": {
    status: "BELUM_BAYAR",
    nama: "Nasabah Uji 10 (Ayu)",
    nik: "SIMULASI-NIK-0010",
    alamat: "Jl. Gatot Subroto No. 5, Denpasar",
    tenor: "14 Hari",
    tagihan: 1150000,
    fotoKtp: "ktp10.jpg",
    fotoSelfie: "selfie10.jpg",
    pencairan: {
      nama: "Nasabah Uji 10 (Ayu)",
      bank: "BCA",
      rekening: "0000-0010-10",
      nominalPokok: 1000000
    }
  }
};

// Otomatis mendaftarkan seluruh nomor HP dari daftar customers
const registeredNumbers = Object.keys(customers);

// Fungsi pembantu untuk mencocokkan nomor HP (baik diketik 08... maupun 8...)
function cariDataNasabah(inputNomor) {
  let bersih = String(inputNomor || "").replace(/\D/g, "");
  if (bersih.startsWith("62")) {
    bersih = "0" + bersih.slice(2);
  } else if (bersih.startsWith("8")) {
    bersih = "0" + bersih;
  }
  return customers[bersih] || null;
}
