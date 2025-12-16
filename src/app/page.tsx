"use client";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import OffersPreview from "@/components/offersPreview";
import BookingForm from "@/components/BookingForm";
import OurServices from "@/components/OurServices";
import AppComingSoon from "@/components/AppComingSoon";
import AboutUs from "@/components/AboutUs";
import ContactUs from "@/components/ContactUs";
import Footer from "@/components/Footer";
import Script from "next/script";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://tortaxi.se/#business",
    name: "Tor Taxi Göteborg",
    image: "https://tortaxi.se/assets/logo.png",
    url: "https://tortaxi.se",
    telephone: "+46702229837",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "",
      addressLocality: "Göteborg",
      addressRegion: "Västra Götaland",
      postalCode: "",
      addressCountry: "SE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 57.7089,
      longitude: 11.9746,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    sameAs: [
      "https://www.facebook.com/tortaxi",
      "https://www.instagram.com/tortaxi",
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "127",
    },
    areaServed: {
      "@type": "City",
      name: "Göteborg",
    },
    serviceType: [
      "Airport Transfer",
      "City Taxi",
      "Fixed Price Taxi",
      "Online Booking",
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Taxi Service",
    provider: {
      "@type": "LocalBusiness",
      name: "Tor Taxi Göteborg",
      url: "https://tortaxi.se",
    },
    areaServed: {
      "@type": "City",
      name: "Göteborg",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Taxi Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Landvetter Airport Transfer",
            description: "Fixed price taxi to/from Landvetter Airport",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "City Taxi Service",
            description: "Reliable taxi service across Göteborg",
          },
        },
      ],
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I book a taxi with Tor Taxi?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can book a taxi through our website at tortaxi.se. Simply enter your pickup location, destination, date and time, and number of passengers. You'll receive instant confirmation.",
        },
      },
      {
        "@type": "Question",
        name: "What areas does Tor Taxi serve?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We serve all areas of Göteborg including the city center, suburbs, and Landvetter Airport. Our coverage extends throughout the Göteborg region.",
        },
      },
      {
        "@type": "Question",
        name: "Are your taxi prices fixed?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, we offer fixed-price rides for all our routes. The price you see when booking is the final price - no hidden fees or surprises.",
        },
      },
      {
        "@type": "Question",
        name: "When do I pay for my taxi ride?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You pay the driver directly after your trip. We accept cash and card payments. No online payment is required when booking.",
        },
      },
      {
        "@type": "Question",
        name: "How much does a taxi to Landvetter Airport cost?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Taxi fares to Landvetter Airport vary based on your pickup location and car size. Visit our Offers page for exact fixed prices from your area.",
        },
      },
    ],
  };

  return (
    <>
      <Script
        id="structured-data-business"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Script
        id="structured-data-service"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <Script
        id="structured-data-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <main id="main">
        <HeroSection />
        <OffersPreview />
        <BookingForm />
        <OurServices />
        <AppComingSoon />
        <AboutUs />
        <ContactUs />
      </main>
      <Footer />
    </>
  );
}
