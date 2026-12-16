import { Link } from "react-router-dom";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { formatPrice, getDiscountPercent, getWhatsAppUrl } from "../../utils/helpers";

export function ProductCard({ product }) {
  const discount = getDiscountPercent(product.price, product.originalPrice);
  const whatsappUrl = product.whatsappEnabled ? getWhatsAppUrl(product.name) : null;
  const imageSrc = product.images?.[0] || "/images/hero/hero-lifestyle.jpg";

  return (
    <motion.article
      className="card"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.22 }}
      style={{
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        height: "100%"
      }}
    >
      <Link
        to={`/products/${product.slug}`}
        style={{
          position: "relative",
          aspectRatio: "4 / 3",
          backgroundColor: "#FAF6F2",
          overflow: "hidden",
          display: "block"
        }}
      >
        <motion.img
          src={imageSrc}
          alt={product.name}
          loading="lazy"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.35 }}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover"
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "12px",
            left: "12px",
            display: "flex",
            gap: "6px",
            flexWrap: "wrap"
          }}
        >
          {product.isDemo && <span className="badge badge-muted">Demo Data</span>}
          {product.featured && <span className="badge badge-orange">Featured</span>}
          {product.newArrival && <span className="badge badge-dark">New</span>}
          {discount && <span className="badge badge-orange">{discount}% OFF</span>}
        </div>
      </Link>

      <div
        style={{
          padding: "18px",
          display: "flex",
          flexDirection: "column",
          flex: 1,
          gap: "10px"
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase" }}>
            {product.brand} · {product.category}
          </span>
          {product.availability && product.availability !== "unknown" && (
            <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "#15803D" }}>
              {product.availability}
            </span>
          )}
        </div>

        <Link to={`/products/${product.slug}`}>
          <h3
            style={{
              margin: 0,
              fontSize: "1.05rem",
              fontWeight: 700,
              lineHeight: 1.3,
              color: "var(--text-main)"
            }}
          >
            {product.name}
          </h3>
        </Link>

        {product.shortDescription && (
          <p
            style={{
              margin: 0,
              fontSize: "0.86rem",
              color: "var(--text-secondary)",
              lineHeight: 1.45,
              flex: 1
            }}
          >
            {product.shortDescription}
          </p>
        )}

        <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginTop: "4px" }}>
          <span style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--text-main)" }}>
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && product.price && product.originalPrice > product.price && (
            <span
              style={{
                fontSize: "0.85rem",
                color: "var(--text-secondary)",
                textDecoration: "line-through"
              }}
            >
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
          <Link
            to={`/products/${product.slug}`}
            className="btn btn-secondary"
            style={{ flex: 1, padding: "9px 14px", fontSize: "0.85rem" }}
          >
            View Details <ArrowUpRight size={15} />
          </Link>
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              aria-label={`Enquire about ${product.name} on WhatsApp`}
              style={{ padding: "9px 14px", fontSize: "0.85rem" }}
            >
              <MessageCircle size={15} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
