"use client";
import { useState } from "react";
import { HOTEL } from "../data/site";
import Gallery from "./Gallery";

const LABELS = { adults: "Adults per room", children: "Children", bed: "Bed", size: "Room size", price: "Price from" };

export default function RoomCard({ room, photos }) {
  const [showNote, setShowNote] = useState(false);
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
        {room.book ? (
          <a className="btn" href={room.book} target="_blank" rel="noopener noreferrer">Check availability</a>
        ) : (
          <button type="button" className="btn" onClick={() => setShowNote(true)}>Check availability</button>
        )}
        {showNote && <p className="note">Online booking is not linked yet. Please call {HOTEL.phone}.</p>}
      </div>
    </article>
  );
}
