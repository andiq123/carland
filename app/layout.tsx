import "@fontsource-variable/manrope";
import "@fontsource/barlow-condensed/latin-800.css";
import "@fontsource/barlow-condensed/latin-ext-800.css";
import "@fontsource-variable/oswald";
import "./style.css";

export const metadata = {
  title: "CarLand | Service auto în Chișinău",
  description:
    "Diagnosticare, întreținere și reparații auto pe str. Calea Basarabiei 44, Chișinău. Programări la 060 608 000.",
  robots: { index: false, follow: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  );
}
