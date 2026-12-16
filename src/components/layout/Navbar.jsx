import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X, Search, ChevronDown, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { shopInfo } from "../../data/shopInfo";
import { categories } from "../../data/categories";
import { getWhatsAppUrl } from "../../utils/helpers";
import "./Navbar.css";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catDropdown, setCatDropdown] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const whatsappUrl = getWhatsAppUrl();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
      setMobileOpen(false);
    }
  };

  return (
    <header className={`navbar-wrapper ${scrolled ? "scrolled" : ""}`}>
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo" onClick={() => setMobileOpen(false)}>
          {shopInfo.logoImage ? (
            <img
              src={shopInfo.logoImage}
              alt={shopInfo.name}
              style={{ height: "38px", width: "auto", borderRadius: "8px", objectFit: "contain" }}
            />
          ) : (
            <span className="navbar-logo-mark">RC</span>
          )}
          <span>{shopInfo.name}</span>
        </Link>

        <nav className="navbar-links" aria-label="Main navigation">
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            Home
          </NavLink>

          <div
            className="nav-dropdown-wrapper"
            onMouseEnter={() => setCatDropdown(true)}
            onMouseLeave={() => setCatDropdown(false)}
          >
            <button
              type="button"
              className="nav-link"
              style={{ background: "none", border: "none" }}
              onClick={() => setCatDropdown((prev) => !prev)}
              aria-expanded={catDropdown}
            >
              Categories <ChevronDown size={15} />
            </button>
            <AnimatePresence>
              {catDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18 }}
                  className="nav-dropdown-menu"
                >
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/products?category=${encodeURIComponent(cat.name)}`}
                      className="nav-dropdown-item"
                      onClick={() => setCatDropdown(false)}
                    >
                      <span>{cat.name}</span>
                    </Link>
                  ))}
                  <Link
                    to="/categories"
                    className="nav-dropdown-item"
                    style={{ borderTop: "1px solid var(--border-color)", marginTop: "4px" }}
                    onClick={() => setCatDropdown(false)}
                  >
                    <span>All Categories</span>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/products" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            Products
          </NavLink>
          <NavLink to="/offers" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            Offers
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            About Us
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            Contact Us
          </NavLink>
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="icon-btn"
            aria-label="Search products"
            onClick={() => setSearchOpen((prev) => !prev)}
          >
            <Search size={18} />
          </button>

          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ padding: "9px 18px", fontSize: "0.88rem" }}
            >
              <MessageCircle size={16} />
              <span className="hide-mobile">WhatsApp</span>
            </a>
          )}

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={{
              backgroundColor: "var(--bg-secondary)",
              borderTop: "1px solid var(--border-color)",
              overflow: "hidden"
            }}
          >
            <form
              onSubmit={handleSearchSubmit}
              className="container"
              style={{ display: "flex", gap: "10px", padding: "14px 20px" }}
            >
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search smartphones, tablets, earbuds, TVs, ACs..."
                autoFocus
                style={{
                  flex: 1,
                  padding: "10px 16px",
                  borderRadius: "var(--radius-pill)",
                  border: "1px solid var(--border-color)",
                  fontSize: "0.95rem",
                  outline: "none"
                }}
              />
              <button type="submit" className="btn btn-primary">
                Search
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mobile-drawer"
          >
            <div className="mobile-nav-list">
              {[
                { to: "/", label: "Home" },
                { to: "/categories", label: "Categories" },
                { to: "/products", label: "Products" },
                { to: "/offers", label: "Offers" },
                { to: "/about", label: "About Us" },
                { to: "/contact", label: "Contact Us" }
              ].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) => `mobile-nav-link ${isActive ? "active" : ""}`}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
