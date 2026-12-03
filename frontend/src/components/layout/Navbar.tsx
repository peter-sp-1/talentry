
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import Button from "../ui/Button";
import Container from "./Container";

const navigationLinks = [
  { label: "Jobs", href: "#jobs" },
  { label: "Freelance", href: "#freelance" },
  { label: "Companies", href: "#companies" },
  { label: "Resources", href: "#resources" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white">
      <Container>
        <nav className="flex h-20 items-center justify-between">
          <a href="/" aria-label="Talentry home">
            <Logo />
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navigationLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-text-secondary transition hover:text-brand-green"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-4 md:flex">
            <a
              href="/login"
              className="text-sm font-semibold text-brand-navy hover:text-brand-green"
            >
              Log in
            </a>

            <Button>Get Started Free</Button>
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-brand-navy hover:bg-background md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {isMenuOpen && (
          <div className="border-t border-border py-5 md:hidden">
            <div className="flex flex-col gap-5">
              {navigationLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-sm font-medium text-text-secondary"
                >
                  {link.label}
                </a>
              ))}

              <a href="/login" className="text-sm font-semibold">
                Log in
              </a>

              <Button className="w-full">
                Get Started Free
              </Button>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}

export default Navbar;
