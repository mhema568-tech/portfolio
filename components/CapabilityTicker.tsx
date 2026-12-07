"use client";

const items = [
  "3D CONCEPTS",
  "ARCHITECTURAL SHOP DRAWINGS",
  "VALUE ENGINEERING",
  "CNC FABRICATION",
  "EXHIBITION BOOTHS",
  "BTL ACTIVATIONS",
  "ON-SITE INSTALLATION",
  "MATERIAL OPTIMIZATION",
];

export default function CapabilityTicker() {
  const line = [...items, ...items];

  return (
    <div className="ticker" aria-label="Core capabilities">
      <div className="ticker-track">
        {line.map((item, index) => (
          <span className="ticker-item" key={`${item}-${index}`} aria-hidden={index >= items.length}>
            {item}
            <i />
          </span>
        ))}
      </div>
    </div>
  );
}
