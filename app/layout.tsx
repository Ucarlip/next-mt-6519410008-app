import type { Metadata } from "next";
import { Libre_Franklin } from "next/font/google";
import "./globals.css";

import MyCard from "@/components/MyCard";
import Sidebarmenu from "@/components/SideMenu";

const librefranklin = Libre_Franklin({
  subsets: ["latin"],
  weight: ["100","200","300","400","500","600","700","800","900"],
});

export const metadata: Metadata = {
  title: "Phatsapong Portfolio",
  description: "Personal Portfolio Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${librefranklin.className} 
                         bg-linear-to-br from-[#18181b] to-[#111113]`}>

        <div className="min-h-screen relative">
          <div className="max-w-7xl mx-auto pl-4 pr-6 sm:pr-10 lg:pr-20 py-16">
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">

              {/* LEFT FIXED CARD */}
              <MyCard />

              {/* CENTER CONTENT (จะเปลี่ยนเฉพาะตรงนี้) */}
              <div className="flex-1 text-white">
                {children}
              </div>

            </div>

            {/* RIGHT SIDEBAR */}
            <div className="absolute right-16 top-1/4 -translate-y-1/3">
              <Sidebarmenu />
            </div>
          </div>
        </div>

      </body>
    </html>
  );
}