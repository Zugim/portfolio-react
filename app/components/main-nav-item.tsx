import type { ComponentType } from "react";

type MainNavItemProps = {
  details: {
    icon: ComponentType<{ className?: string; size?: number }>;
    text: string;
    href: string;
  };
};

export function MainNavItem({ details }: MainNavItemProps) {
  return (
    <li className="hover:bg-hover-navigation mr-2 rounded-r-sm py-2 text-lg font-[350] transition-colors duration-500 ease-in-out">
      <a
        className="flex items-center pl-6.25 whitespace-nowrap"
        href={details.href}
      >
        <details.icon
          className="text-foreground mr-6.25 flex-none drop-shadow-md/20"
          size={34}
        />
        {details.text}
      </a>
    </li>
  );
}
