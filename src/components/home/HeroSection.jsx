import { Link } from "react-router-dom";
import { ArrowRight, Smartphone, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { shopInfo } from "../../data/shopInfo";

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      style={{
        padding: "40px 0 64px",
        overflow: "hidden"
      }}
    >
      <div
        className="container"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "40px",
          alignItems: "center"
        }}
      >
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="badge badge-orange" style={{ marginBottom: "18px" }}>
            <Sparkles size={14} /> {shopInfo.name} · Electronics Showroom
          </span>

          <h1
            style={{
              fontSize: "clamp(2.25rem, 4.8vw, 3.75rem)",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.035em",
              margin: "0 0 20px"
            }}
          >
            Elevate Your{" "}
            <span style={{ color: "var(--accent-orange)" }}>Everyday</span>{" "}
            Technology Experience.
          </h1>

          <p
            style={{
              fontSize: "1.08rem",
              color: "var(--text-secondary)",
              lineHeight: 1.65,
              maxWidth: "520px",
              margin: "0 0 28px"
            }}
          >
            {shopInfo.description}
          </p>

          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
            <Link to="/products" className="btn btn-primary">
              Explore Products <ArrowRight size={17} />
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              Contact Our Store
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: "relative" }}
        >
          <div
            style={{
              borderRadius: "var(--radius-lg)",
              overflow: "hidden",
              boxShadow: "var(--shadow-lg)",
              border: "1px solid var(--border-color)",
              backgroundColor: "var(--bg-secondary)",
              aspectRatio: "4 / 3"
            }}
          >
            <img
              src="/images/hero/hero-lifestyle.jpg"
              alt="Smartphones, tablets, and wireless earbuds at Raju Cell Point"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover"
              }}
            />
          </div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="card"
            style={{
              position: "absolute",
              bottom: "18px",
              left: "18px",
              padding: "12px 16px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              borderRadius: "var(--radius-sm)"
            }}
          >
            <span
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                backgroundColor: "rgba(255, 75, 31, 0.12)",
                color: "var(--accent-orange)",
                display: "grid",
                placeItems: "center"
              }}
            >
              <Smartphone size={18} />
            </span>
            <div>
              <div style={{ fontSize: "0.82rem", fontWeight: 700 }}>5 Major Categories</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
                Mobiles · Tablets · Audio · TVs · ACs
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
