import { Router } from "./routes/routes";

export const App = () => {
  return (
    <section className="bg-primary text-white min-h-screen min-w-screen p-4 ">
      <Router />
    </section>
  );
};
