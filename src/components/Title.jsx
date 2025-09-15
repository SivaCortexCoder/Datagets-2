import React from 'react'
import useScrollAnimation from '../hooks/useScrollAnimation';

const Title = ({text,subtext=""}) => {
  const [ref, isVisible] = useScrollAnimation();
  return (
    <div ref={ref} className={`text-center mb-10 ${isVisible && 'animate-down'}`}>
        <h1 className="text-3xl md:text-54xl lg:text-5xl font-bold text-slate-900 leading-tight">
          {text}
          <span className="block bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent mt-2">
            {subtext}
          </span>
        </h1>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-700 mx-auto mt-8 rounded-full"></div>
      </div>
  )
}

export default Title