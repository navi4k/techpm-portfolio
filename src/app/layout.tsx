import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "effiPM - Delivery Excellence, AI-Enhanced",
    template: "%s | effiPM",
  },
  description:
    "AI governance advisory, delivery leadership, and AI product development for teams that need execution and structure.",
  keywords: [
    "AI governance",
    "delivery leadership",
    "fractional PM",
    "AI consulting",
    "product development",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "effiPM",
  },
};

const themeScript = `
  (() => {
    const stored = localStorage.getItem('effipm-theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = stored === 'light' || stored === 'dark'
      ? stored
      : systemPrefersDark
        ? 'dark'
        : 'light';
    document.documentElement.dataset.theme = theme;
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="min-h-full font-sans text-foreground">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <Navbar />
        <main className="flex-1 pt-[88px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
