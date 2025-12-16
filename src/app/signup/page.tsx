import { Metadata } from "next";
import SignLayout from "@/components/SignLayout";
import SignUpForm from "@/features/auth/SignUpForm";

export const metadata: Metadata = {
  title: "Sign Up | Tor Taxi Göteborg",
  description: "Create your Tor Taxi account to book rides with fixed prices.",
};

export default function SignUpPage() {
  return (
    <SignLayout>
      <SignUpForm />
    </SignLayout>
  );
}
