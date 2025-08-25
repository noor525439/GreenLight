import React from 'react'
import section from "../assets/images/section.png"
const Section = () => {
  return (
    <section className="flex flex-row  items-center justify-between px-6 py-16 bg-green-500 ">

      {/* Left Content */}
      <div className="bg-white rounded-2xl p-10 max-w-xl  text-center lg:text-left">
        <h2 className="text-3xl md:text-4xl font-bold text-[#1C0F41] mb-4">
          We’re all about <br />
          <span className="text-[#1C0F41]">simplicity, speed</span><br />
          and results
        </h2>
        <p className="text-[#333] text-sm mb-6">
          Our unique approach combines pre-designed templates with customization
          options to match your brand’s unique identity. This means you get a
          beautifully designed, fully responsive, and optimized website faster
          than ever, with the confidence that everything is crafted with
          intention and expertise.
        </p>
        <p className="text-[#333] text-sm md:text-base mb-6">
          We’re not just building websites; we’re powering up your online
          presence so you can focus on what you do best.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center lg:justify-start   ">
          <button className="bg-[#1C0F41] text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-[#322e62] transition">
            Find Out More
          </button>
          <button className="bg-[#D4F5E8] border border-[#1C0F41] text-[#1C0F41] px-6 py-2 rounded-full text-sm font-medium hover:bg-[#b2e8d5] transition top-6">
            Talk To Us
          </button>
        </div>
      </div>

        <div className="h-full w-full mt-10 lg:mt-0 lg:ml-10">
        <img
          src={section}
          alt="Person using laptop"
          className="rounded-lg shadow-lg "
        />
      </div>

    </section>
  );
};


export default Section
