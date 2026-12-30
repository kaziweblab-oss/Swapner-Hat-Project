import { Outlet } from "react-router";
import { Nav } from "./nav";
import { Footer } from "./footer";

export const PublicLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-primary text-white">
      {/*-----------------------
        Top Navigation Bar
       ------------------------*/}
      <Nav />

      {/*-----------------------
        Main Page Content
       ------------------------*/}
      <main className="flex-1">
        <Outlet />
      </main>

      {/*-----------------------
        Bottom Footer
       ------------------------*/}
      <Footer />
    </div>
  );
};
