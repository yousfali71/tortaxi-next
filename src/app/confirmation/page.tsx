"use client";
import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ConfirmationModal from "@/components/ConfirmationModal";
import { useLanguage } from "@/hooks/useLanguage";
import texts from "@/lang/texts";
import "@/styles/ConfirmationPage.css";

export default function ConfirmationPage() {
  const { language } = useLanguage();
  const t = texts[language] || texts["EN"];
  const router = useRouter();
  const searchParams = useSearchParams();
  const bookingData = useSelector((state) => state.booking);
  const [showModal, setShowModal] = useState(true);

  useEffect(() => {
    if (!bookingData?.pickup) {
      router.push("/");
    }
  }, [bookingData, router]);

  const handleClose = () => {
    setShowModal(false);
    router.push("/");
  };

  return (
    <>
      <Navbar />
      <main className="confirmation-page">
        <div className="container text-center py-5">
          <h1>{t.confirmRide || "Confirm Your Ride"}</h1>
          <p>{t.reviewDetails || "Please review your booking details"}</p>
        </div>
      </main>
      <ConfirmationModal
        show={showModal}
        onHide={handleClose}
        bookingData={bookingData}
        price={bookingData?.price || 0}
        distance={bookingData?.distance || 0}
      />
      <Footer />
    </>
  );
}
