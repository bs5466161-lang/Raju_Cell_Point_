import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, MessageCircle, Phone } from "lucide-react";
import { products } from "../data/products";
import { shopInfo } from "../data/shopInfo";
import { formatPrice, getDiscountPercent, getWhatsAppUrl } from "../utils/helpers";
import { ProductCard } from "../components/products/ProductCard";
import { PageTransition } from "../components/animations/MotionPrimitives";

export function ProductDetails() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return (
      <PageTransition>
        <div className="container section" style={{ textAlign: "center" }}>
          <h1 className="section-title">Product Not Found</h1>
          <p style={{ color: "var(--text-secondary)", margin: "12px 0 24px" }}>
            The product you are looking for is not available in our catalogue.
          </p>
          <Link to="/products" className="btn btn-primary">
            Back to Catalogue
          </Link>
        </div>
      </PageTransition>
    );
  }

  const images = product.images?.length ? product.images : ["/images/hero/hero-lifestyle.jpg"];
  const discount = getDiscountPercent(product.price, product.originalPrice);
  const whatsappUrl = product.whatsappEnabled ? getWhatsAppUrl(product.name) : null;
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <PageTransition>
      <section className="section" style={{ paddingTop: "32px" }}>
        <div className="container">
          <Link
            to="/products"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              fontWeight: 600,
              color: "var(--text-secondary)",
              marginBottom: "24px"
            }}
          >
            <ArrowLeft size={16} /> Back to Catalogue
          </Link>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "40px",
              alignItems: "start"
            }}
          >
            {/* Gallery */}
            <div>
              <div
                className="card"
                style={{
                  overflow: "hidden",
                  aspectRatio: "4 / 3",
                  backgroundColor: "var(--bg-secondary)"
                }}
              >
                <img
                  src={images[selectedImage]}
                  alt={product.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              {images.length > 1 && (
                <div style={{ display: "flex", gap: "10px", marginTop: "12px", flexWrap: "wrap" }}>
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImage(idx)}
                      style={{
                        width: "72px",
                        height: "72px",
                        padding: 0,
                        borderRadius: "12px",
                        overflow: "hidden",
                        border:
                          selectedImage === idx
                            ? "2px solid var(--accent-orange)"
                            : "1px solid var(--border-color)"
                      }}
                    >
                      <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "12px" }}>
                <span className="badge badge-muted">{product.brand}</span>
                <span className="badge badge-orange">{product.category}</span>
                {product.isDemo && <span className="badge badge-dark">Demo Entry</span>}
              </div>

              <h1 style={{ fontSize: "clamp(1.75rem, 3vw, 2.4rem)", fontWeight: 800, margin: "0 0 12px" }}>
                {product.name}
              </h1>

              <div style={{ display: "flex", alignItems: "baseline", gap: "12px", marginBottom: "18px" }}>
                <span style={{ fontSize: "1.75rem", fontWeight: 800 }}>
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && product.price && product.originalPrice > product.price && (
                  <span style={{ color: "var(--text-secondary)", textDecoration: "line-through" }}>
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                {discount && <span className="badge badge-orange">{discount}% OFF</span>}
              </div>

              {product.availability && product.availability !== "unknown" && (
                <p style={{ fontWeight: 600, color: "#15803D", margin: "0 0 16px" }}>
                  Availability: {product.availability}
                </p>
              )}

              <p style={{ color: "var(--text-secondary)", lineHeight: 1.65, margin: "0 0 24px" }}>
                {product.description || product.shortDescription}
              </p>

              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "32px" }}>
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <MessageCircle size={17} /> Enquire on WhatsApp
                  </a>
                )}
                {shopInfo.phone && (
                  <a href={`tel:${shopInfo.phone}`} className="btn btn-secondary">
                    <Phone size={17} /> Call Now
                  </a>
                )}
              </div>

              {product.specifications && product.specifications.length > 0 && (
                <div className="card" style={{ padding: "22px" }}>
                  <h2 style={{ fontSize: "1.1rem", fontWeight: 700, margin: "0 0 14px" }}>
                    Specifications
                  </h2>
                  <div style={{ display: "grid", gap: "10px" }}>
                    {product.specifications.map((spec, idx) => (
                      <div
                        key={idx}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: "12px",
                          paddingBottom: "8px",
                          borderBottom: "1px solid var(--border-color)",
                          fontSize: "0.92rem"
                        }}
                      >
                        <span style={{ color: "var(--text-secondary)" }}>{spec.label}</span>
                        <span style={{ fontWeight: 600 }}>{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {related.length > 0 && (
            <div style={{ marginTop: "64px" }}>
              <h2 className="section-title" style={{ marginBottom: "24px" }}>
                Related <span>Products</span>
              </h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                  gap: "22px"
                }}
              >
                {related.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
