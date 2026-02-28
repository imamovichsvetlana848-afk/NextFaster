import type { Metadata } from "next";
import "./globals.css";
import { SearchDropdown } from "@/components/search-dropdown";
import { Link } from "@/components/ui/link";
import { ShoppingCart } from "lucide-react";

export const metadata: Metadata = {
  title: "Minecraft Server List",
  description: "Find the best Minecraft servers to play on.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container flex h-14 items-center gap-4">
            <Link href="/" className="mr-6 flex items-center space-x-2">
              <span className="hidden font-bold sm:inline-block">
                MC Servers
              </span>
            </Link>
            <div className="flex flex-1 items-center justify-between space-x-2 sm:space-x-4">
              <div className="w-full flex-1 md:w-auto md:flex-none">
                <SearchDropdown />
              </div>
            </div>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
