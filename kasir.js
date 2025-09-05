class Barang {
  constructor(id, nama, harga) {
    this.id = id;
    this.nama = nama;
    this.harga = harga;
  }
}

class Kasir {
  constructor() {
    this.daftarBelanja = [];
  }

  tambahBarang(barang, jumlah) {
    this.daftarBelanja.push({
      nama: barang.nama,
      harga: barang.harga,
      jumlah,
      total: barang.harga * jumlah,
    });
  }

  hapusBarang(nama) {
    this.daftarBelanja = this.daftarBelanja.filter(
      (b) => b.nama.toLowerCase() !== nama.toLowerCase()
    );
  }

  hitungTotal() {
    return this.daftarBelanja.reduce((acc, b) => acc + b.total, 0);
  }

  cetakStruk() {
    if (this.daftarBelanja.length === 0) {
      return "Belum ada barang.";
    }
    let struk = this.daftarBelanja
      .map((b) => `${b.nama} x${b.jumlah} = Rp${b.total}`)
      .join("\n");
    struk += `\nTOTAL = Rp${this.hitungTotal()}`;
    return struk;
  }
}

const databaseBarang = [
  new Barang(1, "Indomie", 5000),
  new Barang(2, "Kopi Sachet", 10000),
  new Barang(3, "Teh Botol", 7000),
  new Barang(4, "Roti", 12000),
  new Barang(5, "Air Mineral", 4000),
];

module.exports = { Barang, Kasir, databaseBarang };
