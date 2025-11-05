import React from "react";
import { BsFacebook } from "react-icons/bs";
import { RiTwitterXFill } from "react-icons/ri";
import { BsInstagram } from "react-icons/bs";

const Footer = () => {
  return (
    <footer className="bg-black text-white rounded-t-3xl mt-8 md:mt-0">
      <div className="flex flex-col md:flex-row justify-between p-8 md:px-32 px-5">
        
        <div className="w-full md:w-1/4">
          <h1 className="font-semibold text-xl pb-4">Urban Plate</h1>
          <p className="text-sm">
            Indulge in a symphony of flavors, where each plate is a canvas for
            culinary excellence.
          </p>
        </div>

        <div>
          <h1 className="font-medium text-xl pb-4 pt-5 md:pt-0">Links</h1>
          <nav className="flex flex-col gap-2">
            <a className="hover:text-brightColor transition-all" href="#dishes">Dishes</a>
            <a className="hover:text-brightColor transition-all" href="#about">About</a>
            <a className="hover:text-brightColor transition-all" href="#menu">Menu</a>
            <a className="hover:text-brightColor transition-all" href="#review">Reviews</a>
          </nav>
        </div>

        <div>
          <h1 className="font-medium text-xl pb-4 pt-5 md:pt-0">Menu</h1>
          <nav className="flex flex-col gap-2">
            <a className="hover:text-brightColor transition-all" href="#dishes">Our Dishes</a>
            <a className="hover:text-brightColor transition-all" href="#menu">Premium Menu</a>
          </nav>
        </div>

        
        <div>
          <h1 className="font-medium text-xl pb-4 pt-5 md:pt-0">Contact Us</h1>
          <nav className="flex flex-col gap-2">
            <a className="hover:text-brightColor transition-all" href="mailto:FoodieWeb@email.com">
              urbanPlate@email.com
            </a>
            <a className="hover:text-brightColor transition-all" href="tel:+64958248966">
              +64 958 248 966
            </a>
            <div className="flex gap-4 pt-1">
              <a href="#"><BsFacebook className="text-lg hover:text-brightColor" /></a>
              <a href="#"><RiTwitterXFill className="text-lg hover:text-brightColor" /></a>
              <a href="#"><BsInstagram className="text-lg hover:text-brightColor" /></a>
            </div>
          </nav>
        </div>
      </div>

      <p className="text-center py-4 text-sm border-t border-white/10">
        © {new Date().getFullYear()} Developed by 
        <span className="text-brightColor"> Navdeep</span> | All rights reserved
      </p>
    </footer>
  );
};

export default Footer;
