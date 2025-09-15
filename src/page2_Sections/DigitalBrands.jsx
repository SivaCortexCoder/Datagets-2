import React from 'react'
import Title2 from '../components/Title2'
import { DigitalBrandsData } from '../data/DigitalBrandsData'
import useScrollAnimation from '../hooks/useScrollAnimation';

const DigitalBrands = () => {
    const [ref, isVisible] = useScrollAnimation();
  return (
    <section className='my-20'>
        <div>
            <Title2 text='Built for Modern ' subtext='eCommerce & Digital Brands' desc='Delivering intelligent personalization at scale' /> 
        </div>
                   <div ref={ref}  className={`grid md:grid-cols-2 lg:grid-cols-4 place-content-center gap-6 md:gap-2 mt-10 max-w-7xl mx-auto
                    ${isVisible && 'animate-up'}`}>
                {DigitalBrandsData.map((feature, index) => (
                    <div key={index} className="hover:scale-105 hover:border-blue-900 transition-all ease-in-out p-6 rounded-xl space-y-3 border border-slate-200  bg-white shadow-xs max-w-80 md:max-w-66">
                        <feature.icon className="text-indigo-600 size-8 mt-4" strokeWidth={1.3} />
                        <h3 className="text-base text-blue-900 font-medium">{feature.title}</h3>
                        <p className="text-slate-400 line-clamp-2">{feature.description}</p>
                    </div>
                ))}
            </div>
        
    </section>
  )
}

export default DigitalBrands