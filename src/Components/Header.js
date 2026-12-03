export default function Header({ theme, onToggleTheme, cartCount = 0, onOpenCart }) {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a href="/" className="brand-logo">
          Iroko Furniture
        </a>
        <nav className="site-nav">
          <a href="#collection" className="nav-link">
            Collection
          </a>
          <button
            type="button"
            onClick={onOpenCart}
            className="nav-link cart-trigger"
            aria-label={`Open cart with ${cartCount} items`}
          >
            Cart ({cartCount})
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            className="theme-toggle"
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
        </nav>
      </div>
    </header>
  );
}