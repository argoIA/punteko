import type { Metadata } from "next";
import { EmailForm } from "./ui/EmailForm";

export const metadata: Metadata = {
  title: "Entra en tu panel | Punteko",
};

export default function LoginPage() {
  return <EmailForm />;
}
