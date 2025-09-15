import React, { useState, useEffect, useRef } from "react";
import Title2 from "../components/Title2";
import { ExperienceData } from "../data/ExperienceData";
import useScrollAnimation from "../hooks/useScrollAnimation";
import { Sparkles } from "lucide-react";

const Experience = () => {
  const [active, setActive] = useState(ExperienceData[0]); // current active object
  const intervalRef = useRef(null);
  const [ref, isVisible] = useScrollAnimation();

  // Handle manual click
  const handleClick = (item) => setActive(item);

  // Auto-rotate logic
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActive((prev) => {
        const currentIndex = ExperienceData.findIndex((d) => d.id === prev.id);
        const nextIndex = (currentIndex + 1) % ExperienceData.length;
        return ExperienceData[nextIndex];
      });
    }, 5000);

    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <section className="py-16 md:py-10 my-20 bg-gray-50 text-gray-800">
      <Title2
        text="Make Every Visitor "
        subtext="Experience Count"
        desc="While they're still on your site — the prime moment to convert."
      />

      <p className="text-center font-normal md:text-lg mb-2 md:mb-6 lg:mb-10 text-gray-600 leading-relaxed p-4">
        DATAGETS analyzes behavior the moment users land — page views, scroll
        depth, <br className="hidden sm:inline" /> cart actions — and instantly serves the most relevant experience.
      </p>

      <div className="max-w-[90%] mx-auto px-4 md:px-6">

        <div className="md:grid lg:grid-cols-2 gap-10 lg:gap-16 hidden">
          {/* Left Side: Interactive List */}
          <div className="space-y-6">
            {ExperienceData.map((item) => (
              <div
                key={item.id}
                onClick={() => handleClick(item)}
                className={`
                  relative p-6 border border-gray-100 rounded-md cursor-pointer transition-all duration-300 shadow-xs
                  before:absolute before:left-0 before:top-0 before:h-full before:w-1 before:transition-all before:duration-300
                  ${active.id === item.id
                    ? "bg-blue-50 before:bg-indigo-600"
                    : "bg-white hover:bg-gray-100 before:bg-transparent"}
                `}
              >
                <h3 className="font-semibold text-xl text-blue-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.desc}</p>
                <ul className="flex justify-between mt-3">
                  {item.features.map((feature,i)=>(
                    <li className="text-blue-900 flex items-center gap-2" key={i}><Sparkles size={15}/>{feature}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right Side: Animated Image */}
          <div className="relative overflow-hidden h-full p-5 rounded-xl shadow-md fade-in-up">
            <img
              src={active.img}
              alt="Personalized Experience"
              className="w-full  rounded-xl shadow"
            />
          </div>
          
        </div>

        <div ref={ref} className="space-y-5 md:hidden">
          {
            ExperienceData.map((item)=>(
              <div  className={`p-4 bg-white rounded-lg mx-auto shadow max-w-[100vh] space-y-3
              ${isVisible && item.id%2 !=0 ? 'animate-left' :'animate-right'}`}  key={item.id}>
                  <p className="text-blue-900 text-xl font-semibold uppercase">{item.title}</p>
                  <p className="text-gray-500 text-sm">{item.desc}</p>
                  <ul className="text-blue-900" >
                      {item.features.map((feature,i)=>(
                        <li key={i} className="flex items-center gap-1"><Sparkles size={15}/>{feature}</li>
                         ))}
                  </ul>
            <img className="rounded-md" src={item.img} alt={item.title} />
        </div>

            ))
          }
          
        </div>
      </div>
    </section>
  );
};

export default Experience;
