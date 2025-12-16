"use client";
// components/Navbar/AvatarDropdown.jsx
import React, { memo, useRef, useState, useEffect } from "react";
import { useSelector, shallowEqual } from "react-redux";
import Link from "next/link";
import { useLogout } from "../../hooks/useLogout";
import { useLanguage } from "../../hooks/useLanguage";
import texts from "../../lang/texts";
import styles from "./AvatarDropdown.module.css";

const AvatarDropdown = () => {
  const wrapRef = useRef(null);
  const dropdownRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const { logout } = useLogout();

  // Select just what we need (prevents noisy rerenders)
  const user = useSelector((s) => {
    const u = s.auth?.user;
    return u ? { id: u.id, name: u.name, avatarUrl: u.avatarUrl } : null;
  }, shallowEqual);
  const firstName = user?.name?.split(" ")[0] || "";

  const { language } = useLanguage();
  const t = texts[language] || texts.EN;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isOpen]);

  const handleLogout = () => {
    setIsOpen(false);
    logout();
  };

  if (!user) {
    return (
      <a
        href="/signup"
        className="btn btn-dark text-white rounded-pill px-3 py-1"
      >
        <i className="bi bi-person me-2"></i> {t.signup}
      </a>
    );
  }

  return (
    <div className={styles.wrap} ref={dropdownRef} aria-label="Account menu">
      <button
        type="button"
        className={styles.avatarBtn}
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
      >
        {firstName?.charAt(0).toUpperCase() || "U"}
      </button>

      {isOpen && (
        <div className={styles.menu} role="menu" aria-label="User menu">
          <div className={styles.menuHeader}>
            <div className={styles.avatarLarge}>
              {firstName?.charAt(0).toUpperCase() || "U"}
            </div>
            <div className={styles.userInfo}>
              <div className={styles.userName}>{firstName}</div>
              <div className={styles.userGreeting}>{t.Hello}!</div>
            </div>
          </div>

          <div className={styles.menuDivider}></div>

          <Link
            href="/trips"
            className={styles.menuItem}
            role="menuitem"
            onClick={() => setIsOpen(false)}
          >
            <svg
              className={styles.menuIcon}
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M12 8V12L15 15M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{t.myTrips || "My Trips"}</span>
          </Link>

          <div className={styles.menuDivider}></div>

          <button
            className={`${styles.menuItem} ${styles.logoutItem}`}
            role="menuitem"
            onClick={handleLogout}
          >
            <svg
              className={styles.menuIcon}
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M17 16L21 12M21 12L17 8M21 12H9M9 3H7.8C6.11984 3 5.27976 3 4.63803 3.32698C4.07354 3.6146 3.6146 4.07354 3.32698 4.63803C3 5.27976 3 6.11984 3 7.8V16.2C3 17.8802 3 18.7202 3.32698 19.362C3.6146 19.9265 4.07354 20.3854 4.63803 20.673C5.27976 21 6.11984 21 7.8 21H9"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{t.logout}</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default memo(AvatarDropdown);
