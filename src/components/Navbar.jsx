import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, Search, User, X } from "lucide-react";
import { useUser } from "@clerk/clerk-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useStateContext } from "../context";
import CustomButton from "./CustomButton";
import Logo from "./Logo";
import { NavItems } from "./Sidebar";

const Navbar = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const { connect, address } = useStateContext();
  const { user } = useUser();

  const walletAction = (
    <CustomButton
      btnType="button"
      title={address ? "Create a campaign" : "Connect wallet"}
      handleClick={() => {
        setIsOpen(false);
        if (address) navigate("/create-campaign");
        else connect();
      }}
    />
  );

  return (
    <header className="sticky top-0 z-30 border-b bg-background">
      <div className="flex h-16 items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="focus-ring rounded-md lg:hidden">
          <Logo />
        </Link>

        <label className="relative hidden w-full max-w-sm sm:block">
          <span className="sr-only">Search campaigns</span>
          <Search
            size={16}
            strokeWidth={1.5}
            aria-hidden="true"
            className="absolute left-3 top-2.5 text-subtle"
          />
          <input type="text" placeholder="Search" className="field h-9 pl-9 text-sm" />
        </label>

        <div className="ml-auto flex items-center gap-3">
          <div className="hidden sm:block">{walletAction}</div>
          <Link
            to="/profile"
            aria-label="Your profile"
            className="focus-ring hidden rounded-full sm:block"
          >
            <Avatar className="h-9 w-9">
              <AvatarImage src={user?.imageUrl} alt="" />
              <AvatarFallback>
                <User size={18} strokeWidth={1.5} aria-hidden="true" />
              </AvatarFallback>
            </Avatar>
          </Link>
          <button
            type="button"
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsOpen((open) => !open)}
            className="focus-ring flex h-11 w-11 items-center justify-center rounded-lg transition-colors duration-150 hover:bg-accent lg:hidden"
          >
            {isOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav
          aria-label="Main"
          className="absolute inset-x-0 top-full border-b bg-background p-4 shadow-sheet duration-200 motion-safe:animate-in motion-safe:fade-in lg:hidden"
        >
          <NavItems onNavigate={() => setIsOpen(false)} />
          <div className="mt-4 sm:hidden">{walletAction}</div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
