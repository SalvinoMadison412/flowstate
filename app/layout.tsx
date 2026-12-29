import type { Metadata, Viewport } from "next";
import { Inter_Tight, Inter, Kaushan_Script, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Variable font (no weight list) so intermediate weights like 575 work.
const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

// Wordmark only (components/ui/Logo.tsx).
const wordmark = Kaushan_Script({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-wordmark",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SITE_URL = "https://www.flowsstateagents.com";
const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Flow State",
  url: SITE_URL,
  email: "salvino@flowstateaiagents.com",
  telephone: "+1-629-281-8264",
  sameAs: ["https://www.instagram.com/flowstate.agents", "https://www.youtube.com/channel/UCSzJ1MweDDLcGezsNY1juLw"],
  description:
    "We find the one leak in your P&L that AI can actually close — and build the system that ends it. Demand capture, lead response, reporting: measured, not assumed.",
  founder: {
    "@type": "Person",
    name: "Salvino Kevin Madison",
    sameAs: "https://www.linkedin.com/in/salvino-madison",
  },
  member: {
    "@type": "Person",
    name: "Sherwin Judas Madison",
    jobTitle: "Compliance & Finance",
    sameAs: "https://www.linkedin.com/in/sherwin-judas-madison-b7b649338/",
  },
  knowsAbout: ["Applied AI", "Demand capture", "Lead response automation", "AI voice agents", "AI workflows"],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Flow State — Applied AI that closes your most expensive leak",
    template: "%s — Flow State",
  },
  description:
    "We find the one leak in your P&L that AI can actually close — and build the system that ends it. Demand capture, lead response, reporting: measured, not assumed.",
  keywords: [
    "applied AI agency",
    "AI demand generation",
    "AI lead follow-up",
    "AI customer satisfaction",
    "AI voice agent",
    "business automation",
    "AI workflows",
  ],
  authors: [{ name: "Flow State" }],
  creator: "Flow State",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Flow State — Applied AI that closes your most expensive leak",
    description:
      "We find the one leak in your P&L that AI can actually close — demand, lead response, reporting — and build the system that ends it. Measured, not assumed.",
    siteName: "Flow State",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flow State — Applied AI that closes your most expensive leak",
    description:
      "We find the one leak in your P&L that AI can actually close — and build the system that ends it.",
  },
  robots: { index: true, follow: true },
  // Transparent mark: dark on light browser chrome, white on dark.
  icons: {
    icon: [
      { url: "/favicon-light.png", type: "image/png", media: "(prefers-color-scheme: light)" },
      { url: "/favicon-dark.png", type: "image/png", media: "(prefers-color-scheme: dark)" },
    ],
    apple: "/favicon-light.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${wordmark.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-bg font-sans text-text-primary antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSON_LD) }}
        />
        {/* Without JS the reveal classes never get `.is-visible` — force
            everything visible so content stays fully rendered and crawlable. */}
        <noscript>
          <style>{`.reveal,.reveal-stagger>*{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
