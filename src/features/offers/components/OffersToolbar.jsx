// src/features/offers/components/OffersToolbar.jsx
import React, { useState, useRef, useEffect } from "react";
import { FaSortAlphaDown, FaSortAmountDown, FaFire } from "react-icons/fa";

export default function OffersToolbar({ query, setQuery, sort, setSort, t }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const sortOptions = [
    { value: "popular", label: t.sortPopular, icon: <FaFire /> },
    { value: "name-asc", label: t.sortAZ, icon: <FaSortAlphaDown /> },
    { value: "price-asc", label: t.sortPriceLow, icon: <FaSortAmountDown /> },
  ];

  const currentOption =
    sortOptions.find((opt) => opt.value === sort) || sortOptions[0];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleOptionClick = (value) => {
    setSort(value);
    setIsOpen(false);
  };

  return (
    <div className="offersToolbar" role="search">
      <div className="offersToolbar__search">
        <div className="search-input-wrapper">
          <svg
            className="search-icon"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M21 21L16.65 16.65M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <input
            type="search"
            className="form-control search-input"
            placeholder={t.searchPlaceholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={t.searchPlaceholder}
          />
        </div>
      </div>

      <div className="offersToolbar__sort">
        <span className="offersToolbar__sortLabel">{t.sortBy}</span>
        <div className="custom-select-wrapper" ref={dropdownRef}>
          <div
            className="custom-select-trigger"
            onClick={() => setIsOpen(!isOpen)}
            role="button"
            aria-expanded={isOpen}
            aria-haspopup="listbox"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setIsOpen(!isOpen);
              }
            }}
          >
            <span className="select-icon">{currentOption.icon}</span>
            <span className="select-label">{currentOption.label}</span>
            <svg
              className={`select-arrow ${isOpen ? "open" : ""}`}
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
            >
              <path
                d="M2 4L6 8L10 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {isOpen && (
            <div className="custom-dropdown-menu" role="listbox">
              {sortOptions.map((opt) => (
                <div
                  key={opt.value}
                  className={`dropdown-option ${
                    opt.value === sort ? "active" : ""
                  }`}
                  onClick={() => handleOptionClick(opt.value)}
                  role="option"
                  aria-selected={opt.value === sort}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleOptionClick(opt.value);
                    }
                  }}
                >
                  <span className="option-icon">{opt.icon}</span>
                  <span className="option-label">{opt.label}</span>
                  {opt.value === sort && (
                    <svg
                      className="check-icon"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path
                        d="M13.5 4.5L6 12L2.5 8.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
