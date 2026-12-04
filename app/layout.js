import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://municuscoconsulta-gob-pe.vercel.app"),
  title: "Portal de Consultas | Municipalidad Provincial del Cusco",
  description: "Portal digital de consultas municipales de la Municipalidad Provincial del Cusco. Información institucional, consultas y servicios digitales.",
  applicationName: "Portal de Consultas - Municipalidad Provincial del Cusco",
  openGraph: {
    type: "website",
    locale: "es_PE",
    siteName: "Municipalidad Provincial del Cusco",
    title: "Portal de Consultas | Municipalidad Provincial del Cusco",
    description: "Consulta los servicios e información municipal del Cusco desde nuestro portal digital.",
    url: "https://municuscoconsulta-gob-pe.vercel.app",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Municipalidad Provincial del Cusco - Portal de Consultas Municipales" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Portal de Consultas | Municipalidad Provincial del Cusco",
    description: "Portal digital de consultas municipales de la Municipalidad Provincial del Cusco.",
    images: ["/opengraph-image.png"]
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
