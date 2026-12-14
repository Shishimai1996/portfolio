import "lenis/dist/lenis.css";
import "./globals.css";
import type { Metadata } from "next";
import { Inter, Noto_Sans_JP } from "next/font/google";
import { I18nProvider } from "./I18nProvider";
import { ThemeProviderWrapper } from "./ThemeProviderWrapper";
import AppWrapper from "./AppWrapper";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-jp",
  display: "swap",
  preload: false,
});

const SITE_URL = "https://shishimai1996.github.io/portfolio";
const TITLE = "Mai Shimizu — Frontend Engineer";
const DESCRIPTION =
  "Frontend Engineer building fast, reliable React/Next.js platforms with hands-on AI/LLM integration. Based in Japan.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Mai Shimizu Portfolio",
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${notoSansJp.variable}`}
    >
      <body className="bg-background">
        <I18nProvider>
          <ThemeProviderWrapper>
            <AppWrapper>{children}</AppWrapper>
          </ThemeProviderWrapper>
        </I18nProvider>
      </body>
    </html>
  );
}
