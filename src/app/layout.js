import { Inter } from "next/font/google";
import Navbar from "@/components/navbar"; // Импортируем нашу шапку
import "./globals.css";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body className={`${inter.className} bg-gray-50 text-gray-900 antialiased`}>
        <Navbar /> 
        {children}
      </body>
    </html>
  );
}
