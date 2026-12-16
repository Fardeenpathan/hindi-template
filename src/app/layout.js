import DisableInspect from "../app/components/DisableInspect";
import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://hemanshiandshubham1.vercel.app/"),
  title: "हेमांशी (चारमी) संग शुभम सा | शुभ विवाह निमंत्रण",
  description: "शुभ विवाह के पावन अवसर पर सपरिवार पधारने का स्नेहभरा आमंत्रण। 1, 2 एवं 3 फरवरी 2027",

  openGraph: {
    title: "हेमांशी (चारमी) संग शुभम सा",
    description: "शुभ विवाह के पावन अवसर पर सपरिवार पधारने का स्नेहभरा आमंत्रण। 1, 2 एवं 3 फरवरी 2027",
    url: "https://hemanshiandshubham1.vercel.app/",
    siteName: "InviteArc",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "हेमांशी (चारमी) संग शुभम सा",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "हेमांशी (चारमी) संग शुभम सा",
    description: "शुभ विवाह के पावन अवसर पर सपरिवार पधारने का स्नेहभरा आमंत्रण। 1, 2 एवं 3 फरवरी 2027",
    images: ["/og.jpg"],
  },

  other: {
    "og:image:secure_url": "https://hemanshiandshubham1.vercel.app/og.jpg",
    "og:image:type": "image/jpg",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}) {
  return (
    <html lang="hi">
      <body className="font-hindi-body antialiased">
        <DisableInspect />
        {children}
      </body>
    </html>
  );
}