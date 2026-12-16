import { Link } from "react-router-dom";
import { ArrowUp, Phone, Mail, MapPin, Globe, Share2, MessageCircle } from "lucide-react";
import { shopInfo } from "../../data/shopInfo";
import { categories } from "../../data/categories";
import { getWhatsAppUrl } from "../../utils/helpers";

export function Footer() {
  const whatsappUrl = getWhatsAppUrl();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      style={{
        backgroundColor: "#171717",
        color: "#FFFFFF",
        paddingTop: "64px",
        paddingBottom: "32px",
        marginTop: "64px"
      }}
    >
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "40px",
            paddingBottom: "48px",
            borderBottom: "1px solid rgba(255,255,255,0.12)"
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
              <span
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                  backgroundColor: "var(--accent-orange)",
                  display: "grid",
                  placeItems: "center",
                  fontWeight: 800
                }}
              >
                RC
              </span>
              <span style={{ fontWeight: 800, fontSize: "1.2rem" }}>{shopInfo.name}</span>
            </div>
            <p style={{ color: "#A8A29E", fontSize: "0.92rem", lineHeight: 1.6, margin: 0 }}>
              {shopInfo.tagline}
            </p>
            <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
              {shopInfo.instagram && (
                <a
                  href={shopInfo.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "9999px",
                    border: "1px solid rgba(255,255,255,0.2)",
                    display: "grid",
                    placeItems: "center"
                  }}
                >
                  <Globe size={17} />
                </a>
              )}
              {shopInfo.facebook && (
                <a
                  href={shopInfo.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "9999px",
                    border: "1px solid rgba(255,255,255,0.2)",
                    display: "grid",
                    placeItems: "center"
                  }}
                >
                  <Share2 size={17} />
                </a>
              )}
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "9999px",
                    border: "1px solid rgba(255,255,255,0.2)",
                    display: "grid",
                    placeItems: "center"
                  }}
                >
                  <MessageCircle size={17} />
                </a>
              )}
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "16px", marginTop: 0 }}>
              Categories
            </h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "10px" }}>
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/products?category=${encodeURIComponent(cat.name)}`}
                    style={{ color: "#A8A29E", fontSize: "0.92rem" }}
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "16px", marginTop: 0 }}>
              Quick Links
            </h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "10px" }}>
              <li><Link to="/" style={{ color: "#A8A29E", fontSize: "0.92rem" }}>Home</Link></li>
              <li><Link to="/products" style={{ color: "#A8A29E", fontSize: "0.92rem" }}>All Products</Link></li>
              <li><Link to="/offers" style={{ color: "#A8A29E", fontSize: "0.92rem" }}>Offers</Link></li>
              <li><Link to="/about" style={{ color: "#A8A29E", fontSize: "0.92rem" }}>About Us</Link></li>
              <li><Link to="/contact" style={{ color: "#A8A29E", fontSize: "0.92rem" }}>Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "16px", marginTop: 0 }}>
              Store Contact
            </h3>
            <div style={{ display: "grid", gap: "12px", color: "#A8A29E", fontSize: "0.92rem" }}>
              {shopInfo.address ? (
                <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <MapPin size={17} style={{ flexShrink: 0, marginTop: "3px", color: "var(--accent-orange)" }} />
                  <span>{shopInfo.address}</span>
                </div>
              ) : (
                <span>Showroom address to be updated.</span>
              )}
              {shopInfo.phone && (
                <a href={`tel:${shopInfo.phone}`} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                  <Phone size={17} style={{ color: "var(--accent-orange)" }} />
                  <span>{shopInfo.phone}</span>
                </a>
              )}
              {shopInfo.email && (
                <a href={`mailto:${shopInfo.email}`} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                  <Mail size={17} style={{ color: "var(--accent-orange)" }} />
                  <span>{shopInfo.email}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "16px",
            paddingTop: "24px",
            color: "#A8A29E",
            fontSize: "0.86rem"
          }}
        >
          <span>© {new Date().getFullYear()} {shopInfo.name}. All rights reserved.</span>
          <button
            type="button"
            onClick={scrollToTop}
            className="btn"
            style={{
              backgroundColor: "rgba(255,255,255,0.08)",
              color: "#FFFFFF",
              padding: "8px 16px",
              fontSize: "0.85rem"
            }}
          >
            Back to Top <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
