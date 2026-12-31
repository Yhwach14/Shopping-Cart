import { describe, it, expect } from 'vitest';
import { addToCart, updateQuantity, removeItem, cartTotal } from './cart';

const backpack = { id: 1, title: 'Backpack', price: 100 };
const shirt = { id: 2, title: 'Shirt', price: 20 };

describe('updateQuantity', () => {
  it('changes the quantity of the matching item only', () => {
    const cart = [
      { ...backpack, quantity: 2 },
      { ...shirt, quantity: 3 },
    ];
    const next = updateQuantity(cart, 1, 5);

    expect(next[0].quantity).toBe(5);
    expect(next[1].quantity).toBe(3);
  });

  it('ignores invalid quantities (0, negative, decimal)', () => {
    const cart = [{ ...backpack, quantity: 2 }];

    expect(updateQuantity(cart, 1, 0)).toBe(cart);
    expect(updateQuantity(cart, 1, -1)).toBe(cart);
    expect(updateQuantity(cart, 1, 1.5)).toBe(cart);
  });
});

describe('removeItem', () => {
  it('drops the matching item and leaves the rest', () => {
    const cart = [
      { ...backpack, quantity: 2 },
      { ...shirt, quantity: 3 },
    ];
    const next = removeItem(cart, 1);

    expect(next).toHaveLength(1);
    expect(next[0].id).toBe(2);
  });

  it('is a no-op for an unknown id', () => {
    const cart = [{ ...backpack, quantity: 2 }];
    expect(removeItem(cart, 999)).toEqual(cart);
  });
});

describe('cartTotal', () => {
  it('sums price × quantity across items', () => {
    const cart = [
      { ...backpack, quantity: 2 }, // 200
      { ...shirt, quantity: 3 }, // 60
    ];
    expect(cartTotal(cart)).toBe(260);
  });

  it('returns 0 for an empty cart', () => {
    expect(cartTotal([])).toBe(0);
  });
});
