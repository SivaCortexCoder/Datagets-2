import React, { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { coreComponets } from "../data/coreComponents";
import Title from "../components/Title";
import useScrollAnimation from "../hooks/useScrollAnimation";

const Core = () => {
    
    const [ref, isVisible] = useScrollAnimation();
  const [activeIndex, setActiveIndex] = useState(0);
  const totalSlides = coreComponets.length;

  // Auto-rotate
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, 6000);
    return () => clearInterval(interval);
  }, [totalSlides]);

  return (
    <section ref={ref} className="bg-gray-50" >
      <div className="max-w-7xl mx-auto py-16 px-4 lg:px-6 ">
      {/* Header */}
      <Title text='Core Components for' subtext='Autonomous CRM Marketing' />

      <div className="grid lg:grid-cols-2 gap-12 xl:gap-16 items-start">
        {/* Accordion */}
        <div className="order-2 lg:order-1 flex">
          <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden w-full flex flex-col">
            <div className="p-2 flex-1">
              {coreComponets.map((core, index) => (
                <div
                  key={core.id}
                  onClick={() => setActiveIndex(index)}
                  className={`rounded-xl cursor-pointer transition-all duration-300 ${
                    activeIndex === index 
                      ? "bg-gradient-to-r from-blue-50 to-indigo-50 shadow-sm" 
                      : ""
                  }`}
                >
                  <div className="px-5 py-2">
                    <div className="flex items-center justify-between">
                      <h3 className={`text-lg font-semibold transition-colors duration-300 ${
                        activeIndex === index 
                          ? "text-blue-900" 
                          : "text-slate-800"
                      }`}>
                        {core.Title}
                      </h3>
                      <div className={`p-2 rounded-full transition-all duration-300 ${
                        activeIndex === index 
                          ? "bg-blue-100 text-blue-600" 
                          : "text-slate-400 hover:bg-slate-100"
                      }`}>
                        <ChevronDown
                          size={20}
                          className={`transition-transform duration-500 ${
                            activeIndex === index ? "rotate-180" : ""
                          }`}
                        />
                      </div>
                    </div>

                    <div
                      className={`transition-all duration-500 ease-in-out ${
                        activeIndex === index
                          ? "opacity-100 max-h-64 mt-2"
                          : "opacity-0 max-h-0 overflow-hidden"
                      }`}
                    >
                      <ul className="space-y-2">
                        {core.points.map((point, i) => (
                          <li key={i} className="flex items-start">
                            <div className="w-2 h-2 bg-blue-900 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span className="text-slate-600 leading-relaxed">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Slider */}
        <div className="order-1 lg:order-2 flex">
          <div className="border border-slate-200 rounded-lg overflow-hidden w-full flex flex-col">
            {/* Image Container */}
            <div className="overflow-hidden flex-1 flex items-center justify-center bg-slate-50">
              <div
                className="flex transition-transform duration-500 ease-in-out w-full h-full"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              >
                {coreComponets.map((core, index) => (
                  <div key={core.id} className="w-full flex-shrink-0 flex items-center justify-center p-6">
                    <img
                      src={core.img}
                      className="max-w-full max-h-full object-contain"
                      alt={core.Title}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Dots Navigation */}
            <div className="p-4 bg-white">
              <div className="flex items-center justify-center space-x-2">
                {coreComponets.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      activeIndex === index ? "bg-slate-800" : "bg-slate-300 hover:bg-slate-400"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};

export default Core;