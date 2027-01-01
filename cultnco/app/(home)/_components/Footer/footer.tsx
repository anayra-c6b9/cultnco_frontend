import Image from "next/image";
import Link from "next/link";
import { EMAIL } from "@/app/_components/contact-details";
import logoBlack from "@/public/logo_black.svg";
import logoWhite from "@/public/logo_white.svg";

const PAGES = [
  { label: "Home", href: "/" },
  { label: "Our Works", href: "/our-works" },
  { label: "About Us", href: "/about-us" },
  { label: "Why Us", href: "/why-us" },
  { label: "Contacts", href: "/contacts" },
];

type Item = { label: string; href?: string };

// PLACEHOLDERS: add an href to turn one into a link, for example
// { label: "Instagram", href: "https://instagram.com/yourname" }
const SOCIALS: Item[] = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/cultnco.in/?utm_source=ig_web_button_share_sheet",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61597954994046",
  },
  { label: "TikTok" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/cultnco-india-950791459/",
  },
];

// The email comes from contact-details.ts. For a phone, use href: "tel:+123456789"
const CONTACT: Item[] = [
  { label: EMAIL, href: `mailto:${EMAIL}` },
  { label: "Phone number" },
  { label: "City, Country" },
];

function List({ title, items }: { title: string; items: Item[] }) {
  return (
    <div>
      <h2 className="mb-4 font-semibold">{title}</h2>
      <ul className="space-y-1 text-foreground/65">
        {items.map(({ label, href }) => (
          <li key={label}>
            {href ? (
              <Link
                href={href}
                className="inline-block py-1 underline-offset-4 hover:text-foreground hover:underline hover:decoration-brand hover:decoration-2"
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener" : undefined}
              >
                {label}
              </Link>
            ) : (
              <span className="inline-block py-1">{label}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="mt-auto px-4 pt-16 pb-8 md:px-8 md:pt-24">
      <div className="grid grid-cols-2 gap-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <p className="col-span-2 max-w-sm font-display text-2xl font-bold tracking-tight md:col-span-1">
          Social media and brand marketing, made to be followed.
        </p>
        <List title="Pages" items={PAGES} />
        <List title="Follow us" items={SOCIALS} />
        <List title="Get in touch" items={CONTACT} />
      </div>
      <Link href="/" className="mt-16 block md:mt-24">
        <Image src={logoBlack} alt="Cultnco" className="w-full dark:hidden" />
        <Image
          src={logoWhite}
          alt="Cultnco"
          className="hidden w-full dark:block"
        />
      </Link>
      <p className="mt-8 text-sm text-foreground/60">
        © Cultnco. All rights reserved.
      </p>
    </footer>
  );
}
