import type { Metadata } from "next";
import "./globals.css";
import { ScreenProvider } from "@/contexts/ScreenContext";
import { ToastContainer } from "react-toastify";
import { ReactQueryClientProvider } from "@/providers";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Fastproxy.gg | Admin",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased`}>
        <ToastContainer
          position="bottom-center"
          autoClose={5000}
          toastClassName="custom-toast"
        />
        <Suspense>
          <ScreenProvider>
            <ReactQueryClientProvider>{children}</ReactQueryClientProvider>
          </ScreenProvider>
        </Suspense>
      </body>
    </html>
  );
}
