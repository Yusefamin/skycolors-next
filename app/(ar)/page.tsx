import type { Metadata } from "next";
import ScrollReveal from "@/components/ScrollReveal";
import Site from "@/components/Site";
import { getContent } from "@/content";
import "@/styles/header.css";
import "@/styles/footer.css";
import "@/styles/home.css";
import "@/styles/widgets.css";

export const metadata: Metadata = { title: "skycolor" };

export default function Home() {
  return (
    <>
      <Site lang="ar" content={getContent("ar")} />
      <ScrollReveal />
    </>
  );
}
