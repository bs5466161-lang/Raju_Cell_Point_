import { useState } from "react";
import { X, Megaphone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { announcements } from "../../data/offers";

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (!announcements || announcements.length === 0 || dismissed) {
    return null;
  }

  const active = announcements[0];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: "auto", opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        style={{
          backgroundColor: "#171717",
          color: "#FFFFFF",
          fontSize: "0.85rem",
          padding: "8px 16px"
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px", margin: "0 auto" }}>
            <Megaphone size={15} color="#FF4B1F" />
            <span>{active.text}</span>
          </div>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss announcement"
            style={{
              background: "transparent",
              border: "none",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              padding: "4px"
            }}
          >
            <X size={16} />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
