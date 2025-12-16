import { Metadata } from "next";
import SignLayout from "@/components/SignLayout";
import ResetPasswordForm from "@/features/auth/ResetPasswordForm";

export const metadata: Metadata = {
  title: "Reset Password | Tor Taxi Göteborg",
  description: "Set a new password for your Tor Taxi account.",
};

export default function ResetPasswordPage() {
  return (
    <SignLayout>
      <ResetPasswordForm />
    </SignLayout>
  );
}
