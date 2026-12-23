import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource/instrument-sans/400.css";
import "@fontsource/instrument-sans/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tidepool — know the water before you go",
  description:
    "Tide, water temperature and waves for your swim spot, with the best window of the day marked for you.",
  openGraph: {
    title: "Tidepool — know the water before you go",
    description: "Tide, water temperature and waves for your swim spot.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f3d47",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
