

import React from 'react'
import hero from "../assets/images/hero.png"

const Navbar = () => {
  return (
   
      

    <div className=" bg-blue-950 min-h-screen text-white font-sans">
      {/* Top Bar */}
      <div className="flex items-left px-6 py-4 text-sm ">
        <div className="text-white">info@greenlight-digital.co.uk | 01234 567 890</div>
  
      </div>

      {/* Navbar */}
      <div className="flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-bold text-white">Greenlight <span className="block text-sm font-light">DIGITAL</span></h1>
        <div className="flex justify-around gap-6 text-white items-center ">
          <h4>    Our Websites -</h4>
          <h4>  About Us  -</h4>
          <h4>   Reviews  -</h4>
          <button className="bg-black text-primary px-4 py-2 rounded font-semibold">Talk To Us</button>
        </div>
      </div>

      {/* Main Hero Section */}
      <div className="flex flex-row  items-center justify-between px-6 md:px-20 py-12 gap-10">
        {/* Text Content */}
        <div className="max-w-lg">
          <h2 className="text-5xl font-extrabold  mb-4 text-white">Ready To Go</h2>
          <p className="text-green-300 text-xl font-semibold mb-4">Smart and efficient websites</p>
          <p className="text-gray-200 mb-6">
            We specialize in building high-quality, template-based websites that save you time, energy, and money without sacrificing design or functionality.
          </p>
          <p className="text-white font-bold mb-6">
            Talk to us and we’ll get you up and running!
          </p>
          <div className="flex gap-4">
            <button className="bg-green-300 text-primary px-5 py-2 rounded font-semibold">Our Websites</button>
            <button className="border border-green-300 text-green-300 px-5 py-2 rounded font-semibold">Talk To Us</button>
          </div>
        </div>

        {/* Image */}
        <div className="relative">
          <div className="rounded-full border-8 border-green-300 w-72 h-72 ">
            <img src={hero} alt="Phone in hand" className="h-60 object-contain" />
          </div>
        </div>
      </div>
    </div>
  );
};
    


export default Navbar;
