import type { Metadata } from "next";
import Page from "@/components/Page";
import ScrollReveal from "@/components/ScrollReveal";
import HomePage from "@/components/home";
import { home } from "@/content/home";
import "@/styles/header.css";
import "@/styles/footer.css";
import "@/styles/home.css";
import "@/styles/widgets.css";

export const metadata: Metadata = { title: "skycolor" };

export default function Home() {
  return (
    <Page lang="ar">
      <HomePage t={home.ar} />
      <ScrollReveal />
    </Page>
  );
}
