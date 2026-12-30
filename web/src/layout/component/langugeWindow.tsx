import { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { FiGlobe, FiChevronDown, FiCheck } from "react-icons/fi";
import {
  LANGUAGE,
  LANGUAGE_LABEL,
  LANGUAGE_OPTIONS,
  type Language,
} from "../../constant";

export function LanguageDropdown() {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  /*---------------
    i18n Setup Here
   -----------------*/
  const currentLang = (i18n.language?.slice(0, 2) as Language) || LANGUAGE.BN;
  const selectedLang = LANGUAGE_LABEL[currentLang] ? currentLang : LANGUAGE.BN;

  /*-----------------------
    Close On Outside Click
   ------------------------*/
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /*-----------------------
    Handle Language Select
   ------------------------*/
  const handleSelect = (code: Language) => {
    i18n.changeLanguage(code);
    setIsOpen(false);
  };

  return (
    <div ref={dropdownRef} className="relative inline-block text-left">
      {/*-----------------------
        Language Trigger Button
       ------------------------*/}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/5 border border-white/15 text-white hover:border-secondary/60 hover:text-secondary transition-all duration-200 cursor-pointer"
      >
        <FiGlobe className="w-4 h-4 text-secondary" />
        <span className="text-sm font-medium">
          {LANGUAGE_LABEL[selectedLang]}
        </span>
        <FiChevronDown
          className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-secondary" : ""
          }`}
        />
      </button>

      {/*-----------------------
        Dropdown Popup Window
       ------------------------*/}
      <div
        className={`absolute right-0 mt-2 w-40 origin-top-right rounded-xl bg-[#1a1a1a] border border-secondary/25 shadow-[0_10px_25px_rgba(0,0,0,0.7)] p-1.5 z-50 transition-all duration-200 ${
          isOpen
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
        }`}
      >
        {LANGUAGE_OPTIONS.map((item) => {
          const isActive = selectedLang === item.code;
          return (
            <button
              key={item.code}
              type="button"
              onClick={() => handleSelect(item.code)}
              className={`w-full flex items-center justify-between px-3 py-2 text-sm rounded-lg transition-colors cursor-pointer ${
                isActive
                  ? "bg-secondary/15 text-secondary font-semibold"
                  : "text-gray-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span>{item.label}</span>
              {isActive && <FiCheck className="w-4 h-4 text-secondary" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
