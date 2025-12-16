import { Metadata } from "next";
import SignLayout from "@/components/SignLayout";
import VerifyCodeForm from "@/features/auth/VerifyCodeForm";

export const metadata: Metadata = {
  title: "Verify Code | Tor Taxi Göteborg",
  description: "Verify your email with the code sent to your inbox.",
};

export default function VerifyCodePage() {
  return (
    <SignLayout>
      <VerifyCodeForm />
    </SignLayout>
  );
}
