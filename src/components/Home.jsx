import React from "react";
import Button from "../layouts/Button";

const Home = () => {
  return (
    <div
      className="min-h-screen flex flex-row justify-between items-center lg:px-32 px-5 bg-cover bg-no-repeat"
      style={{ backgroundImage: "url('/images/hero.jpg')" }}
    >
      <div className="w-full lg:w-2/3 space-y-5">
        <h1 className="text-white font-semibold text-6xl drop-shadow-lg">
          "Eat Well. Feel Everything."
        </h1>
        <p className="text-white drop-shadow-md">
          “Serving Fresh Flavors, Every Day.”
        </p>
        <div className="lg:pl-44">
        </div>
      </div>
    </div>
  );
};

export default Home;
