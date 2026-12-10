import React from "react";

export default function Marquee({ items = [], ariaLabel = "Skills and technologies" }) {
  const list = [...items, ...items];

  return (
    <div className="marquee" aria-label={ariaLabel}>
      <div className="marquee__viewport">
        <div className="marquee__track">
          {list.map((item, i) => (
            <span className="marquee__item" key={`${item}-${i}`} aria-hidden={i >= items.length}>
              <span className="marquee__dot" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
