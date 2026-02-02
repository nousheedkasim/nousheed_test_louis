"use client";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/fragments/Header"; // Now Header has its own logout logic
import Sidebar from "@/fragments/Sidebar";
import { usePathname } from "next/navigation";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const pathname = usePathname();
  const isLoginPage = pathname === "/";

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Layout Wrapper */}
        <div className="flex flex-col min-h-screen">
          {/* Header */}
         {!isLoginPage && <Header />} {/* No need to pass handleLogout anymore */}

          <div className="flex flex-1">
            {/* Sidebar */}
           {!isLoginPage && <Sidebar />} 

            {/* Main Content */}
            <main className="flex-1">{children}</main>
          </div>

        </div>
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
