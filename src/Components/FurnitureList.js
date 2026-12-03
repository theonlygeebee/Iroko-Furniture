import { products } from '../Data/products';
import FurnitureItem from './FurnitureItem';
//import './ProductGrid.css';

const CATEGORIES = ['All', ...new Set(products.map((product) => product.category))];

export default function FurnitureList({
  selected,
  onSelectFilter,
  onSelectProduct,
  onAddToCart,
}) {
  const visibleProducts = products.filter(
    (product) => selected === 'All' || product.category === selected,
  );

  return (
    <section id="collection" className="furniture-list-section">
      <div className="furniture-list-header">
        <h2 className="furniture-list-title">Collection</h2>
        <select
          aria-label="Filter products by category"
          value={selected}
          onChange={(event) => onSelectFilter(event.target.value)}
          className="furniture-list-select"
        >
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>
      <div className="furniture-list">
        {visibleProducts.map((product) => (
          <FurnitureItem
            key={product.id}
            product={product}
            onSelect={onSelectProduct}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
      {visibleProducts.length === 0 && (
        <p className="furniture-list-empty">No products in this category yet.</p>
      )}
    </section>
  );
}