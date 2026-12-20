import "./globals.css";

const siteUrl = "https://syam-prakash-portfolio-live.vercel.app/";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Syam Prakash Vemula | Master’s Graduate · 2026",
  description:
    "Syam Prakash Vemula is a 2026 master’s graduate in Computer Applications seeking entry-level roles in Python, AI and data engineering.",
  keywords: [
    "Syam Prakash Vemula",
    "Computer Applications",
    "Python Developer",
    "AI/ML",
    "Backend Developer",
    "FastAPI",
    "AWS",
    "GenAI",
  ],
  authors: [{ name: "Syam Prakash Vemula" }],
  creator: "Syam Prakash Vemula",
  alternates: { canonical: siteUrl },
  openGraph: {
    title: "Syam Prakash Vemula | Master’s Graduate · 2026",
    description:
      "Syam Prakash Vemula is a 2026 master’s graduate in Computer Applications seeking entry-level roles in Python, AI and data engineering.",
    url: siteUrl,
    siteName: "Syam Prakash Vemula",
    type: "website",
    images: ["/still.webp"],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Syam Prakash Vemula | Master’s Graduate · 2026",
    description:
      "Python backend, AI/ML, cloud and data projects by Syam Prakash Vemula, who earned a master’s degree in Computer Applications in 2026.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#faf8f2",
  colorScheme: "light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Syam Prakash Vemula",
  url: siteUrl,
  sameAs: [
    "https://github.com/shyamprakash534",
    "https://www.linkedin.com/in/shyam-prakash-vemula-721029263",
  ],
  knowsAbout: [
    "Python",
    "Artificial Intelligence",
    "Machine Learning",
    "Backend Development",
    "Cloud Computing",
    "Data Engineering",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
