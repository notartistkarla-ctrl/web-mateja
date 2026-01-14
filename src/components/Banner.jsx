import React from "react";
import { useTranslation } from "react-i18next";
import bannerHR from "../assets/banner-hrv.mp4";
import bannerEN from "../assets/banner-eng.mp4";
import "./Banner.css";
import "i18next";

export default function Banner() {
  const { i18n } = useTranslation();

  const videoSrc = i18n.language === "hr" ? bannerHR : bannerEN;
  return (
    <section className="banner">
      <video src={videoSrc} autoPlay muted loop />{" "}
    </section>
  );
}
