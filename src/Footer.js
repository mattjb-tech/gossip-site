import React from "react";

export default function Footer() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());
    console.log("Contact form submitted", payload);
    e.currentTarget.reset();
    alert("Thanks — your message was recorded.");
  };

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="footer-inner">
        <h3 className="footer-title">Contact Us</h3>

        <form className="footer-form" onSubmit={handleSubmit} aria-label="Contact form">
          <label>
            <span className="label-text">Name</span>
            <input name="name" type="text" required placeholder="Your full name" />
          </label>

          <label>
            <span className="label-text">E‑mail</span>
            <input name="email" type="email" required placeholder="you@example.com" />
          </label>

          <label>
            <span className="label-text">Phone <small>(optional)</small></span>
            <input name="phone" type="tel" placeholder="Optional phone number" />
          </label>

          <label>
            <span className="label-text">Comment type</span>
            <select name="type" required defaultValue="">
              <option value="" disabled>Choose…</option>
              <option value="editorial-complaint">Editorial complaint</option>
              <option value="feedback">Feedback</option>
              <option value="report-story">Report a story</option>
            </select>
          </label>

          <label>
            <span className="label-text">Message</span>
            <textarea name="message" rows="5" required placeholder="Write your message here"></textarea>
          </label>

          <div className="form-actions">
            <button type="submit" className="btn-submit">Send message</button>
          </div>
        </form>

        <div className="footer-note">
          <small>We aim to respond within 497 business days.</small>
        </div>
      </div>
    </footer>
  );
}