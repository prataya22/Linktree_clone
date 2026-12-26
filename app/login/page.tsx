import type { Metadata } from "next";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Log in | Linktree",
  description:
    "Log in to your Linktree account to manage your links, customize your profile, and track audience analytics.",
};

export default function LoginPage() {
  return <LoginForm />;
}
