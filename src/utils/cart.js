export function addToCart(cart, product, quantity) {
  if (!Number.isInteger(quantity) || quantity < 1) return cart;

  const existing = cart.find((item) => item.id === product.id);

  if (existing) {
    return cart.map((item) =>
      item.id === product.id
        ? { ...item, quantity: item.quantity + quantity }
        : item,
    );
  }

  return [...cart, { ...product, quantity }];
}

export function totalUnits(cart) {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

export function updateQuantity(cart, productId, quantity) {
  if (!Number.isInteger(quantity) || quantity < 1) return cart;

  return cart.map((item) =>
    item.id === productId ? { ...item, quantity } : item,
  );
}

export function removeItem(cart, productId) {
  return cart.filter((item) => item.id !== productId);
}

export function cartTotal(cart) {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
