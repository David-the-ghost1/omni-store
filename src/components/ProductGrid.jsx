
import ProductCard from "./ProductCard";

function ProductGrid({ products, onAddToCart }) {
  return (
    <section className="product-section" id="products">
      <div className="section-heading">
        <div>
          <h2>Featured Products</h2>
          <p>Discover products you'll love.</p>
        </div>

        <span>{products.length} products</span>
      </div>

      {products.length > 0 ? (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      ) : (
        <p className="empty-state">
          No products match your filters.
        </p>
      )}
    </section>
  );
}

export default ProductGrid;
