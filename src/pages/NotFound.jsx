import { Link } from "react-router-dom";
import { PageTransition } from "../components/animations/MotionPrimitives";

export function NotFound() {
  return (
    <PageTransition>
      <section className="section" style={{ textAlign: "center" }}>
        <div className="container">
          <h1 className="section-title" style={{ marginBottom: "12px" }}>
            404 — Page <span>Not Found</span>
          </h1>
          <p style={{ color: "var(--text-secondary)", margin: "0 0 24px" }}>
            The page you are looking for does not exist.
          </p>
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
