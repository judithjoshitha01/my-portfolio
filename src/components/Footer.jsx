
import {
  ArrowUpRight,
  Terminal,
  ExternalLink,
  Mail,
  ArrowUp,
} from "lucide-react";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

function Footer() {
  return (
    <footer className="bg-[#59483E] px-6 pb-8 pt-16 text-[#FFFAF0] md:px-16 lg:px-24">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-12 border-b border-[#FFFAF0]/15 pb-14 md:grid-cols-2 lg:grid-cols-3">

          {/* Brand */}

          <div>
            <a href="#home" className="font-serif text-4xl">
              Judith<span className="text-[#BD8584]">.</span>
            </a>

            <p className="mt-5 max-w-xs text-sm leading-7 text-[#FFFAF0]/60">
              Aspiring Frontend Developer passionate about building
              thoughtful and meaningful digital experiences.
            </p>
          </div>

          {/* Navigation */}

          <div>
            <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#BD8584]">
              Explore
            </h3>

            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex items-center gap-2 text-sm text-[#FFFAF0]/70 transition hover:text-[#BD8584]"
                >
                  {link.label}
                  <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
          </div>

          {/* Social Links */}

          <div>
            <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#BD8584]">
              Connect
            </h3>

            <div className="flex gap-3">

              <a
                href="mailto:judithjoshitha01@gmail.com"
                aria-label="Email"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FFFAF0]/20 transition hover:border-[#BD8584] hover:bg-[#BD8584]"
              >
                <Mail size={18} />
              </a>

              <a
                href="https://github.com/judithjoshitha01"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FFFAF0]/20 transition hover:border-[#BD8584] hover:bg-[#BD8584]"
              >
                <Terminal size={18} />
              </a>

              <a
                href="https://in.linkedin.com/in/judith-joshitha-126328397"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FFFAF0]/20 transition hover:border-[#BD8584] hover:bg-[#BD8584]"
              >
                <ExternalLink size={18} />
              </a>

            </div>

            <a
              href="#contact"
              className="mt-7 inline-flex items-center gap-2 text-sm text-[#FFFAF0]/70 transition hover:text-[#BD858858]"
            >
              Let's talk
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        {/* Copyright */}

        <div className="flex flex-col items-center justify-between gap-5 pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-[#FFFAF0]/50">
            © {new Date().getFullYear()} Judith Joshitha D S A. All rights reserved.
          </p>

          <a
            href="#home"
            className="flex items-center gap-2 text-xs text-[#FFFAF0]/70 transition hover:text-[#BD8584]"
          >
            Back to top
            <ArrowUp size={15} />
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
