
import Script from "next/script";
import { Figtree, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/layout/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Background } from "@/components/layout/Background";
import { Preloader } from "@/components/layout/Preloader";
import { LazyLayers } from "@/components/layout/LazyLayers";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { site } from "@/lib/site";
import profile from "@/assets/profile/ashik.png";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(site.url),

  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },

  description: site.description,
  keywords: site.keywords,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,

  // Google Search Console Verification
  verification: {
    google: "5aCyAAEb_tmE-fp8rIL8-P8brlJInxfsCDNH6ehjaVw",
  },
  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },

  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f7fb" },
    { media: "(prefers-color-scheme: dark)", color: "#060814" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: new URL(profile.src, site.url).href,
  jobTitle: site.roles[0],
  email: `mailto:${site.email}`,
  telephone: site.phone.tel,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nilphamari",
    addressRegion: "Rangpur",
    addressCountry: "BD",
  },
  sameAs: Object.values(site.social),
};

// Marks returning visitors before first paint so the intro never flashes.
const seenScript = `try{if(localStorage.getItem("am-intro-seen")==="1")document.documentElement.dataset.seen="1"}catch(e){}`;

export default function RootLayout({ children }) {
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const vercelAnalytics =
    process.env.NEXT_PUBLIC_VERCEL_ANALYTICS === "1";

  return (
    <html
      lang="en"
      className={`${figtree.variable} ${space.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: seenScript }} />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd),
          }}
        />
      </head>

      <body className="min-h-svh">
        <Providers>
          <a
            href="#main"
            className="fixed left-4 top-4 z-[110] -translate-y-24 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-transform focus:translate-y-0"
          >
            Skip to content
          </a>

          {site.intro && <Preloader />}

          <ScrollProgress />
          <Background />
          <Navbar />

          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>

          <Footer />
          <LazyLayers />
        </Providers>

        {plausibleDomain && (
          <Script
            defer
            data-domain={plausibleDomain}
            src="https://plausible.io/js/script.js"
            strategy="afterInteractive"
          />
        )}

        {vercelAnalytics && (
          <Script
            src="/_vercel/insights/script.js"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
