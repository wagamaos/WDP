import React, { useState } from 'react';

export const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 199.99,
    category: 'Audio',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80',
    description: 'Active noise cancellation with 40-hour battery life and deep bass.'
  },
  {
    id: 2,
    name: 'Mechanical Keyboard',
    price: 129.99,
    category: 'Peripherals',
    imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop&q=80',
    description: 'Custom tactile switches, RGB per-key backlighting, hot-swappable.'
  },
  {
    id: 3,
    name: 'Ergonomic Wireless Mouse',
    price: 59.99,
    category: 'Peripherals',
    imageUrl: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&auto=format&fit=crop&q=80',
    description: 'Contoured natural grip, ultra-precise 4000 DPI optical sensor.'
  },
  {
    id: 4,
    name: 'Ultra-Wide Curved Monitor',
    price: 349.99,
    category: 'Displays',
    imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&auto=format&fit=crop&q=80',
    description: '34-inch 144Hz WQHD 1500R curved display with HDR support.'
  },
  {
    id: 5,
    name: 'Minimalist Desk Mat',
    price: 24.99,
    category: 'Accessories',
    imageUrl: 'https://images.unsplash.com/photo-1629429408209-1f912961dbd8?w=500&auto=format&fit=crop&q=80',
    description: 'Water-resistant vegan leather surface with non-slip base.'
  },
  {
    id: 6,
    name: 'USB-C Multi-Port Hub',
    price: 49.99,
    category: 'Accessories',
    imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&auto=format&fit=crop&q=80',
    description: '7-in-1 adapter with 4K HDMI, 100W Power Delivery, SD card slot.'
  }
];

export default function ShoppingCart() {
  // State: array of cart items [{ id, quantity }]
  const [cart, setCart] = useState([]);

  // Check if product is in cart
  function isInCart(productId) {
    return cart.some(item => item.id === productId);
  }

  // Get quantity of a product
  function getQuantity(productId) {
    const item = cart.find(i => i.id === productId);
    return item ? item.quantity : 0;
  }

  // Add to Cart
  function addToCart(productId) {
    setCart(prev => {
      const existing = prev.find(item => item.id === productId);
      if (existing) {
        return prev.map(item =>
          item.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { id: productId, quantity: 1 }];
    });
  }

  // Remove from Cart completely
  function removeFromCart(productId) {
    setCart(prev => prev.filter(item => item.id !== productId));
  }

  // Adjust quantity (+ or -)
  function updateQuantity(productId, delta) {
    setCart(prev =>
      prev
        .map(item => {
          if (item.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  }

  // Clear entire cart
  function clearCart() {
    setCart([]);
  }

  // Computed total price and item count
  const totalPrice = cart.reduce((sum, cartItem) => {
    const product = products.find(p => p.id === cartItem.id);
    return sum + (product ? product.price * cartItem.quantity : 0);
  }, 0);

  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="shopping-cart-app">
      {/* Product Catalog */}
      <section className="catalog-section">
        <h2>Products</h2>
        <div className="product-grid">
          {products.map(product => {
            const inCart = isInCart(product.id);
            const qty = getQuantity(product.id);

            return (
              <div key={product.id} className="product-card">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="product-image"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x300?text=' + encodeURIComponent(product.name);
                  }}
                />
                <div className="product-body">
                  <span className="product-category">{product.category}</span>
                  <h3 className="product-title">{product.name}</h3>
                  <p className="product-desc">{product.description}</p>
                  <div className="product-footer">
                    <span className="product-price">${product.price.toFixed(2)}</span>
                    <div className="product-actions">
                      {inCart ? (
                        <>
                          <button
                            type="button"
                            className="btn-remove"
                            onClick={() => removeFromCart(product.id)}
                          >
                            Remove
                          </button>
                          <span className="qty-badge">({qty} in cart)</span>
                        </>
                      ) : (
                        <button
                          type="button"
                          className="btn-add"
                          onClick={() => addToCart(product.id)}
                        >
                          + Add to Cart
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Cart Sidebar Panel */}
      <aside className="cart-sidebar">
        <div className="cart-header">
          <h3>Shopping Cart</h3>
          <span className="cart-badge">{totalItemsCount}</span>
        </div>

        {cart.length === 0 ? (
          <div className="empty-cart-state">
            <span className="empty-icon">🛒</span>
            <p>Your cart is empty.</p>
            <small>Browse products and click "Add to Cart" to start.</small>
          </div>
        ) : (
          <>
            <ul className="cart-items-list">
              {cart.map(cartItem => {
                const product = products.find(p => p.id === cartItem.id);
                if (!product) return null;
                const subtotal = product.price * cartItem.quantity;

                return (
                  <li key={cartItem.id} className="cart-item-row">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="cart-thumb"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/80?text=Item';
                      }}
                    />
                    <div className="cart-item-details">
                      <h4 className="cart-item-name">{product.name}</h4>
                      <div className="cart-item-price-unit">
                        ${product.price.toFixed(2)} each
                      </div>
                      <div className="quantity-controls">
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => updateQuantity(product.id, -1)}
                          title="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="qty-val">{cartItem.quantity}</span>
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => updateQuantity(product.id, 1)}
                          title="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="cart-item-end">
                      <span className="cart-item-subtotal">${subtotal.toFixed(2)}</span>
                      <button
                        type="button"
                        className="btn-item-delete"
                        onClick={() => removeFromCart(product.id)}
                        title="Remove from cart"
                      >
                        ✕
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="cart-summary-box">
              <div className="summary-line">
                <span>Items Subtotal ({totalItemsCount})</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="summary-line total-line">
                <span>Total</span>
                <span className="total-price">${totalPrice.toFixed(2)}</span>
              </div>
              <button
                type="button"
                className="btn-clear-cart"
                onClick={clearCart}
              >
                Clear Cart
              </button>
              <button
                type="button"
                className="btn-checkout"
                onClick={() => alert(`Order placed! Total: $${totalPrice.toFixed(2)}`)}
              >
                Checkout Now
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
