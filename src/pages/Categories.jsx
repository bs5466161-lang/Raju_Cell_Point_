import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { categories } from "../data/categories";
import { products } from "../data/products";
import { getCategoryProductCount } from "../utils/helpers";
import { PageTransition } from "../components/animations/MotionPrimitives";

export function Categories() {
  return (
    <PageTransition>
      <section className="section" style={{ paddingTop: "40px" }}>
        <div className="container">
          <div className="section-header">
            <div>
              <h1 className="section-title">
                All <span>Categories</span>
              </h1>
              <p className="section-subtitle">
                Explore our electronics categories and browse available models.
              </p>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "22px"
            }}
          >
            {categories.map((cat) => {
              const count = getCategoryProductCount(cat.name, products);
              return (
                <div key={cat.id} className="card" style={{ padding: "28px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "18px" }}>
                  <div>
                    <span className="badge badge-muted" style={{ marginBottom: "12px" }}>
                      {count} {count === 1 ? "Product" : "Products"}
                    </span>
                    <h2 style={{ fontSize: "1.4rem", fontWeight: 800, margin: "0 0 8px" }}>
                      {cat.name}
                    </h2>
                    <p style={{ color: "var(--text-secondary)", margin: 0, fontSize: "0.94rem" }}>
                      {cat.description}
                    </p>
                  </div>

                  <Link
                    to={`/products?category=${encodeURIComponent(cat.name)}`}
                    className="btn btn-primary"
                    style={{ alignSelf: "flex-start" }}
                  >
                    Explore {cat.shortTitle} <ArrowRight size={16} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
