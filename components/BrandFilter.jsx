export default function BrandFilter({ brand, setBrand }) {
  const brands = ["All", "Mercedes-Benz", "BMW", "Audi"];

  return (
    <div className="brand-filter">
      <label htmlFor="brand-filter">Filter by brand:</label>
      <select
        id="brand-filter"
        value={brand}
        onChange={(event) => setBrand(event.target.value)}
      >
        {brands.map((brandName) => (
          <option key={brandName} value={brandName}>
            {brandName}
          </option>
        ))}
      </select>
    </div>
  );
}
