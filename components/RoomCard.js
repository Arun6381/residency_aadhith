"use client";
import { useEffect, useRef, useState } from "react";
import { BOOKING_SITES, HOTEL } from "../data/site";
import Gallery from "./Gallery";

const LABELS = { adults: "Adults per room", children: "Children", bed: "Bed", size: "Room size", price: "Price from" };

export default function RoomCard({ room, photos }) {
  const [open, setOpen] = useState(false);
  const dialog = useRef(null);

  useEffect(() => {
    if (open && dialog.current && !dialog.current.open) {
      dialog.current.showModal();
    }
  }, [open]);

  const sites = BOOKING_SITES.map((site) => ({
    ...site,
    url: room[site.name.toLowerCase()] || site.url,
  }));

  return (
    <article className="room">
      <Gallery photos={photos} name={room.name} />
      <div className="body">
        <h3>{room.name}</h3>
        <p>{room.about}</p>
        <dl>
          {Object.entries(LABELS).map(([key, label]) => (
            <div key={key} style={{ display: "contents" }}><dt>{label}</dt><dd>{room[key] || "Ask us"}</dd></div>
          ))}
          <dt>Cooling</dt><dd>Air conditioned</dd>
        </dl>
        <button type="button" className="btn" onClick={() => setOpen(true)}>Check availability</button>
      </div>

      {open && (
        <dialog
          ref={dialog}
          className="book-dialog"
          aria-labelledby={`book-${room.folder}`}
          onClose={() => setOpen(false)}
          onClick={(e) => { if (e.target === dialog.current) dialog.current.close(); }}
        >
          <div className="book-box">
            <div className="book-head">
              <div>
                <p className="kicker">Check availability</p>
                <h3 id={`book-${room.folder}`}>{room.name}</h3>
              </div>
              <button type="button" className="book-close" aria-label="Close" onClick={() => dialog.current.close()}>×</button>
            </div>
            <p className="book-sub">Choose a booking site to check live dates and prices:</p>
            <div className="book-links">
              {sites.map((site) => (
                <a
                  key={site.name}
                  className="book-link"
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>
                    <strong>{site.name}</strong>
                    <small>{site.url}</small>
                  </span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
            <p className="book-foot">
              Or call us directly at <a href={`tel:${HOTEL.phoneLink}`}>{HOTEL.phone}</a>
            </p>
          </div>
        </dialog>
      )}
    </article>
  );
}
