import React from "react";

function Sidebar({ isOpen, onClose }) {
  const delay = 220;

  const scrollElementFullyIntoView = (el) => {
    if (!el) return;
    const header = document.querySelector(".header-container");
    const headerH = header ? header.getBoundingClientRect().height : 0;
    const rect = el.getBoundingClientRect();
    const absoluteTop = rect.top + window.scrollY;
    const absoluteBottom = absoluteTop + rect.height;
    const viewportH = window.innerHeight;

    
    if (rect.height <= viewportH) {
      let target = absoluteBottom - viewportH;
      const topTarget = absoluteTop - headerH;
      if (topTarget > target) target = topTarget;
      window.scrollTo({ top: Math.max(0, Math.floor(target)), behavior: "smooth" });
    } else {
      const target = absoluteTop - headerH;
      window.scrollTo({ top: Math.max(0, Math.floor(target)), behavior: "smooth" });
    }
  };

  const goToPopular = () => {
    onClose();
    const el = document.getElementById("popular");
    setTimeout(() => scrollElementFullyIntoView(el), delay);
  };

  const goHome = () => {
    onClose();
    window.location.reload();
  };

  const goToContact = () => {
    onClose();
    const el = document.querySelector(".site-footer");
    setTimeout(() => {
      if (el) {
        scrollElementFullyIntoView(el);
      } else {
        window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
      }
    }, delay);
  };

  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpen ? "open" : ""}`}
        onClick={onClose}
        aria-hidden={!isOpen}
      />
      <aside className={`sidebar ${isOpen ? "open" : ""}`} aria-hidden={!isOpen}>
        <button className="sidebar-close" onClick={onClose} aria-label="Close menu">
          ×
        </button>
        <nav>
          <ul>
            <li><button onClick={goHome}>Home</button></li>
            <li><button onClick={goToPopular}>Popular</button></li>
            <li><button onClick={goToContact}>Contact Us</button></li>
          </ul>
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;