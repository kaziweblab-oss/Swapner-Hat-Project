import { RxDividerVertical } from "react-icons/rx";

export const ErrorPage = () => {
  return (
    <section className="flex justify-center items-center h-screen">
      <h2 className="flex flex-col sm:flex-row gap-2 items-center text-secondary text-2xl ">
        <strong>404</strong>
        <span className="hidden text-3xl h-full sm:flex items-center">
          <RxDividerVertical />
        </span>
        <span>This page could not be found.</span>
      </h2>
    </section>
  );
};
