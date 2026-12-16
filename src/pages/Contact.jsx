import { PageTransition } from "../components/animations/MotionPrimitives";
import { ShopAndProprietorSection } from "../components/home/ShopAndProprietorSection";

export function Contact() {
  return (
    <PageTransition>
      <div style={{ paddingTop: "20px" }}>
        <ShopAndProprietorSection />
      </div>
    </PageTransition>
  );
}
