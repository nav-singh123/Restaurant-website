import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center items-center bg-black text-white px-6 lg:px-32 py-16"
    >
      <div className="max-w-4xl text-center space-y-6">
        <h2 className="text-4xl font-bold text-yellow-400 mb-4">
          About UrbanPlate
        </h2>

        <p className="text-lg leading-relaxed text-gray-200">
          At <span className="font-semibold text-white">UrbanPlate</span>, we
          believe that great food starts with great ingredients. Our mission is
          to bring you{" "}
          <span className="font-semibold text-yellow-400">
            fresh, wholesome, and flavorful meals
          </span>{" "}
          crafted with care and creativity. From farm-fresh produce to
          hand-picked spices, every plate we serve celebrates the art of good
          eating.
        </p>

        <p className="text-lg leading-relaxed text-gray-200">
          Whether you’re craving a quick bite, a hearty meal, or something sweet
          to brighten your day,{" "}
          <span className="font-semibold text-yellow-400">UrbanPlate</span>{" "}
          offers a diverse menu inspired by both{" "}
          <span className="italic text-gray-300">
            local favorites and global cuisines
          </span>
          .
        </p>

        <p className="text-lg leading-relaxed text-gray-200">
          We’re not just a restaurant — we’re a place where friends gather,
          families connect, and every guest feels at home. Our cozy ambiance,
          friendly service, and mouth-watering dishes make every visit a
          memorable dining experience.
        </p>

        <p className="text-lg font-medium italic text-yellow-300">
          “Eat Well. Feel Everything.” — Welcome to UrbanPlate.
        </p>
      </div>
    </section>
  );
};

export default About;
