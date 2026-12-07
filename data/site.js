// All the details you may want to change are in this file.
export const HOTEL = {
  name: "Aadhith Residency",
  phone: "+91 93443 45045",
  phoneLink: "+919344345045",
  whatsapp: "919344345045",
  map: "https://maps.app.goo.gl/gG6L4CFC3fD4K99WA",
  youtube: "",
};

export const OWNER = {
  name: "V. Ramakrishnan",
  role: "Owner",
  experience: "5+ Years Experience",
  note: "With over five years of experience in hospitality, committed to offering families, wedding guests, and Munnar travellers a calm, clean, and welcoming stay on the Udumalpet – Munnar Road.",
};

// Paste your direct Aadhith Residency listing URLs for Goibibo and MakeMyTrip here.
// You can also set per-room goibibo / makemytrip links on any item in ROOMS below.
export const BOOKING_SITES = [
  { name: "Goibibo", url: "https://www.goibibo.com/hotels/aadhith-residency-hotel-in-udumalapet-202608251114378541/" },
  { name: "MakeMyTrip", url: "https://www.makemytrip.com/hotels/hotel-details/?checkin=12062026&checkout=12072026&city=CTUDU&country=IN&locusId=CTUDU&locusType=city&regionNearByExp=3&roomStayQualifier=2e0e&rsc=1e2e0e&searchText=Aadhith+Residency&topHtlId=202608251114378541&unified=true&hotelId=202608251114378541&_uCurrency=INR&lat=10.54453&lng=77.22678&rank=1&isPropSearch=T" },
  { name: "Booking.Com", url: "https://www.booking.com/hotel/in/aadhith-residency.en-gb.html?aid=2127562&label=metagha-link-MRIN-hotel-17208658_dev-desktop_los-1_bw-5_dow-Thursday_defdate-1_room-0_gstadt-2_rateid-public_aud-0_gacid-_mcid-50_bc-AQaVUg_ppa-0_clrid-0_ad-0_gstkid-0_checkin-20261210_ppt-B&sid=b8d0b9d597c12a7c52edff59f6648ac9&all_sr_blocks=1720865801_444347294_2_0_0&checkin=2026-12-10&checkout=2026-12-11&dest_id=17208658&dest_type=hotel&dist=0&group_adults=2&group_children=0&hapos=1&highlighted_blocks=1720865801_444347294_2_0_0&hpos=1&matching_block_id=1720865801_444347294_2_0_0&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&sr_pri_blocks=1720865801_444347294_2_0_0__174240&srepoch=1796488660&srpvid=d6b8d780fc99766bea4024f231d69161&type=total&ucfs=1&" },
  {name: "Agoda", url: "https://www.agoda.com/en-in/aadhith-residency/hotel/all/udumalpet-in.html?countryId=35&finalPriceView=1&isShowMobileAppPrice=false&cid=1922885&numberOfBedrooms=&familyMode=false&adults=1&children=0&rooms=1&maxRooms=0&checkIn=2026-12-15&isCalendarCallout=false&childAges=&numberOfGuest=0&missingChildAges=false&travellerType=0&showReviewSubmissionEntry=false&currencyCode=INR&isFreeOccSearch=false&tag=076b3e16-3a79-48d5-a8c9-1894c6cc466a&flightSearchCriteria=%5Bobject+Object%5D&los=1&searchrequestid=e88c6e82-5055-4187-b0a1-1588444e6a52&ds=W2sNtzFwxqynGLWR" }
];

// folder:  copy that room's photos into public/rooms/<folder>. They show up automatically,
//          in file name order (1.jpg, 2.jpg, 3.jpg ...).
// book:    paste the booking link for the room
// youtube: paste the room's YouTube video URL (watch, youtu.be, or shorts) to show it in Photo Gallery
// Empty details show as "Ask us".
export const ROOMS = [
  { name: "Premium Room AC (King)", folder: "premium-room", about: "An air-conditioned upper-floor room with a king bed, sofa-cum-bed, mountain view, and attached bathroom.",
    bed: "1 King bed + 1 Sofa bed", adults: "2 (max 3)", children: "Allowed (0–2 yrs free)", size: "160 sq. ft.", price: "1800/-", youtube: "", book: "https://www.booking.com/hotel/in/aadhith-residency.en-gb.html?aid=2127562&label=metagha-link-MRIN-hotel-17208658_dev-desktop_los-1_bw-5_dow-Thursday_defdate-1_room-0_gstadt-2_rateid-public_aud-0_gacid-_mcid-50_bc-AQaVUg_ppa-0_clrid-0_ad-0_gstkid-0_checkin-20261210_ppt-B&sid=b8d0b9d597c12a7c52edff59f6648ac9&all_sr_blocks=1720865801_444347294_2_0_0&checkin=2026-12-10&checkout=2026-12-11&dest_id=17208658&dest_type=hotel&dist=0&group_adults=2&group_children=0&hapos=1&highlighted_blocks=1720865801_444347294_2_0_0&hpos=1&matching_block_id=1720865801_444347294_2_0_0&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&sr_pri_blocks=1720865801_444347294_2_0_0__174240&srepoch=1796488660&srpvid=d6b8d780fc99766bea4024f231d69161&type=total&ucfs=1&" },
  { name: "Little Family Room AC", folder: "little-family-room", about: "An air-conditioned family room with monument view, attached bathroom, and sofa-cum-beds.",
    bed: "2 Queen beds + 2 Sofa beds", adults: "Up to 8", children: "Allowed (0–2 yrs free)", size: "~355 sq. ft.", price: "3800/-", youtube: "", book: "https://www.booking.com/hotel/in/aadhith-residency.en-gb.html?aid=2127562&label=metagha-link-MRIN-hotel-17208658_dev-desktop_los-1_bw-5_dow-Thursday_defdate-1_room-0_gstadt-2_rateid-public_aud-0_gacid-_mcid-50_bc-AQaVUg_ppa-0_clrid-0_ad-0_gstkid-0_checkin-20261210_ppt-B&sid=b8d0b9d597c12a7c52edff59f6648ac9&all_sr_blocks=1720865801_444347294_2_0_0&checkin=2026-12-10&checkout=2026-12-11&dest_id=17208658&dest_type=hotel&dist=0&group_adults=2&group_children=0&hapos=1&highlighted_blocks=1720865801_444347294_2_0_0&hpos=1&matching_block_id=1720865801_444347294_2_0_0&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&sr_pri_blocks=1720865801_444347294_2_0_0__174240&srepoch=1796488660&srpvid=d6b8d780fc99766bea4024f231d69161&type=total&ucfs=1&" },
  { name: "Vast Family Room AC", folder: "vast-family-room", about: "A spacious air-conditioned group room with mountain view, attached bathroom, and multiple sofa-cum-beds.",
    bed: "3 Queen beds + 4 Sofa beds", adults: "Up to 10", children: "Allowed (0–2 yrs free)", size: "~900 sq. ft.", price: "5800/-", youtube: "", book: "https://www.booking.com/hotel/in/aadhith-residency.en-gb.html?aid=2127562&label=metagha-link-MRIN-hotel-17208658_dev-desktop_los-1_bw-5_dow-Thursday_defdate-1_room-0_gstadt-2_rateid-public_aud-0_gacid-_mcid-50_bc-AQaVUg_ppa-0_clrid-0_ad-0_gstkid-0_checkin-20261210_ppt-B&sid=b8d0b9d597c12a7c52edff59f6648ac9&all_sr_blocks=1720865801_444347294_2_0_0&checkin=2026-12-10&checkout=2026-12-11&dest_id=17208658&dest_type=hotel&dist=0&group_adults=2&group_children=0&hapos=1&highlighted_blocks=1720865801_444347294_2_0_0&hpos=1&matching_block_id=1720865801_444347294_2_0_0&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&sr_pri_blocks=1720865801_444347294_2_0_0__174240&srepoch=1796488660&srpvid=d6b8d780fc99766bea4024f231d69161&type=total&ucfs=1&" },
];

export const AMENITIES = {
  popular: [
    { label: "Restaurant", icon: "restaurant" },
    { label: "Parking", icon: "parking" },
    { label: "Power Backup", icon: "power" },
    { label: "Air Conditioning", icon: "ac" },
  ],
  basic: {
    title: "Basic Facilities",
    items: ["Wi-Fi", "Air Conditioning", "Parking", "Reception", "Power Backup"],
  },
  extra: [
    { title: "Food and Drinks", items: ["Restaurant"] },
    { title: "Safety and Security", items: ["CCTV"] },
  ],
  room: {
    title: "Room Amenities",
    items: [
      "Sofa",
      "Toiletries",
      "Fan",
      "Woollen Blanket",
      "Closet",
      "Charging Points",
      "Towels",
      "Mosquito Net",
      "Cupboards with Locks",
      "Hot & Cold Water",
    ],
  },
};

export const REVIEWS = {
  rating: "5.0",
  outOf: "5",
  platforms: "Google, Goibibo & MakeMyTrip",
  items: [
    {
      source: "Google Review",
      title: "Clean rooms & pleasant stay",
      quote: "Well-maintained AC rooms and neat bathrooms with friendly staff and a calm, family-friendly atmosphere.",
      rating: 5,
    },
    {
      source: "Goibibo",
      title: "Peaceful stop on the Munnar road",
      quote: "Convenient location on the Udumalpet - Munnar Road with free on-site private parking and quiet surroundings.",
      rating: 5,
    },
    {
      source: "MakeMyTrip",
      title: "Warm hospitality & helpful service",
      quote: "Responsive host and accommodating service for families, event guests, and travellers heading toward Munnar.",
      rating: 5,
    },
  ],
};
