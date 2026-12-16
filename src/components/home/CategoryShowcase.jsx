import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { categories } from "../../data/categories";
import { products } from "../../data/products";
import { getCategoryProductCount } from "../../utils/helpers";
import { RevealOnScroll } from "../animations/MotionPrimitives";

export function CategoryShowcase() {
  return (
    <section className="section">
      <div className="container">
        <RevealOnScroll>
          <div className="section-header">
            <div>
              <h2 className="section-title">
                Shop Product by <span>Category</span>
              </h2>
              <p className="section-subtitle">
                Browse our core electronics categories with direct showroom enquiry.
              </p>
            </div>
            <Link to="/categories" className="btn btn-primary">
              View All <ArrowRight size={16} />
            </Link>
          </div>
        </RevealOnScroll>

        <div className="bento-grid">
          {categories.map((cat, idx) => {
            const count = getCategoryProductCount(cat.name, products);
            const isWide = idx === 0 || idx === 3;

            return (
              <motion.div
                key={cat.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.22 }}
                className={`card bento-card ${isWide ? "bento-wide" : ""}`}
                style={{
                  padding: "28px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  position: "relative",
                  overflow: "hidden",
                  minHeight: isWide ? "260px" : "230px"
                }}
              >
                <div style={{ maxWidth: isWide ? "60%" : "100%", zIndex: 2 }}>
                  <span className="badge badge-muted" style={{ marginBottom: "12px" }}>
                    {count} {count === 1 ? "Product" : "Products"}
                  </span>
                  <h3 style={{ fontSize: "1.45rem", fontWeight: 800, margin: "0 0 8px" }}>
                    {cat.name}
                  </h3>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem", margin: "0 0 20px" }}>
                    {cat.description}
                  </p>
                </div>

                <div style={{ zIndex: 2 }}>
                  <Link
                    to={`/products?category=${encodeURIComponent(cat.name)}`}
                    className="btn btn-primary"
                    style={{ padding: "9px 18px", fontSize: "0.86rem" }}
                  >
                    Explore {cat.shortTitle} <ArrowRight size={15} />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <style>{`
        .bento-grid {
          display: grid;
          grid-template-columns: repeat(12, 1fr);
          gap: 20px;
        }
        .bento-card {
          grid-column: span 12;
        }
        @media (min-width: 768px) {
          .bento-card {
            grid-column: span 6;
          }
          .bento-wide {
            grid-column: span 12;
          }
        }
        @media (min-width: 1024px) {
          .bento-card {
            grid-column: span 4;
          }
          .bento-wide {
            grid-column: span 8;
          }
        }
      `}</style>
    </section>
  );
}
