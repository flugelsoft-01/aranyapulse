import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AranyaPulse | Forest & Plantation Growth, Biomass & Carbon MRV (Assam · NESFIC-D-15)",
  description:
    "AranyaPulse by Flugelsoft Labs (Lead Applicant: Kalyanjit Hatibaruah) is an AI-driven multi-temporal Sentinel-1 SAR & Sentinel-2 optical geospatial platform for forest and tree plantation growth, biomass (AGB/BGB), and carbon MRV in Assam and North-East India.",
  keywords: [
    "AranyaPulse",
    "NESFIC-D-15",
    "Forest Monitoring Assam",
    "Tree Plantation Monitoring",
    "Biomass Carbon MRV",
    "Sentinel-1 SAR Optical Fusion",
    "ASSAC GIS",
    "Flugelsoft Labs",
    "Kalyanjit Hatibaruah",
    "North East India Forestry",
  ],
  authors: [{ name: "Kalyanjit Hatibaruah" }],
  creator: "Flugelsoft Labs",
  publisher: "Flugelsoft Labs",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "AranyaPulse | Forest & Plantation Biomass & Carbon MRV Platform",
    description:
      "AI-driven geospatial & field-verified forest plantation monitoring for Assam (NESFIC-D-15) by Flugelsoft Labs.",
    siteName: "AranyaPulse — Flugelsoft Labs",
  },
  twitter: {
    card: "summary_large_image",
    title: "AranyaPulse | NESFIC-D-15 Forest & Carbon MRV",
    description:
      "Multi-temporal SAR-Optical forest growth, biomass & carbon assessment for Assam by Flugelsoft Labs.",
  },
  other: {
    "geo.region": "IN-AS",
    "geo.placename": "Assam, North-East India",
    "geo.position": "26.2006;92.9376",
    ICBM: "26.2006, 92.9376",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
