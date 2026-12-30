import { createSlice } from "@reduxjs/toolkit";
import { LANGUAGE } from "../../constant";

const NavBarSlice = createSlice({
  name: "navBar",
  initialState: {
    isLanguageOpen: false,
    isProfileOpen: false,
    isRoleOpen: false,
    currentLanguage: LANGUAGE.EN,
  },
  reducers: {
    setLanguageOpen: (state, action) => {
      state.isLanguageOpen = action.payload;
    },
    setProfileOpen: (state, action) => {
      state.isProfileOpen = action.payload;
    },
    setRoleOpen: (state, action) => {
      state.isRoleOpen = action.payload;
    },
    setCurrentLanguage: (state, action) => {
      state.currentLanguage = action.payload;
    },
  },
});

export const {
  setLanguageOpen,
  setProfileOpen,
  setRoleOpen,
  setCurrentLanguage,
} = NavBarSlice.actions;

export default NavBarSlice.reducer;
