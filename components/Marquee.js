const ITEMS = ["5+ years experience", "AC rooms", "Family friendly", "Parking", "Open 24 hours", "No smoking", "On the Munnar road"];

// The list is repeated so the strip can loop without a gap
export default function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1}>
            {[...ITEMS, ...ITEMS].map((item, i) => <li key={i} aria-hidden={i >= ITEMS.length}>{item}</li>)}
          </ul>
        ))}
      </div>
    </div>
  );
}
