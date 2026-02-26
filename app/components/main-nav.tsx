import { MainNavItem } from "./main-nav-item";
import logo from "../assests/images/logo.svg";
import {
  UserCircleIcon,
  CodeIcon,
  DesktopTowerIcon,
  FolderOpenIcon,
} from "@phosphor-icons/react";

export function MainNav() {
  return (
    <nav className="bg-background-navigation w-21 overflow-hidden py-5 transition-[width] duration-500 ease-in-out hover:w-48">
      <a href="#top">
        <img
          className="mx-auto mb-5 w-12 drop-shadow-md/20 drop-shadow-black"
          src={logo}
        />
      </a>
      <ul className="flex flex-col gap-1">
        {mainNavItems.map((details) => (
          <MainNavItem details={details} />
        ))}
      </ul>
    </nav>
  );
}

const mainNavItems = [
  { icon: UserCircleIcon, text: "About me", href: "#about" },
  { icon: CodeIcon, text: "Skills", href: "#skills" },
  { icon: DesktopTowerIcon, text: "Work", href: "#work" },
  { icon: FolderOpenIcon, text: "Projects", href: "#projects" },
];
