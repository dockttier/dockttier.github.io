import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SITE_URL = "https://dockttier.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Dockttier — Docker, but prettier.",
    template: "%s · Dockttier",
  },
  description:
    "Dockttier is an open-source CLI that transforms Docker commands into beautiful, readable and developer-friendly terminal experiences. Rich tables, colored output, cleaner logs.",
  keywords: [
    "Docker",
    "CLI",
    "DevOps",
    "terminal",
    "open source",
    "Go",
    "developer tools",
    "Docker output",
    "Dockttier",
  ],
  authors: [{ name: "Abir Hasan" }],
  creator: "Abir Hasan",
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Dockttier — Docker, but prettier.",
    description:
      "Transform Docker commands into beautiful, readable and developer-friendly terminal experiences.",
    siteName: "Dockttier",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dockttier — Docker, but prettier.",
    description:
      "Transform Docker commands into beautiful, readable and developer-friendly terminal experiences.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f7fb" },
    { media: "(prefers-color-scheme: dark)", color: "#05070a" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
