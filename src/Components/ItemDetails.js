import { useEffect, useState } from 'react';
//import './ProductModal.css';

const formatPrice = (amount) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);

export default function ItemDetails({ product, onClose, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product?.id]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  if (!product) return null;

  const handleAddClick = () => {
    if (onAddToCart) {
      onAddToCart(product, quantity);
    }
    onClose();
  };

  return (
    <div className="item-details-backdrop" onClick={onClose}>
      <div
        className="item-details"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="item-details-close"
        >
          ✕
        </button>
        <img
          src={product.imageUrl}
          alt={product.name}
          className="item-details-image"
        />
        <div className="item-details-body">
          <h3 className="item-details-title">{product.name}</h3>
          <p className="item-details-category">{product.category}</p>
          <p className="item-details-price">{formatPrice(product.price)}</p>
          {product.description && (
            <p className="item-details-description">{product.description}</p>
          )}

          <div className="furniture-item-actions">
            <div className="quantity-picker" aria-label={`Quantity for ${product.name}`}>
              <button
                type="button"
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                aria-label={`Decrease amount of ${product.name}`}
              >
                -
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((prev) => prev + 1)}
                aria-label={`Increase amount of ${product.name}`}
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddClick}
              className="add-to-cart-button"
            >
              Add to Cart ({formatPrice((Number(product.price) || 0) * quantity)})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}