import Link from "next/link";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-black bg-opacity-80 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="#hero" scroll={false}>
          <span className="font-bold text-xl tracking-tight cursor-pointer hover:text-teal-400 transition-colors duration-200">MS Portfolio</span>
        </Link>
        <ul className="flex space-x-6">
          {navItems.map((item) => (
            <li key={item.name}>
              <Link href={item.href} scroll={false}>
                <span className="font-bold hover:text-teal-400 transition-colors duration-200 cursor-pointer">{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
