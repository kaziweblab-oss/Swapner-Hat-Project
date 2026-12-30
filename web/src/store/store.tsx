import { configureStore } from "@reduxjs/toolkit";

/*--------------------
 Import Reducers Here
----------------------*/
import navBarReducer from "./slices/navBar.slice";
import roleReducer from "./slices/roleSlice";
import servicesReducer from "./slices/servicesSlice";

export const Store = configureStore({
  reducer: {
    navBar: navBarReducer,
    role: roleReducer,
    services: servicesReducer,
  },
});

export type RootState = ReturnType<typeof Store.getState>;
export type AppDispatch = typeof Store.dispatch;
