import { hotelSchema } from "../data/seo";

// Put <JsonLd /> inside <body> in app/layout.js
export default function JsonLd() {
  return (
    <script type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelSchema).replace(/</g, "\\u003c") }} />
  );
}