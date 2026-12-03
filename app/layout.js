import "./globals.css";

export const metadata = {
  title: "Portal de Consultas | Municipalidad Provincial del Cusco",
  description: "Portal digital de consultas municipales, historia, patrimonio y tradiciones del Cusco.",
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}