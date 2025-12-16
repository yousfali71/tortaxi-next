"use client";

import { useRef } from "react";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "@/store/store";
import { ToastContainer } from "react-toastify";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollToTop from "@/features/ScrollToTop";
import AOS from "aos";
import { useEffect } from "react";

export default function StoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current) {
      AOS.init({ duration: 1000, once: true });
      initialized.current = true;
    }
  }, []);

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ToastContainer
          position="top-right"
          autoClose={4000}
          theme="colored"
          pauseOnHover
          draggable
          toastStyle={{ marginTop: "80px", right: "0px" }}
          style={{ paddingRight: "0px", right: "0px" }}
        />
        {children}
        <WhatsAppButton />
        <ScrollToTop />
      </PersistGate>
    </Provider>
  );
}
