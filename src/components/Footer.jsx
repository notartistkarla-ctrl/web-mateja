import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSquareInstagram } from "@fortawesome/free-brands-svg-icons";
import { faSquareLinkedin } from "@fortawesome/free-brands-svg-icons";
import { useTranslation } from "react-i18next";
import "./Footer.css";

export default function Footer() {
  const { t, i18n } = useTranslation();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="group-contact">
          <div className="email">
            <p>{t("footer.email-text")}</p>
            <a href={`mailto:${t("footer.email")}`}>{t("footer.email")}</a>
          </div>
          <div className="social">
            <p>{t("footer.social")}</p>
            <div className="icon">
              <a
                href="https://www.instagram.com/matejaart?igsh=dHJvZXEwc2c1aW9o"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FontAwesomeIcon icon={faSquareInstagram} />
              </a>
              <a
                href="https://www.linkedin.com/in/mateja-sekelja?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FontAwesomeIcon icon={faSquareLinkedin} />
              </a>
            </div>
          </div>
        </div>
        <div className="business">
          <p>{t("footer.business")}</p>
        </div>
        <div className="group-people">
          <div className="design">
            <p>{t("footer.design")}</p>
            <p>{t("footer.design-name")}</p>
          </div>
          <div className="development">
            <p>{t("footer.development")}</p>
            <p>{t("footer.development-name")}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
