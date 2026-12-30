import { useState } from "react";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { FiSearch, FiPhoneCall } from "react-icons/fi";
import type { RootState } from "../../store/store";

export const HomePage = () => {
  const { t } = useTranslation("home");
  const { services } = useSelector((state: RootState) => state.services);
  const [searchQuery, setSearchQuery] = useState("");

  /*-------------------------
    Filter Services By Search
   --------------------------*/
  const filteredServices = services.filter((service) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;

    const translatedName = t(`services.${service.slug}`).toLowerCase();
    const slugName = service.slug.toLowerCase();

    return translatedName.includes(query) || slugName.includes(query);
  });

  return (
    <section className="w-full max-w-3xl mx-auto px-4 py-6 text-white min-h-[calc(100vh-80px)]">
      {/*-------------
        Hero Section
       --------------*/}
      <div className="text-center space-y-3">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-secondary">
          {t("hero.title")}
        </h1>
        <p className="text-sm sm:text-base text-gray-300">
          {t("hero.subtitle")}
        </p>

        {/*-----------
          Search Bar
         ------------*/}
        <div className="relative mt-4">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("hero.searchPlaceholder")}
            className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white text-primary placeholder:text-gray-500 font-medium focus:outline-none focus:ring-2 focus:ring-secondary"
          />
        </div>

        {/*------------------
          Call Action Button
         -------------------*/}
        <a
          href="tel:+8801XXXXXXXXX"
          className="mt-3 w-full py-3.5 px-6 rounded-xl bg-secondary text-primary font-bold text-base sm:text-lg flex items-center justify-center gap-2.5 hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer"
        >
          <FiPhoneCall className="text-xl" />
          <span>{t("hero.callBtn")}</span>
        </a>
      </div>

      {/*-----------------
        Services Section
       ------------------*/}
      <div className="mt-8 w-full">
        <h2 className="text-lg sm:text-xl font-bold text-white mb-4">
          {t("services.heading")}
        </h2>

        {filteredServices.length > 0 ? (
          /*-------------------
            3-Column Grid List
           --------------------*/
          <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="bg-[#1e1e1e] hover:bg-[#262626] border border-white/5 hover:border-secondary/40 rounded-2xl p-4 flex flex-col items-center justify-center text-center gap-2.5 transition-all duration-200 cursor-pointer group"
              >
                <span className="text-3xl sm:text-4xl group-hover:scale-110 transition-transform">
                  {service.icon}
                </span>
                <span className="text-xs sm:text-sm font-medium text-gray-200 group-hover:text-secondary transition-colors">
                  {t(`services.${service.slug}`)}
                </span>
              </div>
            ))}
          </div>
        ) : (
          /*-------------------
            Empty Search State
           --------------------*/
          <div className="w-full py-12 px-4 rounded-2xl bg-[#1e1e1e] border border-white/10 text-center space-y-3">
            <p className="text-gray-300 text-sm sm:text-base">
              {t("services.noResults", { query: searchQuery })}
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="px-4 py-2 rounded-lg bg-secondary/15 text-secondary text-sm font-semibold hover:bg-secondary hover:text-primary transition-colors cursor-pointer"
            >
              {t("services.clearSearch")}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
