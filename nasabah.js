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
    nama: "Nasabah Uji 01 (Budi)",
    nik: "SIMULASI-NIK-0001",
    alamat: "Jl. Contoh Simulasi No. 1, Blok A",
    tenor: "7 Hari",
    tagihan: 850000,
    fotoKtp: "ktp1.jpg",
    fotoSelfie: "selfie1.jpg",
    pencairan: {
      nama: "Nasabah Uji 01 (Budi)",
      bank: "BCA",
      rekening: "0000-0001-01",
      nominalPokok: 750000
    }
  },
  "081200000002": {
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

// Otomatis mengambil semua nomor dari customers (tetap kompatibel dengan kode lama maupun baru)
const registeredNumbers = Object.keys(customers);

    nik: "SIMULASI-NIK-0006",
    alamat: "Jl. Contoh Simulasi No. 6, Blok C",
    tenor: "14 Hari",
    tagihan: 1700000,
    pencairan: {
      nama: "Nasabah Uji 06 (Nadia)",
      bank: "BRI",
      rekening: "0000-0001-06",
      nominalPokok: 1500000
    }
  },
  "08000000007": {
    nama: "Nasabah Uji 07 (Hendra)",
    nik: "SIMULASI-NIK-0007",
    alamat: "Jl. Contoh Simulasi No. 7, Blok D",
    tenor: "7 Hari",
    tagihan: 575000,
    pencairan: {
      nama: "Nasabah Uji 07 (Hendra)",
      bank: "Mandiri",
      rekening: "0000-0001-07",
      nominalPokok: 500000
    }
  },
  "08000000008": {
    nama: "Nasabah Uji 08 (Lestari)",
    nik: "SIMULASI-NIK-0008",
    alamat: "Jl. Contoh Simulasi No. 8, Blok D",
    tenor: "30 Hari",
    tagihan: 2800000,
    pencairan: {
      nama: "Nasabah Uji 08 (Lestari)",
      bank: "BNI",
      rekening: "0000-0001-08",
      nominalPokok: 2500000
    }
  },
  "08000000009": {
    nama: "Nasabah Uji 09 (Fajar)",
    nik: "SIMULASI-NIK-0009",
    alamat: "Jl. Contoh Simulasi No. 9, Blok E",
    tenor: "14 Hari",
    tagihan: 1360000,
    pencairan: {
      nama: "Nasabah Uji 09 (Fajar)",
      bank: "BCA",
      rekening: "0000-0001-09",
      nominalPokok: 1200000
    }
  },
  "08818114828": {
  nama: "Nasabah Uji 01 (Budi)",
  nik: "SIMULASI-NIK-0001",
  alamat: "Jl. Contoh Simulasi No. 1, Blok A",
  tenor: "7 Hari",
  tagihan: 850000,
  fotoKtp: "ktp1.jpg",
  pencairan: {
    nama: "Nasabah Uji 01 (Budi)",
    bank: "BCA",
    rekening: "0000-0001-01",
    nominalPokok: 750000
  }
},

};

const registeredNumbers = Object.keys(customers);

