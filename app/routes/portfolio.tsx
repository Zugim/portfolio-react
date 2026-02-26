import type { Route } from "./+types/portfolio";
import { Portfolio } from "../portfolio/portfolio";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Joe Reeve - Portfolio" },
    {
      name: "description",
      content: "Joe Reeve's Full-Stack Engineer Portfolio",
    },
  ];
}

export default function Home() {
  return <Portfolio />;
}
