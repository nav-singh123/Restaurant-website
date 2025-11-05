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
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-8">Our Dishes</h2>

      {/* Dishes grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 justify-items-center">
        <DishesCard img={img1} title="Dal Ba Dosati Churma" price="100" />
        <DishesCard img={img2} title="Masala Dosa" price="120" />
        <DishesCard img={img3} title="Pasta" price="70" />
        <DishesCard img={img4} title="Chole Masala" price="150" />
        <DishesCard img={img5} title="Kadhi Pakora" price="200" />
        <DishesCard img={img6} title="Dal Makhani" price="100" />
      </div>
    </div>
  );
};

export default Dishes;
