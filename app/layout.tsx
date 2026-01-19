import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Space Trader",
  description: "A retro space trading simulation game",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-crt-black text-phosphor antialiased">
        {children}
      </body>
    </html>
  );
}
