import { AMENITIES } from "../data/site";

function PopularIcon({ type }) {
  switch (type) {
    case "restaurant":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 3v7a2 2 0 0 0 2 2v9M9 3v7a2 2 0 0 1-2 2M7 3v4M17 3v18M17 3c2 2 2 6 0 8" />
        </svg>
      );
    case "parking":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 17V7h4a3 3 0 0 1 0 6H9" />
        </svg>
      );
    case "power":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M13 3L5 14h6l-1 7 9-11h-6l0-7z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 12.5l4 4L18 8.5" />
        </svg>
      );
  }
}

function AmenityGroup({ title, items, className = "" }) {
  return (
    <div className={`amenity-group ${className}`.trim()}>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}

export default function Amenities() {
  return (
    <div className="amenities">
      <div className="popular-bar">
        <p className="popular-tag">Popular Amenities</p>
        <ul className="popular-list">
          {AMENITIES.popular.map(({ label, icon }) => (
            <li key={label}>
              <span className="amenity-icon"><PopularIcon type={icon} /></span>
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="amenity-cols">
        <AmenityGroup title={AMENITIES.basic.title} items={AMENITIES.basic.items} />
        <div className="amenity-stack">
          {AMENITIES.extra.map((group) => (
            <AmenityGroup key={group.title} title={group.title} items={group.items} />
          ))}
        </div>
        <AmenityGroup title={AMENITIES.room.title} items={AMENITIES.room.items} className="amenity-wide" />
      </div>
    </div>
  );
}
