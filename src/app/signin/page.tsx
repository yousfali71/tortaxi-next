import { Metadata } from "next";
import SignLayout from "@/components/SignLayout";
import SignInForm from "@/features/auth/SignInForm";

export const metadata: Metadata = {
  title: "Sign In | Tor Taxi Göteborg",
  description:
    "Sign in to your Tor Taxi account to book rides and manage your trips.",
};

export default function SignInPage() {
  return (
    <SignLayout>
      <SignInForm />
    </SignLayout>
  );
}
