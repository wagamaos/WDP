import React, { useState } from 'react';

const items = [
  { id: 1, name: '커피', price: 4500 },
  { id: 2, name: '샌드위치', price: 7000 },
  { id: 3, name: '물', price: 1000 },
];

export default function ShoppingCart() {
  // State: object mapping item ID -> quantity
  const [quantities, setQuantities] = useState({ 1: 0, 2: 0, 3: 0 });

  function updateQuantity(id, delta) {
    setQuantities(prev => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta),
    }));
  }

  const totalPrice = items.reduce((total, item) => {
    return total + item.price * (quantities[item.id] || 0);
  }, 0);

  return (
    <div className="shopping-cart">
      <h2>🛒 Shopping Cart Counter</h2>
      <ul className="cart-list">
        {items.map(item => (
          <li key={item.id} className="cart-item-row">
            <div className="item-meta">
              <span className="item-name">{item.name}</span>
              <span className="item-price">₩{item.price.toLocaleString()}</span>
            </div>
            <div className="qty-controls">
              <button
                type="button"
                onClick={() => updateQuantity(item.id, -1)}
                disabled={(quantities[item.id] || 0) <= 0}
              >
                −
              </button>
              <span className="qty-value">{quantities[item.id] || 0}</span>
              <button
                type="button"
                onClick={() => updateQuantity(item.id, 1)}
              >
                +
              </button>
            </div>
            <div className="item-subtotal">
              ₩{((quantities[item.id] || 0) * item.price).toLocaleString()}
            </div>
          </li>
        ))}
      </ul>
      <div className="cart-total-box">
        <span>Total Price:</span>
        <span className="total-value">₩{totalPrice.toLocaleString()}</span>
      </div>
    </div>
  );
}
