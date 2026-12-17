import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Ethan MOREAU FITOUSSI | Portfolio BTS SIO SLAM",
  description:
    "Portfolio d'Ethan MOREAU FITOUSSI, étudiant en 2ème année de BTS SIO au Lycée Bonaparte (Toulon) et alternant au Département du Var.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={poppins.variable}>
      <body className="font-sans bg-[#11071F] text-white antialiased selection:bg-purple-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
