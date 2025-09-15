import React from "react";
import { Revenuedata } from "../data/RevenueData";
import useScrollAnimation from "../hooks/useScrollAnimation";

const CallToActiion2 = () => {
    const [ref, isVisible] = useScrollAnimation();
  return (
    <div className="relative w-full bg-gray-50  my-30 p-10">
        <div
        className="absolute inset-0 bg-cover bg-no-repeat opacity-30"
        style={{ backgroundImage: "url('/assets/hero-section-dot-image.png')" }}
      ></div>

      <div className="flex flex-col items-center md:flex-row gap-5 max-w-6xl mx-auto">
        <div ref={ref} className={`space-y-3 ${isVisible && 'animate-left'}`}>
          <h1 className="text-3xl md:text-[40px] md:leading-[60px] font-semibold mt-5 ">
            Give us a shout. We'll show you how much <span className="text-violet-600"> revenue</span> you're leaving on
            the table
          </h1>
          <p className="text-violet-600 text-lg">
            Our AI personalizes every visit. Let us prove it with your data —
            and show you measurable lift in just 2 weeks.
          </p>
          <div className="space-x-3">
          <button className="px-12 py-2.5 text-white bg-indigo-600 hover:bg-indigo-700 transition-all rounded-full text-sm md:text-base mt-4">
            Request a Demo
          </button>
           <button className="px-12 py-2.5 text-indigo-600 border border-indigo-600  hover:bg-indigo-700 hover:text-white transition-all rounded-full text-sm mt-4">
            See a 2-week lift plan
          </button>
          </div>
      
        </div>
        <div ref={ref} className={`bg-white rounded-3xl shadow-xl p-8 max-w-sm w-full ${isVisible && 'animate-right'}`}>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Projected ROI Snapshot
        </h2>
        <div>
          {Revenuedata.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center py-4 border-b border-gray-200 last:border-b-0
                         transition-all duration-300 ease-in-out hover:bg-gray-50 hover:scale-105 hover:shadow-sm rounded-lg px-2 cursor-pointer"
            >
              <span className="text-gray-700 font-medium">{item.label}</span>
              <span className={`font-bold ${item.color}`}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
};

export default CallToActiion2;
