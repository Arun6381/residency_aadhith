"use client";
import { useState } from "react";
import PhotoGrid from "./PhotoGrid";

function youtubeEmbedUrl(raw) {
  const value = (raw || "").trim();
  if (!value) return null;

  if (/^[\w-]{11}$/.test(value)) {
    return `https://www.youtube.com/embed/${value}?rel=0`;
  }

  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^www\./, "");
    let id = "";

    if (host === "youtu.be") {
      id = url.pathname.split("/").filter(Boolean)[0] || "";
    } else if (host.endsWith("youtube.com")) {
      if (url.pathname === "/watch") {
        id = url.searchParams.get("v") || "";
      } else {
        const parts = url.pathname.split("/").filter(Boolean);
        if (["embed", "shorts", "live"].includes(parts[0])) {
          id = parts[1] || "";
        }
      }
    }

    return id ? `https://www.youtube.com/embed/${encodeURIComponent(id)}?rel=0` : null;
  } catch {
    return null;
  }
}

export default function PhotoGallery({ rooms }) {
  const [active, setActive] = useState("all");
  const visible = active === "all" ? rooms : rooms.filter((r) => r.folder === active);

  return (
    <>
      <div className="gallery-tabs" role="group" aria-label="Filter gallery by room type">
        <button
          type="button"
          className="gallery-tab"
          aria-pressed={active === "all"}
          onClick={() => setActive("all")}
        >
          All
        </button>
        {rooms.map((room) => (
          <button
            key={room.folder}
            type="button"
            className="gallery-tab"
            aria-pressed={active === room.folder}
            onClick={() => setActive(room.folder)}
          >
            {room.name}
          </button>
        ))}
      </div>

      <div key={active}>
        {visible.map((room) => {
          const embedUrl = youtubeEmbedUrl(room.youtube);
          return (
            <section key={room.folder} className="gallery-section">
              <p className="kicker">
                {room.photos.length} photos{embedUrl ? " · Video tour" : ""}
              </p>
              <h2>{room.name}</h2>
              <p>{room.about}</p>

              {room.photos.length > 0 ? (
                <PhotoGrid photos={room.photos} name={room.name} />
              ) : (
                <p>Photos coming soon.</p>
              )}

              
               {embedUrl && (
                <div className="video-wrap">
                  <iframe
                    src={embedUrl}
                    title={`${room.name} video tour`}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}
