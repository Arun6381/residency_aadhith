import PageHead from "../../components/PageHead";
import LocationMap from "../../components/LocationMap";
import EnquiryForm from "../../components/EnquiryForm";
import { HOTEL } from "../../data/site";

export const metadata = { title: "Contact Us" };

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

export default function Contact() {
  return (
    <>
      <PageHead title="Contact Us" />
      <div className="wrap inner">
        <LocationMap />
        <div className="talk">
          <div>
            <h2>Let&apos;s talk with us</h2>
            <p>Planning a stay? Tell us your dates and the number of guests, or call us directly.</p>
            <h3>Contact info</h3>
            <ul className="contact-list">
              <li><Icon d="M5 4h4l2 5-2.5 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                <a href={`tel:${HOTEL.phoneLink}`}>{HOTEL.phone}</a></li>
              <li><Icon d="M12 21s-7-5.500-7-11a7 7 0 0 1 14 0c0 5.500-7 11-7 11zM12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z" />
                <span>Munnar – Udumalpet Road, near Kiruthi Senthil Auditorium, Udumalpet, Bogigoundendasarapatti, Tamil Nadu 642112</span></li>
              <li><Icon d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14" />
                <a href={HOTEL.map} target="_blank" rel="noopener noreferrer">Open in Google Maps</a></li>
            </ul>
          </div>
          <EnquiryForm />
        </div>
      </div>
    </>
  );
}
