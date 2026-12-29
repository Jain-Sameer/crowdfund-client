import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "./ui/button";
import Logo from "./Logo";

const linkClass =
  "focus-ring flex h-11 items-center rounded-md text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground sm:h-9";

export default function HeroNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = (
    <>
      <a href="#about" className={linkClass} onClick={() => setIsOpen(false)}>
        About
      </a>
      <Link to="/home" className={linkClass}>
        Donate
      </Link>
    </>
  );

  return (
    <header className="relative z-30 bg-background">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-10 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="focus-ring rounded-md">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 sm:flex">
          {links}
        </nav>
        <div className="ml-auto hidden items-center gap-6 sm:flex">
          <Link to="/sign-in" className={linkClass}>
            Log in
          </Link>
          <Button asChild variant="secondary">
            <Link to="/create-campaign">Start a campaign</Link>
          </Button>
        </div>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen((open) => !open)}
          className="focus-ring ml-auto flex h-11 w-11 items-center justify-center rounded-lg transition-colors duration-150 hover:bg-accent sm:hidden"
        >
          {isOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
        </button>
      </div>

      {isOpen && (
        <nav
          aria-label="Main"
          className="absolute inset-x-0 top-full flex flex-col border-y bg-background px-4 py-3 shadow-sheet duration-200 motion-safe:animate-in motion-safe:fade-in sm:hidden"
        >
          {links}
          <Link to="/sign-in" className={linkClass}>
            Log in
          </Link>
          <Button asChild variant="secondary" size="lg" className="mt-3">
            <Link to="/create-campaign">Start a campaign</Link>
          </Button>
        </nav>
      )}
    </header>
  );
}
