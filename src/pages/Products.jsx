import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { products } from "../data/products";
import { categories } from "../data/categories";
import { ProductCard } from "../components/products/ProductCard";
import { PageTransition } from "../components/animations/MotionPrimitives";

export function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "All");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [filterType, setFilterType] = useState(searchParams.get("filter") || "all");

  useEffect(() => {
    const cat = searchParams.get("category");
    const q = searchParams.get("search");
    const f = searchParams.get("filter");
    if (cat) setSelectedCategory(cat);
    if (q !== null) setSearch(q);
    if (f) setFilterType(f);
  }, [searchParams]);

  const brands = useMemo(() => {
    const set = new Set(products.map((p) => p.brand).filter(Boolean));
    return ["All", ...Array.from(set)];
  }, []);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          (p.shortDescription && p.shortDescription.toLowerCase().includes(q))
      );
    }

    if (selectedCategory !== "All") {
      list = list.filter(
        (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (selectedBrand !== "All") {
      list = list.filter((p) => p.brand === selectedBrand);
    }

    if (filterType === "featured") {
      list = list.filter((p) => p.featured);
    } else if (filterType === "new") {
      list = list.filter((p) => p.newArrival);
    }

    if (sortBy === "price-asc") {
      list.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    }

    return list;
  }, [search, selectedCategory, selectedBrand, filterType, sortBy]);

  const clearFilters = () => {
    setSearch("");
    setSelectedCategory("All");
    setSelectedBrand("All");
    setSortBy("default");
    setFilterType("all");
    setSearchParams({});
  };

  return (
    <PageTransition>
      <section className="section" style={{ paddingTop: "40px" }}>
        <div className="container">
          <div className="section-header">
            <div>
              <h1 className="section-title">
                Product <span>Catalogue</span>
              </h1>
              <p className="section-subtitle">
                Showing {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
              </p>
            </div>
          </div>

          {/* Filter Bar */}
          <div
            className="card"
            style={{
              padding: "20px",
              marginBottom: "32px",
              display: "grid",
              gap: "16px"
            }}
          >
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
              <div style={{ position: "relative", flex: "1 1 240px" }}>
                <Search
                  size={17}
                  style={{
                    position: "absolute",
                    left: "14px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "var(--text-secondary)"
                  }}
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products, brands, categories..."
                  style={{
                    width: "100%",
                    padding: "10px 14px 10px 40px",
                    borderRadius: "var(--radius-pill)",
                    border: "1px solid var(--border-color)",
                    fontSize: "0.92rem",
                    outline: "none"
                  }}
                />
              </div>

              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                aria-label="Filter by brand"
                style={{
                  padding: "10px 16px",
                  borderRadius: "var(--radius-pill)",
                  border: "1px solid var(--border-color)",
                  backgroundColor: "var(--bg-secondary)",
                  fontSize: "0.9rem"
                }}
              >
                {brands.map((b) => (
                  <option key={b} value={b}>
                    {b === "All" ? "All Brands" : b}
                  </option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
                style={{
                  padding: "10px 16px",
                  borderRadius: "var(--radius-pill)",
                  border: "1px solid var(--border-color)",
                  backgroundColor: "var(--bg-secondary)",
                  fontSize: "0.9rem"
                }}
              >
                <option value="default">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>

              <button type="button" onClick={clearFilters} className="btn btn-secondary" style={{ padding: "9px 16px" }}>
                <X size={15} /> Clear
              </button>
            </div>

            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
              <SlidersHorizontal size={15} style={{ color: "var(--text-secondary)", marginRight: "4px" }} />
              {["All", ...categories.map((c) => c.name)].map((catName) => {
                const active = selectedCategory.toLowerCase() === catName.toLowerCase();
                return (
                  <button
                    key={catName}
                    type="button"
                    onClick={() => setSelectedCategory(catName)}
                    className={`btn ${active ? "btn-primary" : "btn-secondary"}`}
                    style={{ padding: "7px 16px", fontSize: "0.85rem" }}
                  >
                    {catName}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="card" style={{ padding: "48px 24px", textAlign: "center" }}>
              <h2 style={{ margin: "0 0 8px", fontSize: "1.3rem" }}>No matching products found</h2>
              <p style={{ color: "var(--text-secondary)", margin: "0 0 20px" }}>
                Try adjusting your search or clearing the active filters.
              </p>
              <button type="button" onClick={clearFilters} className="btn btn-primary">
                Clear All Filters
              </button>
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                gap: "22px"
              }}
            >
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
