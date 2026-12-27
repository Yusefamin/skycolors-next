import type { Metadata } from "next";
import PreviewPage from "@/components/admin/PreviewPage";
import "@/styles/header.css";
import "@/styles/footer.css";
import "@/styles/home.css";
import "@/styles/widgets.css";

export const metadata: Metadata = { title: "Preview", robots: { index: false, follow: false } };

export default function Preview() {
  return <PreviewPage lang="en" />;
}
