import React, { useState, useEffect } from "react";

const CustomerBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [selected, setSelected] = useState({});

  useEffect(() => {
    const savedBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(savedBookings);
  }, []);

  const toggleSelect = (index) => {
    setSelected((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const deleteSelected = () => {
    if (!window.confirm("Are you sure you want to delete selected bookings?")) return;

    // Separate selected and remaining bookings
    const remaining = [];
    const toArchive = [];

    bookings.forEach((b, i) => {
      if (selected[i]) {
        toArchive.push(b);
      } else {
        remaining.push(b);
      }
    });

    // Save archived bookings
    const archived = JSON.parse(localStorage.getItem("archivedBookings")) || [];
    localStorage.setItem("archivedBookings", JSON.stringify([...archived, ...toArchive]));

    // Save remaining bookings
    setBookings(remaining);
    localStorage.setItem("bookings", JSON.stringify(remaining));

    setSelected({});
    alert("Selected bookings deleted and archived!");
  };

  
  return (
    <div>
    
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-2 px-4 border">Select</th>
              <th className="py-2 px-4 border">Dish</th>
              <th className="py-2 px-4 border">Quantity</th>
              <th className="py-2 px-4 border">Date</th>
              <th className="py-2 px-4 border">Time</th>
              <th className="py-2 px-4 border">Price</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b, index) => (
              <tr key={index} className="text-center">
                <td className="py-2 px-4 border">
                  <input
                    type="checkbox"
                    checked={!!selected[index]}
                    onChange={() => toggleSelect(index)}
                  />
                </td>
                <td className="py-2 px-4 border">{b.title}</td>
                <td className="py-2 px-4 border">{b.quantity}</td>
                <td className="py-2 px-4 border">{b.date}</td>
                <td className="py-2 px-4 border">{b.time}</td>
                <td className="py-2 px-4 border">₹{b.price * b.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomerBookings;
