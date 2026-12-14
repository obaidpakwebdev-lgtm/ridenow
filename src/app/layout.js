import "./globals.css";

export const metadata = {
  title: "RideNow — Your ride, your price",
  description:
    "Book a ride on your terms. Choose your destination, offer your fare, and connect with nearby drivers in Karachi.",
  applicationName: "RideNow",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}