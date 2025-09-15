import React from "react";
import crm from "../assets/Images/crm.jpg";
import crm2 from "../assets/Images/crm_2.jpg";
import Title from "../components/Title";
import useScrollAnimation from "../hooks/useScrollAnimation";

const BannerSection = () => {
    const [ref, isVisible] = useScrollAnimation();

  return (
    <section ref={ref} className="max-w-7xl mx-auto text-center my-20 p-4">
      <Title
        text="DATAGETS Marketing Intelligence Platform"
        subtext="powered by Agentic-AI"
      />

      {/* <div className="grid md:grid-cols-2 gap-5 mt-10">
        <div className={`relative flex flex-col items-center justify-center max-w-5xl w-full text-center rounded-2xl py-20 px-10 md:py-24 overflow-hidden group
          ${isVisible && 'animate-left'}`}>
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
            style={{ backgroundImage: `url(${crm})` }}
          ></div>
          <div className="absolute inset-0 bg-black/60 rounded-2xl"></div>
          <div className="relative z-10">
            <h1 className="text-2xl md:text-3xl font-medium text-white max-w-2xl">
              Build robust core components - that powers the Autonomous CRM
              Marketing
            </h1>
            <div className="h-[3px] w-32 my-1 bg-gradient-to-l from-transparent to-white mx-auto"></div>
          </div>
        </div>

        <div className={`relative flex flex-col items-center justify-center max-w-5xl w-full text-center rounded-2xl py-20 px-10 md:py-24 overflow-hidden group
          ${isVisible && 'animate-right'}`}>
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
            style={{ backgroundImage: `url(${crm2})` }}
          ></div>
          <div className="absolute inset-0 bg-black/60 rounded-2xl"></div>
          <div className="relative z-10">
            <h1 className="text-2xl md:text-3xl font-medium text-white max-w-2xl">
              Run Optimized Campaigns with Always-On Multivariate Testing
              (driven by AI)
            </h1>
            <div className="h-[3px] w-32 my-1 bg-gradient-to-l from-transparent to-white mx-auto"></div>
          </div>
        </div>
      </div> */}

         <div className="flex flex-col md:flex-row items-stretch gap-6 mt-10 w-full">
             
                <div
                 
                  className="relative group flex-grow transition-all md:w-56 h-[250px] md:h-[400px] duration-500 hover:md:w-full rounded-lg overflow-hidden shadow-md"
                >
                  <img
                    className="h-full w-full object-cover object-center rounded-lg transition-transform duration-500 group-hover:scale-110"
                    src={crm}
                    alt="crm_png"
                  />
                  <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10 text-white bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <h1 className="text-xl md:text-3xl font-semibold"> Build robust core components - that powers the Autonomous CRM
              Marketing</h1>
                    
                  </div>
                </div>

                
                <div
                 
                  className="relative group flex-grow transition-all md:w-56 h-[250px] md:h-[400px] duration-500 hover:md:w-full rounded-lg overflow-hidden shadow-md"
                >
                  <img
                    className="h-full w-full object-cover object-center rounded-lg transition-transform duration-500 group-hover:scale-110"
                    src={crm2}
                    alt="crm_png"
                  />
                  <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10 text-white bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <h1 className="text-xl md:text-3xl font-semibold"> Run Optimized Campaigns with Always-On Multivariate Testing
              (driven by AI)</h1>
                    
                  </div>
                </div>

                
              
            </div>




    </section>
  );
};

export default BannerSection;
