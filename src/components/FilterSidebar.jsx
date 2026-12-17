
function FilterSidebar({
  selectedCategory,
  setSelectedCategory,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  selectedColors,
  setSelectedColors,
  clearFilters,
}) {
  const categories = [
    "All",
    "Electronics",
    "Fashion",
    "Accessories",
    "Home",
  ];

  const colors = [
    { name: "Black", hex: "#171717" },
    { name: "White", hex: "#ffffff" },
    { name: "Red", hex: "#ef4444" },
    { name: "Blue", hex: "#3b82f6" },
    { name: "Green", hex: "#22c55e" },
    { name: "Brown", hex: "#92400e" },
  ];

  const handleColorChange = (color) => {
    setSelectedColors((previous) =>
      previous.includes(color)
        ? previous.filter((item) => item !== color)
        : [...previous, color]
    );
  };

  return (
    <aside className="filter-sidebar">
      <div className="filter-header">
        <h3>Filters</h3>
        <button onClick={clearFilters}>Clear all</button>
      </div>

      <div className="filter-group">
        <h4>Categories</h4>

        {categories.map((category) => (
          <label className="filter-option" key={category}>
            <input
              type="radio"
              name="category"
              checked={selectedCategory === category}
              onChange={() => setSelectedCategory(category)}
            />
            <span>{category === "All" ? "All products" : category}</span>
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h4>Price range</h4>

        <div className="price-inputs">
          <label>
            <span>Min (₹)</span>
            <input
              type="number"
              min="0"
              value={minPrice}
              onChange={(e) => setMinPrice(Number(e.target.value))}
            />
          </label>

          <label>
            <span>Max (₹)</span>
            <input
              type="number"
              min="0"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
          </label>
        </div>
      </div>

      <div className="filter-group">
        <h4>Colors</h4>

        <div className="color-options">
          {colors.map((color) => (
            <button
              key={color.name}
              type="button"
              title={color.name}
              aria-label={color.name}
              className={`color-swatch ${
                selectedColors.includes(color.name) ? "selected" : ""
              }`}
              style={{ backgroundColor: color.hex }}
              onClick={() => handleColorChange(color.name)}
            />
          ))}
        </div>
      </div>
    </aside>
  );
}

export default FilterSidebar;
