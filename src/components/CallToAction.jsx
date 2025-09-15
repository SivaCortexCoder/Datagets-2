import { ArrowRight } from 'lucide-react'
import React from 'react'
import useScrollAnimation from '../hooks/useScrollAnimation';

const CallToAction = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section className="relative w-full bg-gray-50 overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-no-repeat opacity-50"
        style={{ backgroundImage: "url('/assets/hero-section-dot-image.png')" }}
      ></div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 py-16 flex flex-col items-center md:items-start text-center md:text-left">
        
        {/* Title */}
        <h1
          ref={ref}
          className={`text-3xl text-center sm:text-4xl md:text-[46px] md:leading-[60px] font-semibold text-slate-900 
            ${isVisible && 'animate-down'}`}
        >
          Give us a shout.{" "}
          <span className="text-violet-600">
            Watch autonomous CRM marketing deliver KPI lift for you
          </span>
        </h1>

        {/* Buttons */}
        <div className="mt-8 flex mx-auto flex-col md:flex-row gap-4">
          <button
            ref={ref}
            className={`px-8 md:px-12 py-3 text-white bg-indigo-600 hover:bg-indigo-700 transition-all rounded-full text-sm md:text-base
              ${isVisible && 'animate-left'}`}
          >
            Request Demo
          </button>

          <button
            ref={ref}
            className={`px-8 md:px-12 py-3 text-indigo-600 border border-indigo-600 flex items-center gap-2 hover:bg-indigo-700 hover:text-white transition-all rounded-full text-sm md:text-base
              ${isVisible && 'animate-right'}`}
          >
            Need a Customized Plan
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
