import type { Metadata } from "next";
import Header from "@/components/Header";
import { site, github, linkedin } from "@/lib/projects";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
const title = "Shivanshu Tiwari | Python / Gen AI Developer";
const description =
  "Explore Shivanshu Tiwari’s Python APIs, generative AI projects and retrieval experiments. Based in Bengaluru, India.";
export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: title, template: "%s | Shivanshu Tiwari" },
  description,
  authors: [{ name: "Shivanshu Tiwari" }],
  openGraph: {
    title,
    description,
    siteName: "Shivanshu Tiwari",
    type: "website",
    url: site,
  },
  twitter: { card: "summary_large_image" },
};
const theme = `try{if(localStorage.getItem('theme')==='light')document.documentElement.dataset.theme='light'}catch{}`;
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: theme }} />
      </head>
      <body>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Shivanshu Tiwari",
              url: site,
              jobTitle: "Python / Gen AI Developer",
              sameAs: [github, linkedin],
            }),
          }}
        />
      </body>
    </html>
  );
}
