import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LinkHive — Community Intelligence & ROI Visibility Platform",
  description:
    "LinkHive connects fragmented community engagement signals into clean, leadership-ready visibility around revenue influence, retention, participation, and risk.",
  keywords: [
    "community intelligence",
    "ROI visibility",
    "community-led growth",
    "engagement analytics",
    "identity reconciliation",
    "churn risk alerts",
  ],
  openGraph: {
    title: "LinkHive — Community Intelligence & ROI Visibility Platform",
    description:
      "Turn fragmented community signals into leadership-ready business visibility.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
