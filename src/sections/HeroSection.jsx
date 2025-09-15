import React, { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import HeroVideo from "../assets/Videos/CRM Hero-2.mp4";
import Businesschart from "../assets/Videos/Business chart.gif";
import Businesssuccess from "../assets/Videos/Business success.gif";
import Agent from "../assets/Images/agent.png";

const HeroSection = () => {
  const [visibleSection, setVisibleSection] = useState(1);

  useEffect(() => {
    let timers = [];

    // Show second section after 3 seconds
    timers.push(setTimeout(() => setVisibleSection(2), 5000));

    // Show third section after another 3 seconds
    timers.push(setTimeout(() => setVisibleSection(3), 10000));

    // Cleanup timers on unmount
    return () => timers.forEach((t) => clearTimeout(t));
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center overflow-hidden mt-32">
      <div
        className="absolute inset-0 bg-cover bg-no-repeat opacity-50"
        style={{ backgroundImage: "url('/assets/hero-section-dot-image.png')" }}
      ></div>

      <div className="relative w-full max-w-7xl mx-auto px-4 md:px-8">
        {/* Section 1 */}
        {visibleSection === 1 && (
          <div className="flex flex-col lg:flex-row lg:items-center lg:gap-12 xl:gap-16 lg:h-[70vh] ">
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left lg:flex-1 animate-left">
              <h1 className="text-[35px]/12 md:text-[54px]/16 font-semibold max-w-3xl mt-4">
                Still running manual CRM ops?
              </h1>
              <h1 className="text-[35px]/12 md:text-[54px]/16 font-semibold max-w-3xl mt-4 bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                Guesswork, scattered data, long hours.
              </h1>
            </div>
            <div className="flex justify-center lg:flex-1 mt-10 lg:mt-0 animate-right">
              <img
                src={Businesschart}
                alt="Business chart"
                className="w-full max-w-xl lg:max-w-full mx-auto rounded-lg"
              />
            </div>
          </div>
        )}

        {/* Section 2 */}
        {visibleSection === 2 && (
          <div className="flex flex-col lg:flex-row lg:items-center lg:gap-12 xl:gap-16 lg:h-[70vh]">
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left lg:flex-1 animate-left ">
              <h1 className="text-[35px]/12 md:text-[54px]/16 font-semibold max-w-3xl mt-4">
                Meet{" "}
                <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                  DATAGET'S Agentic AI
                </span>
              </h1>
              <h1 className="text-[30px]/12 md:text-[40px]/16 font-medium max-w-3xl mt-4">
                automates everything{" "}
                <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                  campaigns, channels, conversion
                </span>{" "}
                —so you scale with confidence.
              </h1>
            </div>
            <div className="flex justify-center lg:flex-1 mt-16 lg:mt-0 animate-right">
              <img
                src={Businesssuccess}
                alt="Agent"
                className="w-full max-w-xl lg:max-w-full mx-auto rounded-lg animate-pulse"
              />
            </div>
          </div>
        )}

        {/* Section 3 */}
        {visibleSection === 3 && (
          <div className="flex flex-col lg:flex-row lg:items-center lg:gap-12 xl:gap-16">
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left lg:flex-1 animate-left">
              <p className="flex items-center gap-2 rounded-full px-3 py-1.5 text-indigo-600 bg-indigo-50">
                Autonomous Marketing
              </p>
              <h1 className="text-[35px]/12 md:text-[54px]/16 font-semibold max-w-3xl mt-4">
                New world of <br />
                <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent md:text-[50px]/16 lg:text-[46px]/14 xl:text-[50px]/16">
                  Autonomous CRM Marketing <br />
                </span>{" "}
                Powered by Agentic AI
              </h1>
              <p className="text-base md:text-lg font-light text-slate-600 max-w-lg lg:max-w-xl mt-5">
                DATAGETS' agentic-AI plans, personalizes, and executes
                multichannel CRM campaigns— so that you convert more, learn
                faster, and prove lift in weeks.
              </p>
              <div className="flex flex-col md:flex-row items-center gap-4 mt-6">
                <button className="bg-indigo-600 hover:bg-indigo-700 transition px-8 py-3 rounded-md text-white w-full md:w-auto">
                  Request a Demo
                </button>
                <button className="hover:bg-indigo-600 hover:text-white flex items-center justify-center gap-2 border border-indigo-400 px-5 py-3 rounded-md text-indigo-600 w-full md:w-auto">
                  Need a customized Plan
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
            <div className="flex justify-center lg:flex-1 mt-16 lg:mt-0 animate-right">
              <video
                src={HeroVideo}
                autoPlay
                loop
                muted
                playsInline
                className="w-full max-w-xl lg:max-w-full mx-auto rounded-lg"
                width={1000}
                height={500}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HeroSection;
