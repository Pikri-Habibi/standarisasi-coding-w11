const ShoppingCart = require("../src/ShoppingCart");

describe("ShoppingCart", () => {
  let cart;

  const product = {
    id: 1,
    name: "Laptop",
    price: 10000000,
  };

  beforeEach(() => {
    cart = new ShoppingCart();
  });

  test("1. Membuat keranjang kosong", () => {
    expect(cart.getItemCount()).toBe(0);
  });

  test("2. Menambahkan produk", () => {
    cart.addItem(product);
    expect(cart.getItemCount()).toBe(1);
  });

  test("3. Menambahkan beberapa produk", () => {
    cart.addItem(product, 3);
    expect(cart.getItemCount()).toBe(3);
  });

  test("4. Menambahkan produk yang sama", () => {
    cart.addItem(product, 2);
    cart.addItem(product, 3);
    expect(cart.getItemCount()).toBe(5);
  });

  test("5. Menolak item kosong", () => {
    expect(() => cart.addItem(null)).toThrow("Item tidak valid");
  });

  test("6. Menolak ID atau nama kosong", () => {
    expect(() => cart.addItem({ id: 1, price: 100 })).toThrow(
      "ID dan nama produk wajib diisi",
    );
  });

  test("7. Menolak harga negatif", () => {
    expect(() => cart.addItem({ id: 2, name: "Mouse", price: -100 })).toThrow(
      "Harga produk tidak valid",
    );
  });

  test("8. Menolak harga bukan angka", () => {
    expect(() =>
      cart.addItem({ id: 2, name: "Mouse", price: "mahal" }),
    ).toThrow("Harga produk tidak valid");
  });

  test("9. Menolak jumlah nol", () => {
    expect(() => cart.addItem(product, 0)).toThrow(
      "Jumlah produk harus bilangan bulat positif",
    );
  });

  test("10. Menolak jumlah negatif", () => {
    expect(() => cart.addItem(product, -1)).toThrow(
      "Jumlah produk harus bilangan bulat positif",
    );
  });

  test("11. Menolak jumlah desimal", () => {
    expect(() => cart.addItem(product, 1.5)).toThrow(
      "Jumlah produk harus bilangan bulat positif",
    );
  });

  test("12. Menghapus produk", () => {
    cart.addItem(product);
    cart.removeItem(1);
    expect(cart.getItemCount()).toBe(0);
  });

  test("13. Menolak penghapusan produk yang tidak ditemukan", () => {
    expect(() => cart.removeItem(99)).toThrow("Produk tidak ditemukan");
  });

  test("14. Menghitung subtotal", () => {
    cart.addItem(product, 2);
    expect(cart.calculateSubtotal()).toBe(20000000);
  });

  test("15. Menghitung total dengan diskon dan pajak", () => {
    cart.addItem(product);
    expect(cart.calculateTotal(0.1, 0.1)).toBe(9900000);
  });

  test("16. Menolak diskon di atas 1", () => {
    expect(() => cart.calculateTotal(1.5, 0)).toThrow(
      "Diskon harus antara 0 dan 1",
    );
  });

  test("17. Menolak pajak negatif", () => {
    expect(() => cart.calculateTotal(0, -0.1)).toThrow(
      "Pajak harus antara 0 dan 1",
    );
  });

  test("18. Mengembalikan salinan daftar produk", () => {
    cart.addItem(product);
    const items = cart.getItems();
    items.pop();
    expect(cart.getItemCount()).toBe(1);
  });

  test("19. Menghapus semua produk", () => {
    cart.addItem(product);
    cart.clear();
    expect(cart.getItemCount()).toBe(0);
  });

  test("20. Mendukung chaining method", () => {
    const result = cart.addItem(product).clear();
    expect(result).toBe(cart);
  });
});
