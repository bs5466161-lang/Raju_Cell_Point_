import { shopInfo } from "../data/shopInfo";
import { PageTransition } from "../components/animations/MotionPrimitives";
import { WhyChooseSection } from "../components/home/WhyChooseAndReviews";
import { ShopAndProprietorSection } from "../components/home/ShopAndProprietorSection";

export function About() {
  return (
    <PageTransition>
      <section className="section" style={{ paddingTop: "40px", paddingBottom: "24px" }}>
        <div className="container">
          <span className="badge badge-orange" style={{ marginBottom: "14px" }}>
            About Us
          </span>
          <h1 className="section-title" style={{ marginBottom: "16px" }}>
            About <span>{shopInfo.name}</span>
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", maxWidth: "720px", lineHeight: 1.7 }}>
            {shopInfo.description}
          </p>
        </div>
      </section>

      <WhyChooseSection />
      <ShopAndProprietorSection />
    </PageTransition>
  );
}
