import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import Nav from "@/components/Nav";
import StadiumBackdrop from "@/components/StadiumBackdrop";
import Providers from "@/components/Providers";
import "./globals.css";

const font = Manrope({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Vipul Raj | Software Engineer",
  description: "Vipul Raj, backend software engineer in Bengaluru working with Java, Spring Boot, Kafka and Redis.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${font.className} antialiased`}>
        <StadiumBackdrop />
        <div aria-hidden="true" className="grid-backdrop fixed inset-0 -z-10 overflow-hidden">
          <i className="beam left-48" />
          <i className="beam left-[30%] [animation-delay:-2.5s] [animation-duration:9s]" />
          <i className="beam left-[70%] [animation-delay:-5s]" />
          <i className="beam left-[88%] [animation-delay:-1s] [animation-duration:11s]" />
        </div>
        <Providers>
          <Nav />
          {children}
        </Providers>
        <footer className="border-t border-line bg-ink p-8 text-center text-sm text-muted">© 2026 Vipul Raj</footer>
      </body>
    </html>
  );
}
