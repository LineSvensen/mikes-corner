import {
  Geist,
  Geist_Mono,
  Amatic_SC,
  Kalam,
  Bowlby_One,
  Permanent_Marker,
} from "next/font/google";

import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
// import AnnouncementBar from "@/components/AnnouncementBar";

const amatic = Amatic_SC({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-amatic-google",
});

const kalam = Kalam({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-kalam-google",
});

const bowlbyOne = Bowlby_One({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bowlby-one-google",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const permanentMarker = Permanent_Marker({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-permanent-marker-google",
});

export const metadata = {
  metadataBase: new URL("https://mikescorner.vercel.app"),

  title: {
    default: "Mike's Corner",
    template: "%s | Mike's Corner",
  },

  description: "Mike's Corner – subs, sides og drikke.",

  authors: [
    {
      name: "Mike's Corner",
      url: "https://mikescorner.vercel.app",
    },
  ],

  creator: "Kodera",
  publisher: "Mike's Corner",

  // ------------------------------------

  // når siden lanseres:

  // robots: {
  //   index: true,
  //   follow: true,
  // },

  // og fjerne denne:

  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },

  // -------------------------------------

  openGraph: {
    title: "Mike's Corner",
    description: "Mike's Corner – subs, sides og drikke.",
    url: "https://mikescorner.vercel.app",
    siteName: "Mike's Corner",
    type: "website",
    locale: "nb_NO",
    images: [
      {
        url: "/images/herobanner/mikes-corner-meta-banner.webp",
        width: 1200,
        height: 630,
        alt: "Mike's Corner",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Mike's Corner",
    description: "Mike's Corner – subs, sides og drikke.",
    images: ["/images/herobanner/mikes-corner-meta-banner.webp"],
  },

  icons: {
    icon: "/images/herobanner/favicon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="nb"
      className={`
        ${geistSans.variable}
        ${geistMono.variable}
        ${amatic.variable}
        ${kalam.variable}
        ${bowlbyOne.variable}
        ${permanentMarker.variable}
        h-full antialiased
      `}
    >
      <body className="min-h-full flex flex-col">
        {/* <AnnouncementBar /> */}
        <Header />

        {children}

        <Footer />
      </body>
    </html>
  );
}
