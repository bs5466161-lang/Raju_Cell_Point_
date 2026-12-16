import { Link } from "react-router-dom";
import { ArrowRight, Smartphone, Tablet, Headphones, Tv, Wind } from "lucide-react";
import { RevealOnScroll } from "../animations/MotionPrimitives";

const promos = [
  {
    id: "mobiles",
    icon: Smartphone,
    title: "Next-Gen Smartphones",
    subtitle: "5G performance, pro-grade cameras, and all-day battery life.",
    category: "Mobiles",
    bg: "#171717",
    color: "#FFFFFF"
  },
  {
    id: "tablets",
    icon: Tablet,
    title: "Tablets for Work & Play",
    subtitle: "Crisp displays and portable power for study, creativity, and streaming.",
    category: "Tablets",
    bg: "#FFFFFF",
    color: "#171717"
  },
  {
    id: "earbuds",
    icon: Headphones,
    title: "Immersive Wireless Audio",
    subtitle: "Active noise cancellation and crystal-clear calls on the go.",
    category: "Earbuds",
    bg: "#FF4B1F",
    color: "#FFFFFF"
  },
  {
    id: "televisions",
    icon: Tv,
    title: "4K & Smart Televisions",
    subtitle: "Cinema-grade visuals and smart entertainment for your living room.",
    category: "Televisions",
    bg: "#FFFFFF",
    color: "#171717"
  },
  {
    id: "air-conditioners",
    icon: Wind,
    title: "Energy-Efficient Cooling",
    subtitle: "Inverter split air conditioners built for quiet, reliable comfort.",
    category: "Air Conditioners",
    bg: "#171717",
    color: "#FFFFFF"
  }
];

export function CategoryPromotions() {
  return (
    <section className="section">
      <div className="container" style={{ display: "grid", gap: "20px" }}>
        {promos.map((promo, idx) => {
          const Icon = promo.icon;
          const isEven = idx % 2 === 0;
          return (
            <RevealOnScroll key={promo.id} delay={0.04}>
              <div
                style={{
                  backgroundColor: promo.bg,
                  color: promo.color,
                  borderRadius: "var(--radius-lg)",
                  padding: "36px 32px",
                  border: promo.bg === "#FFFFFF" ? "1px solid var(--border-color)" : "none",
                  display: "flex",
                  flexDirection: isEven ? "row" : "row-reverse",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "24px"
                }}
              >
                <div style={{ maxWidth: "560px" }}>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "10px", opacity: 0.85 }}>
                    <Icon size={20} />
                    <span style={{ fontSize: "0.85rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.04em" }}>
                      {promo.category}
                    </span>
                  </div>
                  <h3 style={{ fontSize: "clamp(1.4rem, 2.5vw, 2rem)", fontWeight: 800, margin: "0 0 8px" }}>
                    {promo.title}
                  </h3>
                  <p style={{ margin: 0, opacity: 0.82, fontSize: "0.98rem" }}>{promo.subtitle}</p>
                </div>

                <Link
                  to={`/products?category=${encodeURIComponent(promo.category)}`}
                  className="btn"
                  style={{
                    backgroundColor: promo.bg === "#FF4B1F" ? "#FFFFFF" : "var(--accent-orange)",
                    color: promo.bg === "#FF4B1F" ? "#171717" : "#FFFFFF"
                  }}
                >
                  Explore {promo.category} <ArrowRight size={16} />
                </Link>
              </div>
            </RevealOnScroll>
          );
        })}
      </div>
    </section>
  );
}
