import React from "react";
import Title from "../components/Title";
import CRMFLOW from '../assets/Videos/CRMFLOW.mp4';
import learnexplore5 from '../assets/Images/learnexplore5.png'
import useScrollAnimation from "../hooks/useScrollAnimation";


const CrmFlow = () => {
    const [ref, isVisible] = useScrollAnimation();
  return (
    <section className="max-w-7xl mx-auto  py-16 px-4 lg:px-6 min-h-screen">
      <Title
        text="No more set-and-forget."
        subtext="Faster learning loops & steadier lift with less manual work."
      />
      <p className="text-center text-lg">
        Forget deploy-and-wait—run optimized, always-on campaigns powered by AI.
      </p>
      <video
        src={CRMFLOW}
        autoPlay
        loop
        muted
        playsInline
        className="w-full max-w-6xl mt-5  mx-auto rounded-lg shadow-lg"

      />

    <div ref={ref} className={`max-w-2xl mx-auto my-10 p-6 flex flex-col md:flex-row items-center gap-6 bg-gradient-to-r from-indigo-900 to-blue-800 rounded-2xl text-white shadow-lg`}>
  <img
    src={learnexplore5}
    alt="learnexplore_img"
    className="w-full h-32  md:w-24 md:h-24  rounded-xl object-cover shadow-xl"
  />
  <div className="text-center md:text-left">
    <h1 className="text-lg md:text-2xl font-semibold  text-white">
      Always-On AI Multivariate Testing
    </h1>
    <p className="mt-2 text-sm md:text-base text-white">
      Continuous testing, faster learning, and steady growth—all automated.
    </p>
  </div>
</div>

    </section>
  );
};

export default CrmFlow;
