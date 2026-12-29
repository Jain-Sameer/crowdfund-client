import { Link, NavLink } from "react-router-dom";
import { UserButton } from "@clerk/clerk-react";

import { cn } from "@/lib/utils";
import { navlinks } from "../constants";
import Logo from "./Logo";

export const NavItems = ({ onNavigate }) => (
  <ul className="flex flex-col gap-1">
    {navlinks.map(({ name, icon: Icon, link }) => (
      <li key={name}>
        <NavLink
          to={link}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              "focus-ring flex h-11 items-center gap-2.5 rounded-lg px-3 text-sm transition-colors duration-150 lg:h-9",
              isActive
                ? "bg-accent font-medium text-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-foreground"
            )
          }
        >
          <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
          {name}
        </NavLink>
      </li>
    ))}
  </ul>
);

const Sidebar = () => (
  <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r bg-card p-4 lg:flex">
    <Link to="/" className="focus-ring mb-8 mt-1 self-start rounded-md px-2">
      <Logo />
    </Link>
    <nav aria-label="Main" className="flex-1">
      <NavItems />
    </nav>
    <div className="px-2">
      <UserButton userProfileMode="modal" signInUrl="/sign-in" />
    </div>
  </aside>
);

export default Sidebar;
