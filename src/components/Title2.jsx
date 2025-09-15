import React from 'react'
import useScrollAnimation from '../hooks/useScrollAnimation';

const Title2 = ({text,subtext="",desc}) => {
  const [ref, isVisible] = useScrollAnimation();
  return (
    <div ref={ref} className={`text-center mb-10 ${isVisible && 'animate-down'}`}>
        <h1 className="text-3xl md:text-54xl lg:text-5xl font-bold text-slate-900 leading-tight">
          {text}
          <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent mt-2">
            {subtext}
          </span>
          
        </h1>
        <p className='text-xl bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent mt-2'>{desc}</p>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-700 mx-auto mt-4 rounded-full"></div>
      </div>
      
  )
}

export default Title2