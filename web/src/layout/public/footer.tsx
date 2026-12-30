import { useTranslation } from "react-i18next";
import { FiPhoneCall, FiMail, FiMapPin } from "react-icons/fi";
import { FaFacebookF, FaWhatsapp, FaYoutube } from "react-icons/fa";
import icon from "../../assets/swapner-hat-banner.svg";

export const Footer = () => {
  const { t } = useTranslation("common");
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-gray-300 border-t border-white/10 mt-12">
      <div className="max-w-6xl mx-auto px-4 py-10 md:px-8">
        {/*-----------------------
          Main Footer Grid Layout
         ------------------------*/}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/*-----------------------
            Brand Info & Socials
           ------------------------*/}
          <div className="space-y-4">
            <img src={icon} alt={t("navbar.logoAlt")} className="w-40 h-auto" />
            <p className="text-sm text-gray-400 leading-relaxed">
              {t("footer.description")}
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="#"
                aria-label="Facebook"
                className="p-2.5 rounded-full bg-white/5 text-gray-300 hover:bg-secondary hover:text-primary transition-colors"
              >
                <FaFacebookF className="text-sm" />
              </a>
              <a
                href="#"
                aria-label="WhatsApp"
                className="p-2.5 rounded-full bg-white/5 text-gray-300 hover:bg-secondary hover:text-primary transition-colors"
              >
                <FaWhatsapp className="text-base" />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="p-2.5 rounded-full bg-white/5 text-gray-300 hover:bg-secondary hover:text-primary transition-colors"
              >
                <FaYoutube className="text-base" />
              </a>
            </div>
          </div>

          {/*-----------------------
            Quick Navigation Links
           ------------------------*/}
          <div>
            <h3 className="text-base font-bold text-secondary mb-4">
              {t("footer.quickLinksTitle")}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/" className="hover:text-secondary transition-colors">
                  {t("footer.home")}
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-secondary transition-colors"
                >
                  {t("footer.services")}
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="hover:text-secondary transition-colors"
                >
                  {t("footer.about")}
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="hover:text-secondary transition-colors"
                >
                  {t("footer.contact")}
                </a>
              </li>
            </ul>
          </div>

          {/*-----------------------
            Contact Information
           ------------------------*/}
          <div>
            <h3 className="text-base font-bold text-secondary mb-4">
              {t("footer.contactTitle")}
            </h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2.5">
                <FiMapPin className="text-secondary text-lg shrink-0 mt-0.5" />
                <span>{t("footer.address")}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FiPhoneCall className="text-secondary text-base shrink-0" />
                <a
                  href="tel:+8801XXXXXXXXX"
                  className="hover:text-secondary transition-colors"
                >
                  {t("footer.phone")}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <FiMail className="text-secondary text-base shrink-0" />
                <a
                  href="mailto:support@swapnerhat.com"
                  className="hover:text-secondary transition-colors"
                >
                  {t("footer.email")}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/*-----------------------
          Bottom Copyright Bar
         ------------------------*/}
        <div className="border-t border-white/10 mt-8 pt-6 text-center text-xs text-gray-500">
          © {currentYear} {t("footer.rightsReserved")}
        </div>
      </div>
    </footer>
  );
};
