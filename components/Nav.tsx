import Link from "next/link";

const links = [["Home", "/"], ["Experience", "/#experience"], ["Skills", "/#skills"], ["Work", "/#work"], ["Contact", "/#contact"]];

export default function Nav() {
  return (
    <nav className="fixed left-1/2 top-5 z-10 flex -translate-x-1/2 gap-4 whitespace-nowrap rounded-xl border border-line bg-card/80 px-5 py-3 text-sm font-semibold backdrop-blur sm:gap-6 sm:px-6">
      {links.map(([label, href]) => (
        <Link key={href} href={href} className="transition-colors hover:text-brand">{label}</Link>
      ))}
    </nav>
  );
}
