import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import type { RootState } from "../../store/store";
import { setProfileOpen } from "../../store/slices/navBar.slice";
import { RxCross1 } from "react-icons/rx";
import { ROLE } from "../../constant";

export const SideBar = () => {
  const { t } = useTranslation("common");
  const { isProfileOpen } = useSelector((state: RootState) => state.navBar);
  const { role } = useSelector((state: RootState) => state.role);

  const dispatch = useDispatch();

  const closeSidebar = () => dispatch(setProfileOpen(false));

  return (
    <>
      {/*---------------
        Backdrop Filter
       ----------------*/}
      <div
        onClick={closeSidebar}
        className={`fixed inset-0 bg-black/60 backdrop-blur-xs z-40 transition-opacity duration-500 ${
          isProfileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/*-------------------
        Main Right Slide Bar
       --------------------*/}
      <aside
        className={`fixed top-0 right-0 h-screen w-72 sm:w-80 bg-primary text-white z-50 p-6 shadow-2xl 
        transition-all duration-700 ease-in-out border-l border-secondary/20 rounded-l-2xl flex flex-col justify-between
        ${isProfileOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0 pointer-events-none"}`}
      >
        <div>
          {/*------
           Header
          -------*/}
          <div className="flex justify-between items-center border-b border-white/15 pb-4">
            <h2 className="text-xl font-bold text-secondary">
              {t("sidebar.menuTitle")}
            </h2>

            <button
              type="button"
              onClick={closeSidebar}
              aria-label={t("sidebar.closeMenu")}
              className="p-1.5 rounded-full text-gray-300 hover:text-red-500 hover:bg-white/5 transition-colors cursor-pointer"
            >
              <RxCross1 className="text-xl" />
            </button>
          </div>

          {/*-----------
            Login Button
           ------------*/}
          {role === ROLE.GUEST && (
            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                className="w-full py-2.5 px-4 bg-secondary text-primary font-bold text-base rounded-full hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              >
                {t("sidebar.loginSignupBtn")}
              </button>
            </div>
          )}
        </div>

        {/*-------------
          Window Footer
         --------------*/}
        <div className="border-t border-white/10 pt-4 text-center text-xs text-gray-500">
          {t("sidebar.brandName")}
        </div>
      </aside>
    </>
  );
};
