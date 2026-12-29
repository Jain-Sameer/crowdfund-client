import {
  CirclePlus,
  FolderKanban,
  HeartHandshake,
  House,
  User,
} from "lucide-react";

export const navlinks = [
  { name: "Home", icon: House, link: "/home" },
  { name: "Profile", icon: User, link: "/profile" },
  { name: "Create", icon: CirclePlus, link: "/create-campaign" },
  { name: "Projects", icon: FolderKanban, link: "/projects" },
  { name: "Charity", icon: HeartHandshake, link: "/charities" },
];
