import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "TalentLens" },
    { name: "description", content: "Future-ready resume screening solution" },
  ];
}

export default function Home() {
  return <Welcome />;
}
