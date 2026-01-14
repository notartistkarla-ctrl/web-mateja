import React from "react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import "i18next";
import "./Header.css";

export default function Header() {
  const { i18n, t } = useTranslation();

  const isHR = i18n.language === "hr";
  const nextLang = isHR ? "en" : "hr";
  const nextLangLabel = isHR ? "ENG" : "HRV";

  const toggleLanguage = () => {
    i18n.changeLanguage(nextLang);
  };

  const [open, setOpen] = useState(false);

  const toggleMenu = () => {
    setOpen(!open);
  };
  const closeMenu = () => {
    setOpen(false);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="logo">{t("header.name")}</div>
        <button type="button" className="menu-btn" onClick={toggleMenu}>
          <FontAwesomeIcon icon={faBars} />{" "}
        </button>
        <nav className={`nav ${open ? "open" : "closed"}`}>
          <NavLink
            to="/"
            onClick={closeMenu}
            style={({ isActive }) => {
              isActive ? "active" : "";
            }}
          >
            {t("header.portfolio")}
          </NavLink>
          <NavLink
            to="/about"
            onClick={closeMenu}
            style={({ isActive }) => {
              isActive ? "active" : "";
            }}
          >
            {t("header.about")}{" "}
          </NavLink>
          <NavLink
            to="/contact"
            onClick={closeMenu}
            style={({ isActive }) => {
              isActive ? "active" : "";
            }}
          >
            {t("header.contact")}{" "}
          </NavLink>
          <button className="nav-lang" onClick={toggleLanguage}>
            {nextLangLabel}
          </button>
        </nav>
      </div>
    </header>
  );
}
