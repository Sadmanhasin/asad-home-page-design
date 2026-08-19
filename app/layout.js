import { Inter, Montserrat } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata = {
  title: "ASAD - Amar Somoy, Amar Desh",
  description:
    "Amar Somoy, Amar Desh is a youth-led volunteer movement creating meaningful change through people, communities and action.",
};

export default function RootLayout({ children }) {
  return (
    <html className={`light ${inter.variable} ${montserrat.variable}`} lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-on-surface font-body-md antialiased selection:bg-primary selection:text-on-primary">
        <Navbar />
        <main className="pt-[104px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
