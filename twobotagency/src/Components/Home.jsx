import React from "react";
import image1 from "../assets/image 1.avif";
import Counter from "./counter";

const Home = () => {
  return (
    <section className="min-h-screen flex items-center bg-gradient-to-br from-blue-50 via-white to-purple-50 px-6 lg:px-20 py-16">
      
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT CONTENT */}
          <div>
            {/* HEADING */}
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight text-gray-800">
              Automate Your Business <br />
              With{" "}
              <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                AI Solutions
              </span>
            </h1>

            {/* VALUE TEXT */}
            <p className="mt-6 text-gray-600 text-lg max-w-xl">
              We build custom AI automation systems that reduce manual work,
              increase leads, and help your business operate 24/7 without
              hiring more staff.
            </p>

            {/* BUTTONS */}
            <div className="mt-8 flex flex-wrap gap-4">
              <button className="btn text-white border-none bg-gradient-to-r from-blue-500 to-purple-600 px-6 hover:scale-105 transition">
                Book Free AI Consultation
              </button>

              <button className="btn btn-outline border-purple-500 text-purple-600 px-6 hover:scale-105 transition">
                View Services
              </button>
            </div>

            {/* TRUST LINE */}
            <p className="mt-3 text-sm text-gray-500">
              ✔ Free strategy call • No commitment • 30-minute session
            </p>

            {/* BENEFITS */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">

              <div className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-3">
                <span className="text-2xl">⚡</span>
                <p className="text-sm text-black font-medium">Fast Deployment</p>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-3">
                <span className="text-2xl">🤖</span>
                <p className="text-sm font-medium text-black">Custom AI Agents</p>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-3">
                <span className="text-2xl">📈</span>
                <p className="text-sm font-medium text-black">ROI Focused Automation</p>
              </div>

            </div>

            {/* SOCIAL PROOF */}
            <div className="mt-10">
              <p className="text-sm text-gray-500 mb-3">
                Trusted technologies we work with
              </p>

              <div className="flex flex-wrap gap-6 opacity-70 text-sm font-semibold text-gray-600">
                <span>OpenAI</span>
                <span>Google Cloud</span>
                <span>Zapier</span>
                <span>Meta Ads</span>
                <span>HubSpot</span>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center relative">
            <div className="absolute -z-10 w-72 h-72 bg-purple-300 blur-3xl opacity-30 rounded-full"></div>

            <img
              src={image1}
              alt="AI Automation"
              className="w-full max-w-md rounded-2xl shadow-2xl hover:scale-105 transition duration-500"
            />
          </div>
        </div>

        {/* METRICS BAR */}
<div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">

  <div>
    <h3 className="text-3xl font-bold text-gray-800">
      <Counter end={120} suffix="+" />
    </h3>
    <p className="text-gray-500 text-sm">Automations Built</p>
  </div>

  <div>
    <h3 className="text-3xl font-bold text-gray-800">
      <Counter end={5} suffix="x" />
    </h3>
    <p className="text-gray-500 text-sm">Lead Conversion</p>
  </div>

  <div>
    <h3 className="text-3xl font-bold text-gray-800">
      24/7
    </h3>
    <p className="text-gray-500 text-sm">AI Operations</p>
  </div>

  <div>
    <h3 className="text-3xl font-bold text-gray-800">
      <Counter end={500} suffix="+" />
    </h3>
    <p className="text-gray-500 text-sm">Hours Saved Monthly</p>
  </div>

</div>

      </div>
    </section>
  );
};

export default Home;