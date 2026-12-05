// All the details you may want to change are in this file.
export const HOTEL = {
  name: "Aadhith Residency",
  phone: "+91 93443 45045",
  phoneLink: "+919344345045",
  whatsapp: "919344345045",
  map: "https://maps.app.goo.gl/gG6L4CFC3fD4K99WA",
};

// folder: copy that room's photos into public/rooms/<folder>. They show up automatically,
//         in file name order (1.jpg, 2.jpg, 3.jpg ...).
// book:   paste the MakeMyTrip link for the room
// Empty details show as "Ask us".
export const ROOMS = [
  { name: "Premium Room AC (King)", folder: "premium-room", about: "An air-conditioned room with a king bed.",
    bed: "1 King bed", adults: "", children: "", size: "", price: "", book: "" },
  { name: "Little Family Room AC", folder: "little-family-room", about: "An air-conditioned room for a small family.",
    bed: "", adults: "", children: "", size: "", price: "", book: "" },
  { name: "Vast Family Room AC", folder: "vast-family-room", about: "An air-conditioned room for a larger family or group.",
    bed: "", adults: "", children: "", size: "", price: "", book: "" },
];
