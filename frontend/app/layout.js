import "./globals.css";

export const metadata = {
  title: "NearbyFinder — Discover services around you",
  description: "Find hospitals, ATMs, shops and more near you on an interactive map.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
