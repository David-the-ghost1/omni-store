
function Header({ cartCount }) {
  return (
    <header className="header">
      <div className="header-container">
        <a href="/" className="logo">
          Omni<span>Store</span>.
        </a>

        <nav className="navigation">
          <a href="/">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
        </nav>

        <div className="cart" aria-label={`Cart with ${cartCount} items`}>
          <span className="cart-icon">🛒</span>
          <span>Cart</span>
          <span className="cart-count">{cartCount}</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
