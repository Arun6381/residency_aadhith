import { HOTEL, REVIEWS } from "../data/site";

function Stars({ count }) {
  return (
    <span className="stars" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M10 1.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L1.6 7.6l5.8-.8L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

export default function Reviews() {
  return (
    <div className="reviews">
      <div className="reviews-head">
        <div className="reviews-score">
          <strong>{REVIEWS.rating}</strong>
          <div>
            <Stars count={5} />
            <p>Rated {REVIEWS.rating} / {REVIEWS.outOf} on {REVIEWS.platforms}</p>
          </div>
        </div>
        <a className="btn alt" href={HOTEL.map} target="_blank" rel="noopener noreferrer">
          View on Google Maps
        </a>
      </div>

      <div className="review-grid">
        {REVIEWS.items.map((item) => (
          <article key={item.title} className="review-card">
            <div className="review-top">
              <Stars count={item.rating} />
              <span className="review-source">{item.source}</span>
            </div>
            <h3>{item.title}</h3>
            <p>&ldquo;{item.quote}&rdquo;</p>
          </article>
        ))}
      </div>
    </div>
  );
}
