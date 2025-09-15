// src/components/CrmMarketingHero.jsx

import React from "react";
import Title from "../components/Title";
import useScrollAnimation from "../hooks/useScrollAnimation";
import { ArrowDown, ArrowRight } from "lucide-react";
import { crmMarketing } from "../data/crmMarketing";

const CrmMarketingHero = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section ref={ref} className="my-10 px-4 bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto">
        <Title text="The New Age of" subtext="CRM Marketing" />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {crmMarketing.map((crm, index) => (
            <div key={crm.id} className="relative flex-1 rounded-lg overflow-hidden shadow-xl">
              {/* Old Content on the left */}
              <div
                className={`w-full p-8 text-center  border border-gray-200 transition-all duration-700
                  ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${index * 0.2}s` }}
              >
                <h3 className="font-semibold text-blue-900 text-xl">{crm.oldTitle}</h3>
                <p className="text-sm text-gray-700 mt-2">{crm.oldContent}</p>
              </div>

              {/* Separator Arrow */}
              <div
                className={`absolute z-30 inset-y-0 left-1/2 -translate-x-1/2 flex items-center justify-center opacity-0 transition-all duration-700
                  ${isVisible ? "opacity-100 scale-100" : "scale-50"}`}
                style={{ transitionDelay: `${index * 0.2 + 0.3}s` }}
              >
                <ArrowDown size={30} className="text-blue-900 bg-white p-1 rounded-full border border-gray-200" />
              </div>

              {/* New Content on the right */}
              <div
                className={`w-full p-8 text-center text-white bg-blue-900 transition-all duration-700
                  ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${index * 0.2 + 0.6}s` }}
              >
                <h3 className="font-semibold text-xl">{crm.NewTitle}</h3>
                <p className="text-sm mt-2">{crm.newContent}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CrmMarketingHero;