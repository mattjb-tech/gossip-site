import React, { useMemo } from "react";
import newsData from "./data/cards.json";

function shuffle(array) {
  const a = array.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export default function PopularList() {
  const items = useMemo(
    () =>
      shuffle(newsData).map((n) => ({
        title: n.text.title,
        category: (n.categories && n.categories[0]) || "",
      })),
    []
  );

  return (
    <section id="popular" className="popular-list" aria-labelledby="popular-heading">
      <h3 id="popular-heading" className="popular-heading">Popular titles</h3>
      <ul>
        {items.map((item, i) => (
          <li key={i}>
            <span className="popular-item">{item.title}</span>
            {item.category && (
              <span className={`category-pill ${"cat-" + item.category}`} aria-hidden="true">
                {capitalize(item.category)}
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}