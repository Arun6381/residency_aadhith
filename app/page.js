import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import Marquee from "../components/Marquee";
import RoomList from "../components/RoomList";
import Amenities from "../components/Amenities";
import Reviews from "../components/Reviews";
import { heroPhotoList } from "../components/heroPhotoList";
import HeroPhotos from "../components/HeroPhotos";

export default function Home() {
  // Save a wide photo of the building as public/hero.jpg to use it as the banner
  const hasPhoto = fs.existsSync(path.join(process.cwd(), "public", "hero.jpg"));
  const style = hasPhoto ? { backgroundImage: "linear-gradient(90deg,#000b,#0004), url(/hero.jpg)", color: "#fff" } : undefined;
const photos = heroPhotoList();
  return (
    <>
        <div className={photos.length ? "hero has-photo" : "hero"}>
        {photos.length > 0 && <HeroPhotos photos={photos} />}
        <div className="wrap hero-copy">
          <p className="kicker">Udumalpet, Tamil Nadu</p>
          <h1>Rest on the road to Munnar</h1>
          <p>AC rooms for couples and families on the Munnar – Udumalpet Road, near Kiruthi Senthil Auditorium.</p>
          <div className="row">
            <Link className="btn" href="/rooms/">View rooms</Link>
            <Link className="btn alt" href="/contact/">Contact us</Link>
          </div>
        </div>
        {/* {photos.length > 0 && (
          <div className="wrap">
            <div className="book-strip">
              <div className="tag">Book<span>Direct</span></div>
              <p>Pick your room, then check dates and today&apos;s price on our booking page.</p>
              <Link className="btn" href="/rooms/">Check availability</Link>
            </div>
          </div>
        )} */}
      </div>
      {/* <div className="hero" style={style}>
        <div className="wrap">
          <p className="kicker">Udumalpet, Tamil Nadu</p>
          <h1>Rest on the road to Munnar</h1>
          <p>AC rooms for couples and families on the Munnar – Udumalpet Road, near Kiruthi Senthil Auditorium.</p>
          <div className="row">
            <Link className="btn" href="/rooms/">View rooms</Link>
            <Link className="btn alt" href="/contact/">Contact us</Link>
          </div>
        </div>
         <HeroScene />
        {/* Western Ghats with turning windmills
        <svg viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <path fill="var(--hill1)" d="M0 170 180 70 300 140 460 40 640 150 820 60 1000 140 1200 80V260H0Z" />
          <g stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none">
            <path d="M900 200V80" />
            <path className="blades" style={{ transformOrigin: "900px 80px", animationDuration: "7s" }} d="M900 80v-48m0 48 42 24m-42-24-42 24" />
          </g>
          <g stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none">
            <path d="M1030 210V120" />
            <path className="blades" style={{ transformOrigin: "1030px 120px", animationDuration: "5s" }} d="M1030 120v-36m0 36 31 18m-31-18-31 18" />
          </g>
          <path fill="var(--hill2)" d="M0 210Q200 130 420 200T820 190T1200 180V260H0Z" />
          <path fill="var(--hill3)" d="M0 240Q300 190 600 232T1200 220V260H0Z" />
        </svg> 
      </div> */}
      <Marquee />
      <section className="wrap">
        <p className="kicker">Your stay</p>
        <h2>Why stay with us</h2>
        <div className="exp-banner">
          <strong>5+ Years Experience</strong>
          <span>Over five years of trusted hospitality welcoming families, wedding guests, and Munnar travellers.</span>
        </div>
        <ul className="facts">
          <li><b>Family friendly</b>Room choices for couples, small families and large families.</li>
          <li><b>Open 24 hours</b>Arrive when your journey brings you.</li>
          <li><b>Parking</b>Space for your vehicle at the property.</li>
          <li><b>No smoking, no alcohol</b>A calm and safe place for families.</li>
        </ul>
      </section>
      <section className="wrap" style={{ paddingTop: 0 }}>
        <p className="kicker">Accommodation</p>
        <h2>Our rooms</h2>
        <RoomList />
      </section>
      <section className="wrap" style={{ paddingTop: 0 }}>
        <p className="kicker">Facilities</p>
        <h2>Amenities at Aadhith Residency</h2>
        <Amenities />
      </section>
      <section className="wrap" style={{ paddingTop: 0 }}>
        <p className="kicker">Guest feedback</p>
        <h2>Guest reviews</h2>
        <Reviews />
      </section>
    </>
  );
}
