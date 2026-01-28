import { Link } from "react-router-dom";
const NotFoundPage = () => {
  return (
    <div className="max-w-6xl m-auto py-5 grid place-items-center mt-[5rem] ">
      <div className="shadow-2xl rounded border border-gray-100 p-5 ">
        <h1 className="text-3xl text-center">Page not found</h1>
        <p className="text-center py-5">
          Oops, the page you clicked on was not found!
        </p>

        <Link to={"/"} className="bg-orange-500 text-white px-5 py-2 w-full grid place-items-center rounded  ">
          Return home
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
