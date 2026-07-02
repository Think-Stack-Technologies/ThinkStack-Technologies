import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thinkstacktechnologies.vercel.app"),
  title: {
    default: "Think Stack Technologies | Modern Software & App Development",
    template: "%s | Think Stack Technologies",
  },
  description: "Think Stack Technologies is a premier software agency specializing in scalable web applications, mobile apps, SaaS platforms, and enterprise digital solutions.",
  keywords: ["Freelance Web Developer", "Freelance App Developer", "Freelance Software Engineer", "Hire Freelancer", "Software Development", "App Development", "Web Development", "SaaS", "Think Stack Technologies", "Digital Agency", "IT Solutions"],
  authors: [{ name: "Think Stack Technologies" }],
  creator: "Think Stack Technologies",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://thinkstacktechnologies.vercel.app",
    title: "Think Stack Technologies",
    description: "Modern apps, websites and digital systems that drive growth.",
    siteName: "Think Stack Technologies",
    images: [
      {
        url: "/icon.png",
        width: 500,
        height: 500,
        alt: "Think Stack Technologies Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Think Stack Technologies",
    description: "Modern apps, websites and digital systems that drive growth.",
    images: ["/icon.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "wXpw2_J_XDLN_RqVZ2wvBaba7mOQ1iU2qfcmNUjYPd4",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Think Stack Technologies",
    url: "https://thinkstacktechnologies.vercel.app",
    logo: "https://thinkstacktechnologies.vercel.app/icon.png",
    description: "Premier software agency specializing in scalable web applications, mobile apps, SaaS platforms, and enterprise digital solutions.",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-9921139448",
      contactType: "customer service",
      email: "thinkstacktechnologies@gmail.com",
      availableLanguage: ["English", "Hindi"]
    },
    sameAs: [
      "https://thinkstacktechnologies.vercel.app"
    ]
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans text-navy bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
