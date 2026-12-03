import './App.css';
import { useEffect, useState } from 'react';
import Header from './Components/Header';
import Banner from './Components/Banner';
import FurnitureList from './Components/FurnitureList';
import ItemDetails from './Components/ItemDetails';
import Footer from './Components/Footer';

const PAYSTACK_PUBLIC_KEY =
  process.env.REACT_APP_PAYSTACK_PUBLIC_KEY || '';

const formatPrice = (amount) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);

function getTheme() {
  const saved = localStorage.getItem('theme');
  return saved === 'dark' ? 'dark' : 'light';
}

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [filter, setFilter] = useState('All');
  const [theme, setTheme] = useState(getTheme);
  const [toastMessage, setToastMessage] = useState('');

 
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [customerEmail, setCustomerEmail] = useState('');

  useEffect(() => {
    if (window.PaystackPop) return;

    const existingScript = document.querySelector(
      'script[src="https://js.paystack.co/v1/inline.js"]'
    );
    if (existingScript) return;

    const script = document.createElement('script');
    script.src = 'https://js.paystack.co/v1/inline.js';
    script.async = true;
    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => {
      setToastMessage('');
    }, 2500);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleAddToCart = (product, qty = 1) => {
    if (!product || qty <= 0) return;

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.id === product.id);
      if (existingIndex > -1) {
        return prevCart.map((item, index) =>
          index === existingIndex
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: qty }];
    });

    setToastMessage(`Order has been added to cart (${product.name} × ${qty})`);
  };

  const handleUpdateQuantity = (productId, nextQuantity) => {
    if (nextQuantity <= 0) {
      setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: nextQuantity } : item
      )
    );
  };

  const handleRemoveFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * item.quantity,
    0
  );

  const handleCheckoutClick = () => {
    if (cart.length === 0 || subtotal <= 0) {
      setToastMessage('Your cart is empty.');
      return;
    }

    const trimmedEmail = customerEmail.trim();
    if (!trimmedEmail) {
      setToastMessage('Please enter an email address before checking out.');
      return;
    }

    if (!window.PaystackPop) {
      setToastMessage('Paystack is still loading. Try again in a moment.');
      return;
    }

    const itemsSummary = cart
      .map((item) => `${item.name} × ${item.quantity}`)
      .join(', ');

    const handler = window.PaystackPop.setup({
      key: PAYSTACK_PUBLIC_KEY,
      email: trimmedEmail,
      amount: Math.round(subtotal * 100), // Convert Naira to Kobo
      currency: 'NGN',
      ref: `IROKO_${Date.now()}_${Math.floor(Math.random() * 10000)}`,
      metadata: {
        custom_fields: [
          {
            display_name: 'Total Items',
            variable_name: 'total_items',
            value: totalItems,
          },
          {
            display_name: 'Items Ordered',
            variable_name: 'items_ordered',
            value: itemsSummary,
          },
        ],
      },
      callback: (response) => {
        console.log('Paystack test payment complete:', response);
        setCart([]);
        setCustomerEmail('');
        setIsCartOpen(false);
        setToastMessage(`Payment successful! Ref: ${response.reference}`);
      },
      onClose: () => {
        setToastMessage('Checkout window closed.');
      },
    });

    handler.openIframe();
  };

  return (
    <div className="background">
      <Header
        theme={theme}
        onToggleTheme={handleToggleTheme}
        cartCount={totalItems}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main>
        <Banner />
        <FurnitureList
          selected={filter}
          onSelectFilter={setFilter}
          onSelectProduct={setSelectedProduct}
          onAddToCart={handleAddToCart}
        />
      </main>

      <Footer />

      {selectedProduct && (
        <ItemDetails
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={(product, qty = 1) => {
            handleAddToCart(product, qty);
            setSelectedProduct(null);
          }}
        />
      )}

      {isCartOpen && (
        <aside className="cart-drawer" aria-label="Shopping Cart">
          <div className="cart-header">
            <h2>Cart ({totalItems})</h2>
            <button type="button" onClick={() => setIsCartOpen(false)}>
              Close
            </button>
          </div>

          {cart.length === 0 ? (
            <p>Your cart is currently empty.</p>
          ) : (
            <>
              <ul className="cart-list">
                {cart.map((item) => {
                  const unitPrice = Number(item.price) || 0;
                  const lineTotal = unitPrice * item.quantity;

                  return (
                    <li key={item.id} className="cart-item">
                      <div>
                        <strong>{item.name}</strong>
                        <div>
                          {formatPrice(unitPrice)} × {item.quantity} ={' '}
                          <strong>{formatPrice(lineTotal)}</strong>
                        </div>
                      </div>

                      <div className="cart-qty-controls">
                        <button
                          type="button"
                          onClick={() =>
                            handleUpdateQuantity(item.id, item.quantity - 1)
                          }
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            handleUpdateQuantity(item.id, item.quantity + 1)
                          }
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          +
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveFromCart(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="cart-footer">
                <div>
                  <strong>Total Items:</strong> {totalItems}
                </div>
                <div>
                  <strong>Checkout Amount:</strong> {formatPrice(subtotal)}
                </div>

                <div className="cart-email-field">
                  <label htmlFor="checkout-email" className="cart-email-label">
                    Customer Email:
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    className="cart-email-input"
                    placeholder="Customer email for receipt"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    required
                  />
                </div>

                <button
                  type="button"
                  className="checkout-button"
                  onClick={handleCheckoutClick}
                >
                  Checkout ({formatPrice(subtotal)})
                </button>
              </div>
            </>
          )}
        </aside>
      )}

      {toastMessage && (
        <div className="toast" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default App;