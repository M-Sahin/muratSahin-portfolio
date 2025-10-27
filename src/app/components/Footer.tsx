"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  const pathname = usePathname();

  return (
    <footer className="w-full bg-black text-white py-8 mt-16 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-left">
          <div className="font-bold text-lg mb-2">Murat Sahin</div>
          <div>Email: <a href="mailto:murat.sa25@gmail.com" className="underline">murat.sa25@gmail.com</a></div>
          <div>Telefoon: 06-12345678</div>
          <div>Locatie: Nederland</div>
        </div>
        <nav>
          <ul className="flex space-x-6">
            {navItems.map((item) => {
              const isActive = (item.href === "/contact" && pathname.startsWith("/contact")) || (item.href !== "/contact" && pathname === "/" && item.href === "#hero");
              return (
                <li key={item.name}>
                  <Link href={item.href} scroll={false}>
                    <span className={`font-bold cursor-pointer hover:text-teal-400 transition-colors duration-200 ${isActive ? "text-teal-400 underline" : ""}`}>{item.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      <div className="text-center text-xs text-gray-400 mt-6">&copy; {new Date().getFullYear()} Murat Sahin. Alle rechten voorbehouden.</div>
    </footer>
  );
}
