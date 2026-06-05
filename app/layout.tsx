import type { Metadata } from "next";
import { Cormorant_Garamond, Raleway, Pinyon_Script } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
});

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const pinyon = Pinyon_Script({
  variable: "--font-pinyon",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "A Sarkar & P Roy – Wedding Invitation | 24 July 2026",
  description: "Join us to celebrate the wedding of A Sarkar & P Roy on 24 July 2026. You are warmly invited to be part of our special day.",
  keywords: ["wedding", "invitation", "A Sarkar", "P Roy", "2026 wedding"],
  authors: [{ name: "A Sarkar & P Roy" }],
  openGraph: {
    title: "A Sarkar & P Roy – Wedding Invitation",
    description: "We joyfully invite you to celebrate our wedding on 24 July 2026.",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200",
        width: 1200,
        height: 630,
        alt: "A Sarkar & P Roy Wedding Invitation",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${raleway.variable} ${pinyon.variable} h-full antialiased`}
      data-theme="light"
      data-lang="en"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
