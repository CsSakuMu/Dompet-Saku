// @ts-nocheck

const bankLogos = {
  BCA: "LogoBca.svg",
  BRI: "LogoBri.svg",
  BNI: "LogoBni.svh",
  Mandiri: "LogoMandiri.svg",
  BSI: "LogoBsi.svg",
  CIMBniaga:"LogoCimbNiaga",
};

const customers = {
  "08818114828": {
    nama: "Nasabah Uji 01 (Budi)",
    nik: "SIMULASI-NIK-0001",
    alamat: "Jl. Contoh Simulasi No. 1, Blok A",
    tenor: "14 Hari",
    tagihan: 850000,
    pencairan: {
      nama: "Nasabah Uji 01 (Budi)",
      bank: "BCA",
      rekening: "0000-0001-01",
      nominalPokok: 750000
    }
  },
  "08000000002": {
    nama: "Nasabah Uji 02 (Siti)",
    nik: "SIMULASI-NIK-0002",
    alamat: "Jl. Contoh Simulasi No. 2, Blok A",
    tenor: "30 Hari",
    tagihan: 1500000,
    pencairan: {
      nama: "Nasabah Uji 02 (Siti)",
      bank: "BRI",
      rekening: "0000-0001-02",
      nominalPokok: 1350000
    }
  },
  "08000000003": {
    nama: "Nasabah Uji 03 (Agus)",
    nik: "SIMULASI-NIK-0003",
    alamat: "Jl. Contoh Simulasi No. 3, Blok B",
    tenor: "7 Hari",
    tagihan: 1120000,
    pencairan: {
      nama: "Nasabah Uji 03 (Agus)",
      bank: "BNI",
      rekening: "0000-0001-03",
      nominalPokok: 1000000
    }
  },
  "08000000004": {
    nama: "Nasabah Uji 04 (Rina)",
    nik: "SIMULASI-NIK-0004",
    alamat: "Jl. Contoh Simulasi No. 4, Blok B",
    tenor: "14 Hari",
    tagihan: 2250000,
    pencairan: {
      nama: "Nasabah Uji 04 (Rina)",
      bank: "Mandiri",
      rekening: "0000-0001-04",
      nominalPokok: 2000000
    }
  },
  "08000000005": {
    nama: "Nasabah Uji 05 (Dedi)",
    nik: "SIMULASI-NIK-0005",
    alamat: "Jl. Contoh Simulasi No. 5, Blok C",
    tenor: "30 Hari",
    tagihan: 3300000,
    pencairan: {
      nama: "Nasabah Uji 05 (Dedi)",
      bank: "BCA",
      rekening: "0000-0001-05",
      nominalPokok: 3000000
    }
  },
  "08000000006": {
    nama: "Nasabah Uji 06 (Nadia)",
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

