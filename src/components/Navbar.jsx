
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-vintage/60 bg-cream/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 items-center justify-between px-6 lg:h-24 lg:px-16">

        {/* Logo */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="group"
        >
          <span className="font-serif text-3xl font-semibold tracking-tight text-brown">
            Judith<span className="text-rose">.</span>
          </span>

          <span className="mt-1 block text-[9px] tracking-[3px] text-muted">
            PERSONAL PORTFOLIO
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex xl:gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="group relative text-[13px] font-medium text-brown/75 transition-colors duration-300 hover:text-rose"
            >
              {link.name}

              <span className="absolute -bottom-2 left-0 h-[1px] w-0 bg-rose transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Connect Button */}
        <a
          href="#contact"
          className="hidden items-center gap-3 bg-brown px-7 py-4 text-xs tracking-wide text-white transition-all duration-300 hover:bg-rose lg:flex"
        >
          Let's Connect
          <ArrowUpRight size={16} />
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-vintage text-brown transition-colors hover:bg-white lg:hidden"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-vintage/60 bg-cream lg:hidden"
          >
            <div className="flex flex-col px-7 py-7">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.06 }}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-vintage/50 py-4 text-sm font-medium text-brown transition-colors hover:text-rose"
                >
                  {link.name}
                </motion.a>
              ))}

              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-6 flex items-center justify-center gap-3 bg-brown px-6 py-4 text-xs tracking-wide text-white transition-colors hover:bg-rose"
              >
                Let's Connect
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
