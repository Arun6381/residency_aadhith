import Link from "next/link";
import PageHead from "../../components/PageHead";
import PhotoGrid from "../../components/PhotoGrid";
import { HOTEL, OWNER } from "../../data/site";
import { photosIn, publicPhotosIn } from "../../lib/photos";

export const metadata = { title: "About" };

export default function About() {
  const photos = photosIn("Hotel-images");
  const ownerPhoto = publicPhotosIn("owner")[0];

  return (
    <>
      <PageHead title="About Us" />
      <section className="wrap">
        <p className="kicker">Our house</p>
        <h2>At the foot of the Western Ghats</h2>
        <p>Aadhith Residency is on the Munnar – Udumalpet Road in Udumalpet, Tamil Nadu, with greenery around the property.</p>
        <p>It suits families visiting for functions, pilgrims heading to Udumalai Thirupathi temple, and travellers breaking the drive to Munnar.</p>
        <ul className="facts">
          <li><b>5+ years experience</b>Over five years of trusted hospitality serving families and Munnar travellers in Udumalpet.</li>
          <li><b>Near the auditorium</b>Close to Kiruthi Senthil Auditorium, handy for wedding guests.</li>
          <li><b>On the Munnar route</b>An easy stop before or after the hills.</li>
          <li><b>House rules</b>Smoking and alcohol are not allowed.</li>
        </ul>
      </section>
      <section className="wrap" style={{ paddingTop: 0 }}>
        <p className="kicker">Leadership</p>
        <h2>Meet the owner</h2>
        <div className="owner-card">
          {ownerPhoto && (
            <div className="owner-photo">
              <img src={ownerPhoto} alt={OWNER.name} loading="lazy" decoding="async" />
            </div>
          )}
          <div className="owner-info">
            <h3>{OWNER.name}</h3>
            <p className="owner-role">{OWNER.role} · {HOTEL.name} · {OWNER.experience}</p>
            <p>{OWNER.note}</p>
            <div className="row">
              <a className="btn" href={`tel:${HOTEL.phoneLink}`}>Call {HOTEL.phone}</a>
              <Link className="btn alt" href="/contact/">Contact us</Link>
            </div>
          </div>
        </div>
      </section>
      {photos.length > 0 && (
        <section className="wrap" style={{ paddingTop: 0 }}>
          <p className="kicker">The property</p>
          <h2>Inside &amp; around Aadhith Residency</h2>
          <PhotoGrid photos={photos} name="Aadhith Residency" />
        </section>
      )}
    </>
  );
}
