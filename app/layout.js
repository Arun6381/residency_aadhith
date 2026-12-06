import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/mulish/400.css";
import "@fontsource/mulish/700.css";
import "./globals.css";
import Footer from "../components/Footer";
import Motion from "../components/Motion";
import Header from "../components/Header";

export const metadata = {
  title: { default: "Aadhith Residency, Udumalpet", template: "%s | Aadhith Residency" },
  description: "AC rooms and family rooms on the Munnar - Udumalpet Road, Udumalpet, Tamil Nadu.",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Applies the saved theme before the page is drawn */}
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}" }} />
      </head>
      <body>
        <Header />
        <Motion />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
