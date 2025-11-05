import React from "react";
import img1 from "../assets/img/img1.jpg";
import img2 from "../assets/img/img2.jpg";
import img3 from "../assets/img/img3.jpg";
import img4 from "../assets/img/img4.jpg";
import img5 from "../assets/img/img5.jpg";
import img6 from "../assets/img/img6.jpg";
import DishesCard from "../layouts/DishesCard";

const Dishes = () => {
  return (
    <section
      id="dishes"
      className="min-h-screen bg-black text-white flex flex-col justify-center items-center py-16 px-6 lg:px-32"
    >
      <div className="max-w-6xl w-full text-center">
        <h2 className="text-4xl font-bold text-yellow-400 mb-10">
           Dishes
        </h2>

        {/* Dishes grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 justify-items-center">
          <DishesCard img={img1} title="Dal Baati Churma" price="₹100" />
          <DishesCard img={img2} title="Masala Dosa" price="₹120" />
          <DishesCard img={img3} title="Creamy Pasta" price="₹70" />
          <DishesCard img={img4} title="Chole Masala" price="₹150" />
          <DishesCard img={img5} title="Kadhi Pakora" price="₹200" />
          <DishesCard img={img6} title="Dal Makhani" price="₹100" />
        </div>
      </div>
    </section>
  );
};

export default Dishes;
