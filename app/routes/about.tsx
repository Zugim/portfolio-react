import type { Route } from "./+types/about";
import { About } from "../about/about";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Joe Reeve - About" },
    {
      name: "description",
      content: "All About Joe Reeve",
    },
  ];
}

export default function Home() {
  return <About />;
}
