import type { Metadata, Viewport } from "next";
import "./terminal.css";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "kevin zhou",
  description: siteConfig.description,
  openGraph: {
    title: "kevin zhou",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [{ url: "/assets/collage/shanghai.jpg", alt: "Kevin Zhou" }],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "kevin zhou",
    description: siteConfig.description,
    images: ["/assets/collage/shanghai.jpg"]
  },
  icons: {
    icon: "/assets/images/favicon.png",
    apple: "/assets/images/favicon.png"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark"
};

// The terminal site is its own root layout: no shared nav, footer or global styles.
// Geist is loaded by family name because the ASCII renderers draw text on canvas and need the real font name.
export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        {/* light by default; apply a saved choice before first paint (set by /theme or the title-bar switch) */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('kztheme'),r=document.documentElement;if(t==='dark')r.dataset.theme='dark';else if(t==='auto')delete r.dataset.theme}catch(e){}"
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500;600&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
