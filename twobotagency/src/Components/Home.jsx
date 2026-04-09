import React from "react";
import image1 from "../assets/image 1.avif"

const Home = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 px-6 lg:px-20">
      
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        
        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
            Automate Your Business <br />
            With <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">AI Solutions</span>
          </h1>

          <p className="mt-6 text-gray-600 text-lg">
            We help businesses grow faster using AI automation — from chatbots 
            to lead generation and workflow automation.
          </p>

          {/* BUTTONS */}
          <div className="mt-8 flex gap-4">
            <button className="btn text-white border-none bg-gradient-to-r from-blue-500 to-purple-600 px-6 hover:scale-105 transition">
              Get Started
            </button>

            <button className="btn btn-outline px-6 hover:scale-105 transition">
              View Services
            </button>
          </div>

          {/* TRUST BADGE */}
          <p className="mt-6 text-sm text-gray-500">
            🚀 Trusted by startups & agencies worldwide
          </p>
        </div>

        {/* RIGHT IMAGE / ILLUSTRATION */}
        <div className="flex justify-center">
          <img
            src={image1}
            alt="AI Automation"
            className="w-full max-w-md rounded-xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default Home;