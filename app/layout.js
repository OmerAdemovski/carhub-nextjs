import "./globals.css";

export const metadata = {
  title: "CarHub | Mercedes-Benz, BMW & Audi Catalogue",
  description:
    "Explore a curated catalogue of Mercedes-Benz, BMW, and Audi models.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
