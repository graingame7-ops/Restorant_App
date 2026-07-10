import type { Metadata } from "next";
import "./globals.css";
import CartDrawer from "@/components/CartDrawer";
import { Toaster } from "react-hot-toast";

import NavBar from "@/components/NavBar";

export const metadata: Metadata = {
  title: "Premium Burger & Kasap",
  description: "En lezzetli burgerler ve en taze kasap ürünleri",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const storedTheme = localStorage.getItem('antigravity-theme-storage');
                if (storedTheme) {
                  const { state } = JSON.parse(storedTheme);
                  if (state && state.theme) {
                    document.documentElement.setAttribute('data-theme', state.theme);
                  }
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body>
        <NavBar />
        <main>{children}</main>
        <CartDrawer />
        <Toaster position="top-left" />
      </body>
    </html>
  );
}
