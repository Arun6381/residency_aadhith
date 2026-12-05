"use client";
import { HOTEL, ROOMS } from "../data/site";

export default function EnquiryForm() {
  function send(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = `Enquiry for ${HOTEL.name}\nName: ${f.get("name")}\nPhone: ${f.get("phone")}\nRoom: ${f.get("room")}\n${f.get("message")}`;
    window.open(`https://wa.me/${HOTEL.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  }
  return (
    <form onSubmit={send}>
      <label>Full name<input name="name" placeholder="Your full name" autoComplete="name" required /></label>
      <label>Phone number<input name="phone" type="tel" placeholder="Your mobile number" autoComplete="tel" required /></label>
      <label>Room type<select name="room">{ROOMS.map((r) => <option key={r.name}>{r.name}</option>)}</select></label>
      <label>Message<textarea name="message" rows={4} placeholder="Check-in date, number of guests and any questions" /></label>
      <button className="btn">Send message on WhatsApp</button>
    </form>
  );
}
