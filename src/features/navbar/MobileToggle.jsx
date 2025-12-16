import React from "react";
import styles from "./MobileToggle.module.css";

const MobileToggle = ({ isOpen, onClick, controlsId, buttonRef }) => {
  return (
    <button
      ref={buttonRef}
      className={`${styles.toggleButton} ${isOpen ? styles.open : ""}`}
      type="button"
      onClick={onClick}
      aria-label="Toggle navigation"
      aria-controls={controlsId}
      aria-expanded={isOpen}
    >
      <span className={styles.hamburger}>
        <span className={styles.line}></span>
        <span className={styles.line}></span>
        <span className={styles.line}></span>
      </span>
    </button>
  );
};

export default MobileToggle;
