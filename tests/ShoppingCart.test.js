const ShoppingCart = require('../src/ShoppingCart');

describe('ShoppingCart', () => {
  let cart;

  beforeEach(() => {
    cart = new ShoppingCart();
  });

  // ===== addItem =====
  describe('addItem', () => {
    test('should add item when valid item given', () => {
      // Arrange
      const item = { name: 'Book', price: 50000 };

      // Act
      cart.addItem(item);

      // Assert
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0].name).toBe('Book');
    });

    test('should increment quantity when same item added twice', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000 });

      // Act
      cart.addItem({ name: 'Book', price: 50000 });
      cart.addItem({ name: 'Book', price: 50000, quantity: 2 });

      // Assert
      expect(cart.items[0].quantity).toBe(4);
    });

    test('should throw error when item has no name', () => {
      // Arrange & Act & Assert
      expect(() => cart.addItem({ price: 1000 })).toThrow('Invalid item');
    });

    test('should throw error when price is negative', () => {
      // Arrange & Act & Assert
      expect(() => cart.addItem({ name: 'X', price: -1 })).toThrow(
        'Price cannot be negative'
      );
    });
  });

  // ===== removeItem =====
  describe('removeItem', () => {
    test('should remove item when existing item name given', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000 });

      // Act
      cart.removeItem('Book');

      // Assert
      expect(cart.items).toHaveLength(0);
    });

    test('should throw error when removing non-existent item', () => {
      // Arrange & Act & Assert
      expect(() => cart.removeItem('Ghost')).toThrow('Item not found');
    });
  });

  // ===== calculateSubtotal =====
  describe('calculateSubtotal', () => {
    test('should return 0 when cart is empty', () => {
      // Arrange & Act
      const subtotal = cart.calculateSubtotal();

      // Assert
      expect(subtotal).toBe(0);
    });

    test('should sum price times quantity for all items', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000, quantity: 2 });
      cart.addItem({ name: 'Pen', price: 10000 });

      // Act
      const subtotal = cart.calculateSubtotal();

      // Assert
      expect(subtotal).toBe(110000);
    });
  });

  // ===== calculateTotal =====
  describe('calculateTotal', () => {
    test('should return subtotal when no discount and no tax', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 100000 });

      // Act
      const total = cart.calculateTotal();

      // Assert
      expect(total).toBe(100000);
    });

    test('should apply discount correctly', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 100000 });

      // Act
      const total = cart.calculateTotal(0.1);

      // Assert
      expect(total).toBe(90000);
    });

    test('should apply discount then tax correctly', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 100000 });

      // Act (100000 * 0.9 = 90000, * 1.11 = 99900)
      const total = cart.calculateTotal(0.1, 0.11);

      // Assert
      expect(total).toBe(99900);
    });

    test('should throw error when discount out of range', () => {
      // Arrange & Act & Assert
      expect(() => cart.calculateTotal(1.5)).toThrow('Invalid discount rate');
    });

    test('should throw error when tax out of range', () => {
      // Arrange & Act & Assert
      expect(() => cart.calculateTotal(0, -0.1)).toThrow('Invalid tax rate');
    });
  });

  // ===== getItemCount =====
  describe('getItemCount', () => {
    test('should return 0 when cart empty', () => {
      // Arrange & Act
      const count = cart.getItemCount();

      // Assert
      expect(count).toBe(0);
    });

    test('should sum all quantities', () => {
      // Arrange
      cart.addItem({ name: 'A', price: 1, quantity: 3 });
      cart.addItem({ name: 'B', price: 1, quantity: 2 });

      // Act
      const count = cart.getItemCount();

      // Assert
      expect(count).toBe(5);
    });
  });

  // ===== clear =====
  describe('clear', () => {
    test('should empty the cart', () => {
      // Arrange
      cart.addItem({ name: 'A', price: 1 });

      // Act
      cart.clear();

      // Assert
      expect(cart.items).toHaveLength(0);
    });
  });
});
