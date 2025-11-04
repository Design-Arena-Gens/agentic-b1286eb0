export const metadata = {
  title: "Aaj ka hisaab kidhar gaya?",
  description: "Everyday frustration of manual stock.",
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
