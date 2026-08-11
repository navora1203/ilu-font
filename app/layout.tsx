import type { Metadata, Viewport } from "next";
import "./globals.css";

// Self-hosted brand fonts (installed from npm via @fontsource) — no runtime
// dependency on Google Fonts. Each import pulls the Arabic + Latin subsets for
// that weight.
//
// Cairo (700, 800)  -> Arabic headings
// Tajawal (400, 500) -> Arabic body copy
// Poppins (500, 600) -> Latin brand word "ILU"
import "@fontsource/cairo/700.css";
import "@fontsource/cairo/800.css";
import "@fontsource/tajawal/400.css";
import "@fontsource/tajawal/500.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";

export const metadata: Metadata = {
  title: "ILU — سيروم علاج الحبوب والآثار | صنع بالمغرب",
  description:
    "سيروم إيلو الفعّال: يحيد الحبوب النشطة ويصفي البقع الداكنة والندبات. صنع بالمغرب، pH 5. شحن مجاني والدفع عند الاستلام.",
  metadataBase: new URL("https://ilu.ma"),
  openGraph: {
    title: "ILU — سيروم علاج الحبوب والآثار",
    description:
      "يحيد الحبوب النشطة ويصفي الأثر والندبات — بلا وعود كذابة. صنع بالمغرب.",
    locale: "ar_MA",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF4EA",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-cream text-ink font-tajawal antialiased">
        {children}
      </body>
    </html>
  );
}
