// import Link from "next/link";
// import { HOTEL, ROOMS } from "../data/site";

// export default function Footer() {
//   return (
//     <footer>
//       <div className="wrap cols">
//         <div>
//           <h4>{HOTEL.name}</h4>
//           <p>AC rooms for couples and families on the Udumalpet - Munnar Road.</p>
//         </div>
//         <div>
//           <h4>Explore</h4>
//           <ul>
//             <li><Link href="/">Home</Link></li>
//             <li><Link href="/rooms/">Rooms</Link></li>
//             <li><Link href="/photogallarys/">Photo gallery</Link></li>
//             <li><Link href="/about/">About us</Link></li>
//             <li><Link href="/contact/">Contact us</Link></li>
//           </ul>
//         </div>
//         <div>
//           <h4>Rooms</h4>
//           <ul>{ROOMS.map((r) => <li key={r.name}><Link href="/rooms/">{r.name}</Link></li>)}</ul>
//         </div>
//         <div>
//           <h4>Contact</h4>
//           <ul>
//             <li>Udumalpet - Munnar Road, Udumalpet 642112</li>
//             <li><a href={`tel:${HOTEL.phoneLink}`}>{HOTEL.phone}</a></li>
//             <li><a href={HOTEL.map} target="_blank" rel="noopener noreferrer">Get directions</a></li>
//           </ul>
//         </div>
//       </div>
//       <div className="wrap legal">© {new Date().getFullYear()} {HOTEL.name}. All rights reserved.</div>
//     </footer>
//   );
// }
import Link from "next/link";
import { HOTEL, ROOMS } from "../data/site";

export default function Footer() {
  return (
    <footer>
      <div className="wrap cols">
        <div>
          <h4>{HOTEL.name}</h4>
          <p>AC rooms for couples and families on the Munnar – Udumalpet Road.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/rooms/">Rooms</Link></li>
            <li><Link href="/about/">About us</Link></li>
            <li><Link href="/contact/">Contact us</Link></li>
          </ul>
        </div>
        <div>
          <h4>Rooms</h4>
          <ul>{ROOMS.map((r) => <li key={r.name}><Link href="/rooms/">{r.name}</Link></li>)}</ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li>Munnar – Udumalpet Road, Udumalpet 642112</li>
            <li><a href={`tel:${HOTEL.phoneLink}`}>{HOTEL.phone}</a></li>
            <li><a href={HOTEL.map} target="_blank" rel="noopener noreferrer">Get directions</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap legal">
        <span>© {new Date().getFullYear()} {HOTEL.name}. All rights reserved.</span>
        <span>
          <a href="https://edxzone.in/" target="_blank" rel="noopener noreferrer">Developed and maintained by EdxZone</a>
        </span>
      </div>
    </footer>
  );
}