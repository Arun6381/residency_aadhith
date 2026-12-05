// Google's embedded map. It needs no API key and shows its own place card.
const QUERY = encodeURIComponent("Aadhith Residency, Munnar - Udumalpet Road, near Kiruthi Senthil Auditorium, Udumalpet, Tamil Nadu 642112");

export default function LocationMap() {
  return (
    <iframe className="map" title="Map showing Aadhith Residency" loading="lazy" allowFullScreen
      referrerPolicy="no-referrer-when-downgrade"
      src={`https://www.google.com/maps?q=${QUERY}&z=15&output=embed`} />
  );
}
