import React from 'react'
import Title2 from '../components/Title2'
import image1 from "../assets/Images/1.png";
import image2 from "../assets/Images/2.png";
import image3 from "../assets/Images/3.png";
import arrow from "../assets/Images/arrow.png";
import image5 from "../assets/Images/5.png";
import image6 from "../assets/Images/6.png";
import Duration1 from "../assets/Images/Duration1.png";
import Duration2 from "../assets/Images/Duration2.png";

import useScrollAnimation from '../hooks/useScrollAnimation';

const Session = () => {
      const [ref, isVisible] = useScrollAnimation();
  return (
    <section>
        <div className='w-full max-w-7xl mx-auto px-4 md:px-8'>
        <Title2
        text="95% of visitors won’t convert in their first session, "
        subtext="despite the BEST personalized experience."
        desc="That’s why we bring them back—using the signals they leave behind to show the most relevant product, offer, and channel at the exact moment they’re ready."
      />
      {/* <div className='grid grid-cols-9 items-center'>
        <img src={image1} alt="image1" />
        <img src={arrow} alt="arrow" />
        <img src={image2} alt="image2" className='w-20'  />
        <img src={arrow} alt="arrow" />
        <img src={image3} alt="image3" />
        <img src={arrow} alt="arrow" />

        <img src={image5} alt="image5"/>
        <img src={arrow} alt="arrow" />
        <img src={image6} alt="image6" />
      </div> */}
      <div ref={ref}>
        <img src={Duration1} alt="duration1" className={`${isVisible && 'animate-left'} hidden md:block mt-20`} />
        <img src={Duration2} alt="duration1" className={`${isVisible && 'animate-down'} w-72 md:hidden mx-auto`} />
      </div>
      </div>
    </section>
)}

export default Session