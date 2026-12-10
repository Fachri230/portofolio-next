import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Muhammad Fachri | Portofolio",
    template: "%s | Muhammad Fachri",
  },
  description: "Portofolio Muhammad Fachri, siswa SMK calon junior web Developer di Kelas Industri UBIG.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-latar dark:bg-gray-900 dark:bg-gray-900 text-gray-800 dark:text-gray-100 dark:transition-colors duration-500">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
