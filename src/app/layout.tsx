import type { Metadata } from "next";
import "@fontsource/figtree/400.css";
import "@fontsource/figtree/500.css";
import "@fontsource/figtree/600.css";
import "@fontsource/figtree/700.css";
import "./globals.css";
import { brand } from "@/config/brand";
import { ToastProvider } from "@/components/ui/Toast";

export const metadata: Metadata = {
  title: `${brand.productName} | ${brand.marketplaceName}`,
  description: `${brand.marketplaceName} ${brand.productName} dashboard`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-bg-page text-text-900 font-sans">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
