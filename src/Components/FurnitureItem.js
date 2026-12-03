import { useState } from 'react';

const formatPrice = (amount) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);

export default function FurnitureItem({ product, onSelect, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  const handleDecrement = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleIncrement = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleAddClick = () => {
    if (onAddToCart) {
      onAddToCart(product, quantity);
      setQuantity(1);
    }
  };

  return (
    <article className="furniture-item">
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="furniture-item-preview"
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
          className="furniture-item-image"
        />
      </button>

      <div className="furniture-item-body">
        <button
          type="button"
          onClick={() => onSelect(product)}
          className="furniture-item-title-button"
        >
          <h3 className="furniture-item-title">{product.name}</h3>
        </button>
        <p className="furniture-item-category">{product.category}</p>
        <p className="furniture-item-price">{formatPrice(product.price)}</p>
        {product.description && (
          <p className="furniture-item-description">{product.description}</p>
        )}

        <div className="furniture-item-actions">
          <div className="quantity-picker" aria-label={`Quantity for ${product.name}`}>
            <button
              type="button"
              onClick={handleDecrement}
              aria-label={`Decrease amount of ${product.name}`}
            >
              -
            </button>
            <span>{quantity}</span>
            <button
              type="button"
              onClick={handleIncrement}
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
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}