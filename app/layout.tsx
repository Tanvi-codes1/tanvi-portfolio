import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import localFont from "next/font/local";
import { ThemeProvider } from "next-themes";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { PageTransition } from "@/components/layout/page-transition";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const subjectivity = localFont({
  variable: "--font-display",
  src: [
    {
      path: "../public/fonts/Subjectivity-Regular.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Subjectivity-Medium.woff",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/Subjectivity-Bold.woff",
      weight: "700",
      style: "normal",
    },
  ],
});

export const metadata: Metadata = {
  title: {
    default: "Tanvi Sharma — Product Designer",
    template: "%s | Tanvi Sharma",
  },
  description:
    "I get a real kick out of making things that just work. No fuss, no confusion — just good design that helps people get things done.",
  metadataBase: new URL("https://tanvisharma.design"),
  openGraph: {
    title: "Tanvi Sharma — Product Designer",
    description:
      "I get a real kick out of making things that just work. No fuss, no confusion — just good design that helps people get things done.",
    url: "https://tanvisharma.design",
    siteName: "Tanvi Sharma",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tanvi Sharma — Product Designer",
    description:
      "I get a real kick out of making things that just work. No fuss, no confusion — just good design that helps people get things done.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${dmSans.variable} ${subjectivity.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          <TooltipProvider>
            <Navbar />
            <div className="min-h-screen">
              <PageTransition>{children}</PageTransition>
            </div>
            <Footer />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
