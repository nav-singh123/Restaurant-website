
import React, { useState, useEffect } from "react";

const Review = () => {
  const [reviews, setReviews] = useState([]);
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  // Default reviews
  const defaultReviews = [
    { name: " Jay", text: "The food was delicious and freshly served!" },
    { name: " patrick", text: "Loved the ambience and friendly staff." },
    { name: "vicky", text: "UrbanPlate never disappoints! Highly recommended." },
  ];

  // Load user reviews from localStorage
  useEffect(() => {
    const storedReviews = JSON.parse(localStorage.getItem("userReviews")) || [];
    setReviews(storedReviews);
  }, []);

  // Handle new review submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !text.trim()) {
      alert("Please enter your name and review.");
      return;
    }

    const newReview = { name, text };
    const updatedReviews = [...reviews, newReview];

    setReviews(updatedReviews);
    localStorage.setItem("userReviews", JSON.stringify(updatedReviews));

    setName("");
    setText("");
    alert("Thank you for your feedback!");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center md:px-32 px-5 bg-black text-white">
      <h1 className="text-4xl font-semibold text-center lg:pt-16 pt-24 pb-10">
        Customer Reviews
      </h1>

      {/* Default Reviews */}
      <div className="flex flex-col gap-5 w-full max-w-2xl mb-10">
        {defaultReviews.map((r, i) => (
          <div
            key={i}
            className="bg-gray-900 p-5 rounded-lg shadow-md border border-gray-700"
          >
            <p className="text-lg font-semibold">{r.name}</p>
            <p className="text-gray-300 mt-2">{r.text}</p>
          </div>
        ))}
      </div>

      {/* User Submitted Reviews */}
      {reviews.length > 0 && (
        <div className="w-full max-w-2xl mb-10">
          <h2 className="text-2xl font-semibold mb-4 text-center">User Feedback</h2>
          <div className="flex flex-col gap-4">
            {reviews.map((r, index) => (
              <div
                key={index}
                className="bg-gray-900 p-5 rounded-lg shadow-md border border-gray-700"
              >
                <p className="text-lg font-semibold">{r.name}</p>
                <p className="text-gray-300 mt-2">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Review Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-gray-900 p-6 rounded-lg shadow-md w-full max-w-md mb-20"
      >
        <h2 className="text-2xl font-semibold mb-4 text-center">Leave a Review</h2>

        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 mb-4 rounded bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <textarea
          placeholder="Write your review..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full p-2 mb-4 rounded bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 h-24 resize-none"
        ></textarea>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-2 rounded font-semibold"
        >
          Submit Review
        </button>
      </form>
    </div>
  );
};

export default Review;
