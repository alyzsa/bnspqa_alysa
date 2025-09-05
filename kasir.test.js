const { Kasir, databaseBarang } = require("./kasir");

describe("Pengujian Unit Program", () => {
  let kasir;

  beforeEach(() => {
    kasir = new Kasir();
  });

  test("tambahBarang harus menambah barang ke daftarBelanja", () => {
    kasir.tambahBarang(databaseBarang[0], 2);
    expect(kasir.daftarBelanja.length).toBe(1);
    expect(kasir.hitungTotal()).toBe(10000);
  });

  test("hapusBarang harus menghapus barang dari daftarBelanja", () => {
    kasir.tambahBarang(databaseBarang[0], 2);
    kasir.hapusBarang("Indomie");
    expect(kasir.daftarBelanja.length).toBe(0);
  });

  test("hitungTotal harus mengembalikan total harga belanja", () => {
    kasir.tambahBarang(databaseBarang[1], 1); 
    kasir.tambahBarang(databaseBarang[2], 2); 
    expect(kasir.hitungTotal()).toBe(10000 + 14000);
  });

  test("cetakStruk menampilkan struk yang sesuai", () => {
    kasir.tambahBarang(databaseBarang[0], 1);
    expect(kasir.cetakStruk()).toContain("Indomie x1 = Rp5000");
  });
});

describe("Pengujian Integrasi Program", () => {
  test("alur tambah, hapus, lalu cetak struk", () => {
    const kasir = new Kasir();
    kasir.tambahBarang(databaseBarang[0], 2); 
    expect(kasir.hitungTotal()).toBe(10000);

    kasir.hapusBarang("Indomie");
    expect(kasir.hitungTotal()).toBe(0);

    expect(kasir.cetakStruk()).toBe("Belum ada barang.");
  });
});

describe("Pengujian Sistem", () => {
  test("menangani daftar kosong", () => {
    const kasir = new Kasir();
    expect(kasir.cetakStruk()).toBe("Belum ada barang.");
  });

  test("menangani banyak barang", () => {
    const kasir = new Kasir();
    kasir.tambahBarang(databaseBarang[0], 1);
    kasir.tambahBarang(databaseBarang[1], 1);
    expect(kasir.hitungTotal()).toBe(5000 + 10000);
  });
});

describe("Pengujian Stress Test", () => {
  test("tambah 1000 barang tidak menyebabkan crash", () => {
    const kasir = new Kasir();
    for (let i = 0; i < 1000; i++) {
      kasir.tambahBarang(databaseBarang[0], 1);
    }
    expect(kasir.daftarBelanja.length).toBe(1000);
    expect(kasir.hitungTotal()).toBe(5000 * 1000);
  });
});

describe("Profiling Program", () => {
  test("ukur waktu eksekusi tambahBarang", () => {
    const kasir = new Kasir();
    console.time("Profiling Tambah Barang");
    kasir.tambahBarang(databaseBarang[0], 1000);
    console.timeEnd("Profiling Tambah Barang");
    expect(kasir.daftarBelanja.length).toBe(1);
  });

  test("ukur waktu eksekusi cetakStruk", () => {
    const kasir = new Kasir();
    kasir.tambahBarang(databaseBarang[0], 1000);
    console.time("Profiling Cetak Struk");
    kasir.cetakStruk();
    console.timeEnd("Profiling Cetak Struk");
    expect(kasir.hitungTotal()).toBe(5000 * 1000);
  });
});
