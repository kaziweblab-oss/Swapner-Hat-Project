import { BrowserRouter, Route, Routes } from "react-router";
import { PublicLayout } from "../layout/public/public.layout";
import { HomePage } from "../pages/public/home.page";
import { ErrorPage } from "../utils/error.page";

export const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/*-----------------------
          Public Routes
         ------------------------*/}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
        </Route>

        {/*-----------------------
          404 Not Found Route
         ------------------------*/}
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </BrowserRouter>
  );
};
