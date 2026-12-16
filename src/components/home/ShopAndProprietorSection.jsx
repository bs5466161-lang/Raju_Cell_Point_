import { Phone, MessageCircle, MapPin, Mail, Clock, User } from "lucide-react";
import { shopInfo } from "../../data/shopInfo";
import { getWhatsAppUrl } from "../../utils/helpers";
import { RevealOnScroll } from "../animations/MotionPrimitives";

export function ShopAndProprietorSection() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <section className="section" id="shop-info">
      <div className="container">
        <RevealOnScroll>
          <div className="section-header">
            <div>
              <h2 className="section-title">
                Showroom &amp; <span>Proprietor</span>
              </h2>
              <p className="section-subtitle">
                Visit {shopInfo.name} or connect with us directly for product enquiries.
              </p>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "24px",
              alignItems: "start"
            }}
          >
            {/* Shop Details Card */}
            <div className="card" style={{ padding: "32px" }}>
              {shopInfo.storeImage && (
                <div
                  style={{
                    borderRadius: "var(--radius-sm)",
                    overflow: "hidden",
                    marginBottom: "20px",
                    aspectRatio: "16 / 9",
                    border: "1px solid var(--border-color)"
                  }}
                >
                  <img
                    src={shopInfo.storeImage}
                    alt={`${shopInfo.name} Storefront`}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              )}
              <span className="badge badge-orange" style={{ marginBottom: "14px" }}>
                Shop Information
              </span>
              <h3 style={{ fontSize: "1.5rem", fontWeight: 800, margin: "0 0 18px" }}>
                {shopInfo.name}
              </h3>

              <div style={{ display: "grid", gap: "14px", color: "var(--text-secondary)", fontSize: "0.95rem" }}>
                <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <MapPin size={18} style={{ color: "var(--accent-orange)", flexShrink: 0, marginTop: "2px" }} />
                  <span>{shopInfo.address || "Showroom address will be updated shortly."}</span>
                </div>

                {shopInfo.openingHours && (
                  <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <Clock size={18} style={{ color: "var(--accent-orange)", flexShrink: 0 }} />
                    <span>{shopInfo.openingHours}</span>
                  </div>
                )}

                {shopInfo.phone && (
                  <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <Phone size={18} style={{ color: "var(--accent-orange)", flexShrink: 0 }} />
                    <span>{shopInfo.phone}</span>
                  </div>
                )}

                {shopInfo.email && (
                  <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <Mail size={18} style={{ color: "var(--accent-orange)", flexShrink: 0 }} />
                    <span>{shopInfo.email}</span>
                  </div>
                )}
              </div>

              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "24px" }}>
                {shopInfo.phone && (
                  <a href={`tel:${shopInfo.phone}`} className="btn btn-primary">
                    <Phone size={16} /> Call Now
                  </a>
                )}
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <MessageCircle size={16} /> WhatsApp
                  </a>
                )}
                {shopInfo.mapsUrl && (
                  <a
                    href={shopInfo.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-dark"
                  >
                    <MapPin size={16} /> Get Directions
                  </a>
                )}
                {shopInfo.email && (
                  <a href={`mailto:${shopInfo.email}`} className="btn btn-secondary">
                    <Mail size={16} /> Email
                  </a>
                )}
              </div>
            </div>

            {/* Proprietor Details Card */}
            <div className="card" style={{ padding: "32px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <span className="badge badge-dark" style={{ marginBottom: "14px" }}>
                  Proprietor Information
                </span>

                <div style={{ display: "flex", alignItems: "center", gap: "18px", marginBottom: "18px" }}>
                  {shopInfo.proprietorImage ? (
                    <img
                      src={shopInfo.proprietorImage}
                      alt={shopInfo.proprietorName || "Proprietor"}
                      style={{
                        width: "96px",
                        height: "96px",
                        borderRadius: "16px",
                        objectFit: "cover",
                        border: "2px solid var(--border-color)"
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: "76px",
                        height: "76px",
                        borderRadius: "50%",
                        backgroundColor: "var(--bg-primary)",
                        border: "1px solid var(--border-color)",
                        display: "grid",
                        placeItems: "center",
                        color: "var(--accent-orange)"
                      }}
                    >
                      <User size={32} />
                    </div>
                  )}

                  <div>
                    <h3 style={{ fontSize: "1.35rem", fontWeight: 800, margin: "0 0 4px" }}>
                      {shopInfo.proprietorName || "Proprietor Details"}
                    </h3>
                    <div style={{ color: "var(--text-secondary)", fontSize: "0.92rem", fontWeight: 600 }}>
                      {shopInfo.proprietorDesignation || "Proprietor"} · {shopInfo.name}
                    </div>
                  </div>
                </div>

                <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.65, margin: 0 }}>
                  {shopInfo.proprietorIntro ||
                    `Welcome to ${shopInfo.name}. We are committed to helping you choose the right smartphone, tablet, audio device, television, or air conditioner for your needs.`}
                </p>
              </div>
            </div>
          </div>

          {shopInfo.mapsEmbedUrl && (
            <div
              className="card"
              style={{
                marginTop: "24px",
                overflow: "hidden",
                borderRadius: "var(--radius-md)"
              }}
            >
              <iframe
                src={shopInfo.mapsEmbedUrl}
                title={`${shopInfo.name} Location`}
                width="100%"
                height="360"
                style={{ border: 0, display: "block" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          )}
        </RevealOnScroll>
      </div>
    </section>
  );
}
