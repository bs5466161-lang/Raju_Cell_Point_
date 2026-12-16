import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { products } from "../../data/products";
import { ProductCard } from "../products/ProductCard";
import { RevealOnScroll, StaggerContainer, StaggerItem } from "../animations/MotionPrimitives";

export function FeaturedProductsSection() {
  const featured = products.filter((p) => p.featured);
  if (featured.length === 0) return null;

  return (
    <section className="section">
      <div className="container">
        <RevealOnScroll>
          <div className="section-header">
            <div>
              <h2 className="section-title">
                Featured <span>Products</span>
              </h2>
              <p className="section-subtitle">
                Handpicked electronics and mobile devices from our showroom.
              </p>
            </div>
            <Link to="/products?filter=featured" className="btn btn-secondary">
              View All <ArrowRight size={16} />
            </Link>
          </div>
        </RevealOnScroll>

        <StaggerContainer
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "22px"
          }}
        >
          {featured.map((product) => (
            <StaggerItem key={product.id}>
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

export function NewArrivalsSection() {
  const arrivals = products.filter((p) => p.newArrival);
  if (arrivals.length === 0) return null;

  return (
    <section className="section" style={{ backgroundColor: "var(--bg-secondary)" }}>
      <div className="container">
        <RevealOnScroll>
          <div className="section-header">
            <div>
              <h2 className="section-title">
                New <span>Arrivals</span>
              </h2>
              <p className="section-subtitle">
                The latest additions to our electronics collection.
              </p>
            </div>
            <Link to="/products?filter=new" className="btn btn-primary">
              Explore New <ArrowRight size={16} />
            </Link>
          </div>
        </RevealOnScroll>

        <StaggerContainer
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "22px"
          }}
        >
          {arrivals.map((product) => (
            <StaggerItem key={product.id}>
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
