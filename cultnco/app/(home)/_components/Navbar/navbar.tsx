import Link from "next/link";
import Image from "next/image";
import logoBlack from "@/public/logo_black.svg";
import logoWhite from "@/public/logo_white.svg";
import Menu from "./menu";
import ThemeToggle from "./theme-toggle";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 flex h-16 w-full flex-row items-center justify-between bg-background px-4 text-foreground md:px-8">
      {/* A thin strip of glass under the navbar. The mask fades the blur out
          towards the bottom, so it has no hard edge. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-full h-5 bg-background/20 mask-b-from-0% mask-b-to-100% backdrop-blur-xs"
      />
      <Link href="/">
        <Image
          src={logoBlack}
          alt="Cultnco"
          loading="eager"
          className="h-6 w-auto md:h-8 dark:hidden"
        />
        <Image
          src={logoWhite}
          alt="Cultnco"
          loading="eager"
          className="hidden h-6 w-auto md:h-8 dark:block"
        />
      </Link>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <Menu />
      </div>
    </nav>
  );
}
