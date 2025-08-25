import React from 'react'
import message from "../assets/images/message.png"
const Message = () => {
  return (
     <div className="bg-slate-200 min-h-screen flex  items-center justify-center px-4 py-10">
      <div className="bg-white rounded-2xl shadow-xl flex flex-rows md:flex-row  p-6 md:p-10  max-w-5xl w-full ">
        
        {/* Left: Founder Image */}
        <div className="flex items-center justify-start">
          <img
            src={message} 
            alt="Founder"
            className="rounded-lg object-cover"
          />
        </div>

        {/* Right: Message Content */}
        <div className="flex flex-col justify-center text-gray-800">
          <span className="text-sm text-green-600 font-medium mb-2">
            A message from our founder
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-purple-900  mb-4">
            Greenlight was created to fix the pitfalls I’ve seen over my 20 year career
          </h2>
          <p className="text-sm md:text-base mb-4">
            When I started this journey, I had one goal in mind: to simplify the process of building high-quality websites for businesses like yours. I’ve seen too many people overwhelmed by complicated tech, overblown costs, and endless delays—and I knew there had to be a better way.
          </p>
          <p className="text-sm md:text-base mb-4">
            At Green Light Digital, we believe every business deserves a professional online presence without the stress. That’s why we focus on speed, affordability, and transparency, delivering websites that not only look amazing but are ready to drive results.
          </p>
          <p className="font-medium mb-6">
            Thank you for trusting us with your vision. We’re excited to help you bring it to life!
          </p>
          <div className="mb-4">
            <p className="italic text-gray-700">Daniel Brown</p>
            <p className="text-sm text-gray-600">Founder & Director</p>
          </div>
          <button className="bg-purple-800 text-white px-6 py-2 rounded-full font-semibold hover:bg-purple-700 transition">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};


export default Message
