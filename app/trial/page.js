import { redirect } from "next/navigation";

// Trial classes are no longer offered. Old links to /trial go to the
// contact section of the home page.
export default function TrialPage() {
  redirect("/#contact");
}
