class ShoppingCart {
  constructor() {
    this.items = [];
  }

  addItem(item, quantity = 1) {
    if (!item || typeof item !== "object") {
      throw new Error("Item tidak valid");
    }

    if (!item.id || !item.name) {
      throw new Error("ID dan nama produk wajib diisi");
    }

    if (!Number.isFinite(item.price) || item.price < 0) {
      throw new Error("Harga produk tidak valid");
    }

    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new Error("Jumlah produk harus bilangan bulat positif");
    }

    const existing = this.items.find((i) => i.id === item.id);

    if (existing) {
      existing.quantity += quantity;
    } else {
      this.items.push({ ...item, quantity });
    }

    return this;
  }

  removeItem(productId) {
    const index = this.items.findIndex((item) => item.id === productId);

    if (index === -1) {
      throw new Error("Produk tidak ditemukan");
    }

    this.items.splice(index, 1);
    return this;
  }

  calculateSubtotal() {
    return this.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );
  }

  calculateTotal(discountRate = 0, taxRate = 0) {
    if (
      !Number.isFinite(discountRate) ||
      discountRate < 0 ||
      discountRate > 1
    ) {
      throw new Error("Diskon harus antara 0 dan 1");
    }

    if (!Number.isFinite(taxRate) || taxRate < 0 || taxRate > 1) {
      throw new Error("Pajak harus antara 0 dan 1");
    }

    const discounted = this.calculateSubtotal() * (1 - discountRate);
    return discounted * (1 + taxRate);
  }

  getItemCount() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  getItems() {
    return this.items.map((item) => ({ ...item }));
  }

  clear() {
    this.items = [];
    return this;
  }
}

module.exports = ShoppingCart;
