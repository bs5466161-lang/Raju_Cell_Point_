import { ShieldCheck, Layers, MessageSquare, Sparkles, Star } from "lucide-react";
import { shopInfo } from "../../data/shopInfo";
import { reviews } from "../../data/reviews";
import { RevealOnScroll, StaggerContainer, StaggerItem } from "../animations/MotionPrimitives";

const icons = [Sparkles, Layers, MessageSquare, ShieldCheck];

export function WhyChooseSection() {
  return (
    <section className="section" style={{ backgroundColor: "var(--bg-secondary)" }}>
      <div className="container">
        <RevealOnScroll>
          <div className="section-header">
            <div>
              <h2 className="section-title">
                Why Choose <span>{shopInfo.name}</span>
              </h2>
              <p className="section-subtitle">
                Dedicated in-store guidance and multi-category electronics support.
              </p>
            </div>
          </div>
        </RevealOnScroll>

        <StaggerContainer
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: "20px"
          }}
        >
          {shopInfo.whyChoose.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <StaggerItem key={item.id}>
                <div
                  className="card"
                  style={{
                    padding: "26px",
                    height: "100%",
                    backgroundColor: "var(--bg-primary)"
                  }}
                >
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "12px",
                      backgroundColor: "rgba(255, 75, 31, 0.12)",
                      color: "var(--accent-orange)",
                      display: "grid",
                      placeItems: "center",
                      marginBottom: "16px"
                    }}
                  >
                    <Icon size={22} />
                  </div>
                  <h3 style={{ fontSize: "1.1rem", fontWeight: 700, margin: "0 0 8px" }}>
                    {item.title}
                  </h3>
                  <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.92rem", lineHeight: 1.55 }}>
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}

export function ReviewsSection() {
  // Only display genuine reviews supplied in src/data/reviews.js
  if (!reviews || reviews.length === 0) return null;

  return (
    <section className="section">
      <div className="container">
        <RevealOnScroll>
          <div className="section-header">
            <div>
              <h2 className="section-title">
                Customer <span>Reviews</span>
              </h2>
              <p className="section-subtitle">What our showroom visitors say.</p>
            </div>
          </div>
        </RevealOnScroll>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "20px"
          }}
        >
          {reviews.map((rev, i) => (
            <div key={i} className="card" style={{ padding: "24px" }}>
              <div style={{ display: "flex", gap: "4px", color: "var(--accent-orange)", marginBottom: "12px" }}>
                {Array.from({ length: rev.rating || 5 }).map((_, idx) => (
                  <Star key={idx} size={16} fill="currentColor" />
                ))}
              </div>
              <p style={{ margin: "0 0 14px", fontSize: "0.95rem", lineHeight: 1.6 }}>
                "{rev.comment}"
              </p>
              <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>{rev.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
