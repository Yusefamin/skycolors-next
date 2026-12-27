import { redirect } from "next/navigation";

// The old address of the home page. Existing links keep working.
export default function OldHome() {
  redirect("/en/");
}
