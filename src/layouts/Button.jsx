const Button = ({ title, onClick }) => {
  return (
    <button
      onClick={onClick}   // This makes the button "clickable"
      className="bg-black text-white px-4 py-2 rounded"
    >
      {title}
    </button>
  );
};

export default Button;
