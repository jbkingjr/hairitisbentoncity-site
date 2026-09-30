import type { Metadata, Viewport } from "next";
import { Geist, Newsreader } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const viewport: Viewport = {
  colorScheme: "light dark",
};

export const metadata: Metadata = {
  title: {
    default: "Hair It Is Salon | Benton City, WA",
    template: "%s | Hair It Is Salon",
  },
  description:
    "Hair It Is Salon in Benton City, Washington. Call (509) 588-6416. 610 9th St, Benton City, WA 99320.",
  icons: {
    icon: [
      {
        url: "/brand/hair-it-is-icon-transparent.png",
        media: "(prefers-color-scheme: light)",
        type: "image/png",
      },
      {
        url: "/brand/hair-it-is-icon-transparent-on-dark.png",
        media: "(prefers-color-scheme: dark)",
        type: "image/png",
      },
      {
        url: "/brand/hair-it-is-icon-transparent.png",
        type: "image/png",
      },
    ],
    shortcut: {
      url: "/brand/hair-it-is-icon-transparent.png",
      type: "image/png",
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <a
          href="#main"
          className="absolute top-3 left-3 z-[60] -translate-y-16 bg-surface px-3 py-2 text-sm text-foreground transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
