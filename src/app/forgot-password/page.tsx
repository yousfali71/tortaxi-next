import { Metadata } from "next";
import SignLayout from "@/components/SignLayout";
import ForgotPasswordForm from "@/features/auth/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Forgot Password | Tor Taxi Göteborg",
  description: "Reset your Tor Taxi account password.",
};

export default function ForgotPasswordPage() {
  return (
    <SignLayout>
      <ForgotPasswordForm />
    </SignLayout>
  );
}
