import { CgProfile } from "react-icons/cg";
import { useTranslation } from "react-i18next";
import icon from "../../assets/swapner-hat-banner.svg";
import { useDispatch } from "react-redux";
import { setProfileOpen } from "../../store/slices/navBar.slice";
import { SideBar } from "../component/sidebar";
import { LanguageDropdown } from "../component/langugeWindow";

export const Nav = () => {
  const { t } = useTranslation("common");
  const dispatch = useDispatch();

  return (
    <nav className="flex justify-between items-center px-4 py-3 md:px-8">
      {/*-------------
        Left Banner
       -------------*/}
      <div className="w-36 sm:w-44 md:w-52">
        <img src={icon} alt={t("navbar.logoAlt")} className="w-full h-auto" />
      </div>

      {/*----------
        Right Btns
       -----------*/}
      <div className="flex items-center gap-3 sm:gap-4">
        <LanguageDropdown />

        <button
          type="button"
          onClick={() => dispatch(setProfileOpen(true))}
          aria-label={t("navbar.openProfileMenu")}
          className="p-1.5 rounded-full text-white hover:text-secondary hover:bg-white/5 transition-colors cursor-pointer"
        >
          <CgProfile className="text-2xl md:text-3xl" />
        </button>
      </div>

      {/*-------------
        Right Sidebar
       -------------*/}
      <SideBar />
    </nav>
  );
};
