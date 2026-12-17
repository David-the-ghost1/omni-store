
import { useState } from "react";
import Header from "./components/Header";
import FilterSidebar from "./components/FilterSidebar";
import ProductGrid from "./components/ProductGrid";
import products from "./data/products";
import "./App.css";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(300);
  const [selectedColors, setSelectedColors] = useState([]);
  const [cart, setCart] = useState([]);

  // Filter products
  const filteredProducts = products.filter((product) => {
    const categoryMatch =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const priceMatch =
      product.price >= minPrice &&
      product.price <= maxPrice;

    const colorMatch =
      selectedColors.length === 0 ||
      selectedColors.includes(product.color);

    return categoryMatch && priceMatch && colorMatch;
  });

  // Add product to cart
  const handleAddToCart = (product) => {
    setCart((previousCart) => [...previousCart, product]);
  };

  // Clear filters
  const clearFilters = () => {
    setSelectedCategory("All");
    setMinPrice(0);
    setMaxPrice(300);
    setSelectedColors([]);
  };

  return (
    <>
      <Header cartCount={cart.length} />

      <main className="store-layout">
        <FilterSidebar
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          minPrice={minPrice}
          setMinPrice={setMinPrice}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
          selectedColors={selectedColors}
          setSelectedColors={setSelectedColors}
          clearFilters={clearFilters}
        />

        <ProductGrid
          products={filteredProducts}
          onAddToCart={handleAddToCart}
        />
      </main>
    </>
  );
}

export default App;
