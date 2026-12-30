import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ankit Sharma | Data Analyst & BI Portfolio",
  description:
    "Interactive 3D portfolio of Ankit Sharma — Data Analyst skilled in Python, SQL, Power BI, Tableau, Exploratory Data Analysis, and Predictive Modeling.",
  keywords: [
    "Ankit Sharma",
    "Data Analyst",
    "Power BI",
    "Tableau",
    "Python",
    "SQL",
    "Portfolio",
    "Ghaziabad",
  ],
  openGraph: {
    title: "Ankit Sharma | Data Analyst Portfolio",
    description:
      "Transforming raw data into actionable business insights with Python, SQL, Power BI, Tableau, and Machine Learning.",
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Playfair+Display:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-[#111115] font-sans antialiased selection:bg-[#EA580C] selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
