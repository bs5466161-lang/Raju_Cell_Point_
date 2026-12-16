import { Link } from "react-router-dom";
import { Tag } from "lucide-react";
import { offers } from "../data/offers";
import { PageTransition } from "../components/animations/MotionPrimitives";

export function Offers() {
  return (
    <PageTransition>
      <section className="section" style={{ paddingTop: "40px" }}>
        <div className="container">
          <div className="section-header">
            <div>
              <h1 className="section-title">
                Store <span>Offers</span>
              </h1>
              <p className="section-subtitle">
                Verified seasonal promotions and in-store deals from Raju Cell Point.
              </p>
            </div>
          </div>

          {offers.length === 0 ? (
            <div className="card" style={{ padding: "48px 24px", textAlign: "center" }}>
              <Tag size={32} style={{ color: "var(--accent-orange)", margin: "0 auto 12px" }} />
              <h2 style={{ margin: "0 0 8px", fontSize: "1.35rem" }}>No active offers listed right now</h2>
              <p style={{ color: "var(--text-secondary)", margin: "0 0 24px" }}>
                Browse our full product catalogue or contact our showroom directly for current pricing.
              </p>
              <Link to="/products" className="btn btn-primary">
                Browse Products
              </Link>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
              {offers.map((offer, idx) => (
                <div key={idx} className="card" style={{ padding: "24px" }}>
                  <h3 style={{ margin: "0 0 8px" }}>{offer.title}</h3>
                  <p style={{ color: "var(--text-secondary)", margin: 0 }}>{offer.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
