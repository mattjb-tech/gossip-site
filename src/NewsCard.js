import React, { useState } from "react";

function NewsCard({ data }) {
  const { id, image, categories, text = {} } = data;
  const [vote, setVote] = useState(null); // 'up' | 'down' | null

  const toggleVote = (type) => {
    setVote((prev) => (prev === type ? null : type));
  };

  return (
    <div className="newscard-container">
      <img src={image} alt={text.title || "News image"} />
      <div className="newscard-textbox">
        <h2>{text.title}</h2>
        <p>{text.caption}</p>

        <div className="vote-controls" aria-hidden={false}>
          <button
            type="button"
            className={`vote-button up${vote === "up" ? " active" : ""}`}
            onClick={() => toggleVote("up")}
            aria-pressed={vote === "up"}
            aria-label="Thumbs up"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M2 20h2V9H2v11zM22 9c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L13.17 0 6.59 6.59C6.22 6.95 6 7.45 6 7.97V19c0 1.1.9 2 2 2h8c.78 0 1.45-.45 1.77-1.11L22 11.5V9z"/>
            </svg>
          </button>

          <button
            type="button"
            className={`vote-button down${vote === "down" ? " active" : ""}`}
            onClick={() => toggleVote("down")}
            aria-pressed={vote === "down"}
            aria-label="Thumbs down"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M22 4h-2v11h2V4zM2 15c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79.44 1.06L10.83 24l6.58-6.59c.37-.36.59-.86.59-1.38V5c0-1.1-.9-2-2-2H9c-.78 0-1.45.45-1.77 1.11L2 12.5V15z"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default NewsCard;