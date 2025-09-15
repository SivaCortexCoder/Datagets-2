import React, { useEffect, useState } from "react";
import { genieData } from "../data/GenieData";
import { User,BotMessageSquare } from "lucide-react";

const GenieSection = () => {
  const [activeTab, setActiveTab] = useState(genieData[0].id);
  const [typedText, setTypedText] = useState("");

  const activeItem = genieData.find((item) => item.id === activeTab);

  useEffect(() => {
    if (!activeItem) return;

    let i = 0;
    setTypedText("");

    const interval = setInterval(() => {
      setTypedText((prev) =>
        i < activeItem.markGenie.length ? activeItem.markGenie.slice(0, ++i) : prev
      );
      if (i >= activeItem.markGenie.length) clearInterval(interval);
    }, 20);

    return () => clearInterval(interval);
  }, [activeItem]);

  return (
    <section className="px-4 py-10 sm:px-6 md:px-12">
      {/* Heading */}
      <h1 className="text-2xl sm:text-3xl md:text-5xl text-center font-bold text-slate-900 leading-snug">
        Meet <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent" >Marki-Genie</span> 
      </h1>
      <p className="text-center text-base sm:text-lg mt-2">
        DATAGETS’ AI agent for CRM Marketing
      </p>
      <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-700 mx-auto mt-4 rounded-full" />

      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 my-8">
        {genieData.map(({ id, title }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full font-medium text-sm sm:text-base transition
              ${activeTab === id
                ? "bg-indigo-600 text-white shadow-md scale-105"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
          >
            {title}
          </button>
        ))}
      </div>

      {/* Chat Bubbles */}
      {activeItem && (
        <div className="space-y-5 sm:space-y-6 fade-in-up">
          {/* User */}
          <div className="max-w-full sm:max-w-2xl mx-auto p-4 sm:p-6  rounded-2xl shadow">
            <p className="text-blue-900 font-semibold text-sm sm:text-base mb-1 flex items-center">
             <User size={20}/> YOU
            </p>
            <p className=" text-base sm:text-lg leading-relaxed">
              {activeItem.youContent}
            </p>
          </div>

          {/* Genie */}
          <div className="max-w-full sm:max-w-2xl mx-auto p-4 sm:p-6 bg-white rounded-2xl shadow border-t-4 border-indigo-500">
            <p className="text-blue-900 font-semibold text-sm sm:text-base mb-1 flex items-center gap-2">
              <BotMessageSquare size={20}/> MARKI-GENIE
            </p>
            <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
              {typedText}
              {typedText.length < activeItem.markGenie.length && (
                <span className="animate-pulse">|</span>
              )}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default GenieSection;
