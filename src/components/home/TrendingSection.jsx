import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { products } from "../../data/products";
import { ProductCard } from "../products/ProductCard";
import { RevealOnScroll } from "../animations/MotionPrimitives";

export function TrendingSection() {
  const scrollRef = useRef(null);
  const trendingProducts = products.filter((p) => p.trending);

  if (trendingProducts.length === 0) return null;

  const scrollBy = (offset) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  return (
    <section className="section" style={{ paddingTop: "24px" }}>
      <div className="container">
        <RevealOnScroll>
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              gap: "10px",
              marginBottom: "16px"
            }}
          >
            <button
              type="button"
              className="icon-btn"
              onClick={() => scrollBy(-340)}
              aria-label="Scroll trending products left"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => scrollBy(340)}
              aria-label="Scroll trending products right"
              style={{
                backgroundColor: "var(--accent-orange)",
                color: "#FFFFFF",
                borderColor: "var(--accent-orange)"
              }}
            >
              <ArrowRight size={18} />
            </button>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(260px, 320px) 1fr",
              gap: "24px",
              alignItems: "stretch"
            }}
            className="trending-grid"
          >
            <div
              style={{
                backgroundColor: "var(--accent-orange)",
                color: "#FFFFFF",
                borderRadius: "var(--radius-md)",
                padding: "32px 28px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: "320px"
              }}
            >
              <div>
                <h2
                  style={{
                    fontSize: "2rem",
                    fontWeight: 800,
                    lineHeight: 1.15,
                    margin: "0 0 14px"
                  }}
                >
                  Our Trending Products
                </h2>
                <p style={{ margin: 0, opacity: 0.92, fontSize: "0.95rem", lineHeight: 1.6 }}>
                  Explore popular smartphones, tablets, wireless audio, and home electronics.
                </p>
              </div>

              <Link
                to="/products"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  color: "#FFFFFF",
                  fontWeight: 700,
                  marginTop: "24px"
                }}
              >
                View All Products <ArrowUpRight size={18} />
              </Link>
            </div>

            <div
              ref={scrollRef}
              style={{
                display: "flex",
                gap: "20px",
                overflowX: "auto",
                scrollSnapType: "x mandatory",
                paddingBottom: "8px"
              }}
            >
              {trendingProducts.map((product) => (
                <div
                  key={product.id}
                  style={{
                    minWidth: "270px",
                    maxWidth: "290px",
                    scrollSnapAlign: "start",
                    flexShrink: 0
                  }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .trending-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
