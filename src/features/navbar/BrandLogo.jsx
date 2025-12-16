"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Navbar.module.css";

const BrandLogo = ({ onClick }) => {
  return (
    <Link
      href="/"
      className="navbar-brand d-flex align-items-center gap-2"
      onClick={onClick}
    >
      {/* Formal Logo for all devices */}
      <img
        src="/assets/mobile-logo.svg"
        alt="TorTaxi Logo"
        className={styles.brandLogo}
        loading="eager"
      />
    </Link>
  );
};

export default BrandLogo;
