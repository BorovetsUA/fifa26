import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "World Cup USD Predictor",
  description: "Telegram Mini App for exact-score football predictions and USD prizes.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/assets/app-icon-gpt.png",
    apple: "/assets/app-icon-gpt.png"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#050912"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
