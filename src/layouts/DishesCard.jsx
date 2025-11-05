import React, { useState } from "react";
import { BsStarFill, BsStarHalf } from "react-icons/bs";
import Button from "./Button";

const DishesCard = (props) => {
  // State for quantity, date, time
  const [quantity, setQuantity] = useState(1);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleBuyNow = () => {
    if (!date || !time) {
      alert("Please select date and time!");
      return;
    }

    const booking = {
      title: props.title,
      price: props.price,
      img: props.img,
      quantity,
      date,
      time,
    };

    const saved = JSON.parse(localStorage.getItem("bookings")) || [];
    saved.push(booking);
    localStorage.setItem("bookings", JSON.stringify(saved));

    alert("Dish booked successfully!");
  };

  return (
    <div className="w-[300px] h-[450px] p-5 shadow-lg rounded-lg flex flex-col justify-between">
      <img
        className="rounded-xl w-full h-[180px] object-cover"
        src={props.img}
        alt={props.title}
      />
      <div className="space-y-2 text-center">
        <h3 className="font-semibold text-xl">{props.title}</h3>
        <div className="flex justify-center gap-1">
          <BsStarFill className="text-yellow-500" />
          <BsStarFill className="text-yellow-500" />
          <BsStarFill className="text-yellow-500" />
          <BsStarFill className="text-yellow-500" />
          <BsStarHalf className="text-yellow-500" />
        </div>

        <div>
          <p>Quantity:</p>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="border px-2 py-1 rounded w-20"
          />
        </div>

        <div>
          <p>Date:</p>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border px-2 py-1 rounded"
          />
        </div>

        <div>
          <p>Time:</p>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="border px-2 py-1 rounded"
          />
        </div>

        <div className="flex justify-center items-center gap-4 mt-2">
          <h3 className="font-semibold text-lg">₹{props.price}</h3>
          <Button title="Buy Now" onClick={handleBuyNow} />
        </div>
      </div>
    </div>
  );
};

export default DishesCard;
