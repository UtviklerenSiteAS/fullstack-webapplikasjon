import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "./components/Navbar";
import { AuthProvider } from "./components/AuthProvider";
import { CartProvider } from "./components/CartProvider";

export const metadata: Metadata = {
  title: "Fashioo",
  description: "Fashioo – fashion, enkelt og responsivt.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="no">
      <body className="min-h-screen bg-white text-black">
        <AuthProvider>
          <CartProvider>
            <Navbar />
            {children}
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

