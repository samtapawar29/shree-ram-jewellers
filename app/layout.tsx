import "./globals.css";

export const metadata = {
  title: "Shree Ram Jewellers",
  description: "Luxury Jewellery Collection",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}