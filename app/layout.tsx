import "@/app/globals.css";

import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-brand-black text-white font-body">
        <div className="flex min-h-screen flex-col">
          <Navbar />

          {/* CONTEÚDO DAS PAGES */}
          <main className="flex-1">
            {children}
          </main>

          <Footer />
        </div>
      </body>
    </html>
  );
}
