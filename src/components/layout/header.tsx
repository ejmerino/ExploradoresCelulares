import Link from "next/link";
import Image from "next/image";
import { ThemeToggle } from "@/components/theme-toggle";
import { Icons } from "@/components/icons";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 max-w-screen-2xl items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Icons.Cell className="h-8 w-8 text-primary" />
            <span className="font-bold text-lg sm:inline-block">Exploradores Celulares</span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-4">
           <Image
              src="/logos/logo.png"
              alt="Logo del Colegio"
              width={50}
              height={50}
              className="rounded-full"
            />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
