
import { useState } from "react";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import {
  FiSearch,
  FiPhoneCall,
  FiHeadphones,
  FiPhone,
  FiFileText,
  FiCamera,
  FiMic,
  FiZap,
  FiX,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import type { RootState } from "../../store/store";

export const HomePage = () => {
  const { t } = useTranslation("home");
  const { services } = useSelector((state: RootState) => state.services);
  const [searchQuery, setSearchQuery] = useState("");

  const query = searchQuery.trim().toLowerCase();

  const filteredServices = services.filter((service) => {
    const translatedName = t(`services.${service.slug}`).toLowerCase();
    const slugName = service.slug.toLowerCase();

    return (
      !query ||
      translatedName.includes(query) ||
      slugName.includes(query)
    );
  });

  return (
    <section className="relative w-full max-w-3xl mx-auto px-4 py-7 text-white min-h-[calc(100vh-80px)] overflow-hidden">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-72 -z-10">
        <div className="absolute top-6 left-1/2 -translate-x-1/2 w-80 h-44 bg-secondary/15 blur-[100px] rounded-full" />

        <svg
          className="absolute top-2 left-2 w-28 h-28 text-secondary/10"
          viewBox="0 0 100 100"
          fill="none"
        >
          <polygon
            points="50,5 90,27 90,72 50,95 10,72 10,27"
            stroke="currentColor"
            strokeWidth="2"
          />
          <polygon
            points="50,20 77,35 77,65 50,80 23,65 23,35"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
        </svg>

        <svg
          className="absolute top-10 right-2 w-24 h-24 text-secondary/10 rotate-12"
          viewBox="0 0 100 100"
          fill="none"
        >
          <polygon
            points="50,5 90,27 90,72 50,95 10,72 10,27"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      </div>

      <div className="space-y-5">
        {/* Hero Section */}
        <div className="relative max-w-xl mx-auto px-3 sm:px-8 pt-3 pb-2">
          <div className="flex items-center justify-between sm:justify-start sm:gap-4 mb-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/15 border border-secondary/30 text-secondary text-xs font-bold tracking-wide shadow-sm">
              <FiZap className="text-sm" />
              <span>{t("hero.badge", "Fast Service")}</span>
            </span>

            <div className="relative flex items-center">
              <svg
                className="w-28 sm:w-36 h-8 text-secondary/50"
                viewBox="0 0 140 32"
                fill="none"
              >
                <path
                  d="M2 22 Q 45 4, 85 18 T 126 10"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeDasharray="3.5 3.5"
                  strokeLinecap="round"
                />
              </svg>

              <svg
                className="w-6 h-6 -ml-2 -mt-2 text-secondary drop-shadow-[0_0_8px_rgba(250,204,21,0.6)] animate-bounce"
                viewBox="0 0 32 32"
                fill="none"
              >
                <ellipse
                  cx="14"
                  cy="10"
                  rx="4"
                  ry="2.5"
                  fill="white"
                  fillOpacity="0.85"
                />
                <ellipse
                  cx="19"
                  cy="10"
                  rx="3.5"
                  ry="2"
                  fill="white"
                  fillOpacity="0.65"
                />
                <ellipse
                  cx="16"
                  cy="17"
                  rx="7"
                  ry="5"
                  fill="currentColor"
                />
                <path
                  d="M13 12.5V21.5M17 12.3V21.7"
                  stroke="#141414"
                  strokeWidth="2"
                />
                <path
                  d="M23 17L26 16"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          <div className="relative space-y-2">
            <h1 className="relative inline-block text-2xl sm:text-4xl font-extrabold text-gray-100 text-left tracking-tight leading-snug">
              <span className="text-secondary mr-1 font-serif">
                &ldquo;
              </span>

              {t("hero.title")}

              <span className="relative inline-block text-secondary ml-0.5 font-serif">
                &rdquo;
                <svg
                  className="absolute -top-5 -right-4 w-7 h-7 text-secondary"
                  viewBox="0 0 28 28"
                  fill="none"
                >
                  <path
                    d="M6 18L10 10M14 16L21 11M17 22L24 20"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <div className="relative text-right pt-0.5">
              <p className="inline-block relative text-2xl sm:text-4xl font-extrabold text-secondary tracking-tight leading-snug drop-shadow-[0_3px_14px_rgba(250,204,21,0.3)]">
                {t("hero.subtitle")}

                <svg
                  className="absolute -bottom-2.5 left-0 w-full h-3 text-secondary/85"
                  viewBox="0 0 200 12"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M3 9C55 2 145 2 197 8"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </p>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">

          {/* Hotline */}
          <a
            href="tel:09617792766"
            className="group flex items-center justify-between gap-2 p-3.5 rounded-2xl bg-[#1a1a1a] border border-secondary/25 hover:border-secondary/60 hover:-translate-y-0.5 transition-all duration-200 shadow-lg"
          >
            <div className="min-w-0">
              <p className="text-xs font-bold text-gray-400 mb-1">
                Hotline
              </p>
              <p className="text-sm font-extrabold text-white whitespace-nowrap">
                09617 792 766
              </p>
            </div>

            <span className="w-9 h-9 shrink-0 rounded-full bg-secondary text-primary flex items-center justify-center text-lg group-hover:scale-110 transition-transform">
              <FiHeadphones />
            </span>
          </a>

          {/* Free IP Call */}
          <a
            href="tel:247"
            className="group flex items-center justify-between gap-2 p-3.5 rounded-2xl bg-[#1a1a1a] border border-secondary/25 hover:border-secondary/60 hover:-translate-y-0.5 transition-all duration-200 shadow-lg"
          >
            <div className="min-w-0">
              <p className="text-xs font-bold text-gray-400 mb-1">
                Free IP Call
              </p>
              <p className="text-sm font-extrabold text-white">
                247
              </p>
            </div>

            <span className="w-9 h-9 shrink-0 rounded-full bg-secondary text-primary flex items-center justify-center text-lg group-hover:scale-110 transition-transform">
              <FiPhone />
            </span>
          </a>

          {/* Quick Service */}
          <a
            href="tel:01845459191"
            className="group flex items-center justify-between gap-2 p-3.5 rounded-2xl bg-[#1a1a1a] border border-secondary/25 hover:border-secondary/60 hover:-translate-y-0.5 transition-all duration-200 shadow-lg"
          >
            <div className="min-w-0">
              <p className="text-xs font-bold text-gray-400 mb-1">
                দ্রুত সেবা
              </p>
              <p className="text-sm font-extrabold text-white whitespace-nowrap">
                018 4545 9191
              </p>
            </div>

            <span className="w-9 h-9 shrink-0 rounded-full bg-secondary text-primary flex items-center justify-center text-lg group-hover:scale-110 transition-transform">
              <FiPhoneCall />
            </span>
          </a>

        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-4 gap-2 sm:gap-3 bg-[#1a1a1a] border border-secondary/25 rounded-2xl p-2.5 shadow-lg">
          <button
            type="button"
            className="flex flex-col items-center justify-center gap-1.5 py-2 px-1 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group"
          >
            <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-secondary text-primary flex items-center justify-center text-lg shadow-sm group-hover:scale-105 transition-transform">
              <FiFileText />
            </span>
            <span className="text-[11px] sm:text-xs font-semibold text-gray-200">
              {t("quickActions.document", "Document")}
            </span>
          </button>

          <button
            type="button"
            className="flex flex-col items-center justify-center gap-1.5 py-2 px-1 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group"
          >
            <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-secondary text-primary flex items-center justify-center text-lg shadow-sm group-hover:scale-105 transition-transform">
              <FiCamera />
            </span>
            <span className="text-[11px] sm:text-xs font-semibold text-gray-200">
              {t("quickActions.photo", "Upload Photo")}
            </span>
          </button>

          <button
            type="button"
            className="flex flex-col items-center justify-center gap-1.5 py-2 px-1 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group"
          >
            <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-secondary text-primary flex items-center justify-center text-lg shadow-sm group-hover:scale-105 transition-transform">
              <FiMic />
            </span>
            <span className="text-[11px] sm:text-xs font-semibold text-gray-200">
              {t("quickActions.voice", "Voice Note")}
            </span>
          </button>

          <a
            href="https://wa.me"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-1.5 py-2 px-1 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group"
          >
            <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center text-xl shadow-sm group-hover:scale-105 transition-transform">
              <FaWhatsapp />
            </span>
            <span className="text-[11px] sm:text-xs font-semibold text-gray-200">
              WhatsApp
            </span>
          </a>
        </div>

        {/* Search Services */}
        <div className="relative group">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary text-lg transition-colors" />

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("hero.searchPlaceholder")}
            aria-label={t("hero.searchPlaceholder")}
            className="w-full pl-12 pr-11 py-3.5 sm:py-4 rounded-2xl bg-white/95 focus:bg-white text-primary placeholder:text-gray-500 font-medium shadow-lg shadow-black/20 border-2 border-transparent focus:border-secondary focus:outline-none transition-all duration-200"
          />

          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-gray-400 hover:text-primary hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <FiX />
            </button>
          )}
        </div>

        {/* Services Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-bold text-white">
              {t("services.heading")}
            </h2>

            <span className="px-3 py-1 rounded-full bg-secondary/15 text-secondary text-xs font-bold">
              {filteredServices.length}
            </span>
          </div>

          {filteredServices.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {filteredServices.map((service) => (
                <div
                  key={service.slug}
                  className="flex flex-col items-center justify-center gap-3 p-4 rounded-2xl bg-[#1a1a1a] border border-secondary/20 hover:border-secondary/50 hover:-translate-y-1 transition-all duration-200 cursor-pointer"
                >
                  <span className="text-2xl text-secondary">
                    {service.icon}
                  </span>

                  <span className="text-sm font-semibold text-gray-200 text-center">
                    {t(`services.${service.slug}`)}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 px-4 rounded-2xl bg-[#1a1a1a] border border-secondary/20 space-y-3">
              <FiSearch className="mx-auto text-3xl text-gray-500" />

              <p className="text-sm text-gray-400">
                {t("services.noResults", {
                  query: searchQuery,
                })}
              </p>

              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="px-5 py-2.5 rounded-xl bg-secondary/15 text-secondary text-sm font-bold hover:bg-secondary hover:text-primary transition-all duration-200 cursor-pointer"
              >
                {t("services.clearSearch")}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
