import React from 'react'
import { coreComponets } from '../data/coreComponents'

const CoreSection = () => {
  return (
    <section className="max-w-7xl mx-auto mt-44 mb-30 px-4">
      <div className="text-center">
        <h1 className="text-[28px]/12 md:text-[45px]/16 font-semibold text-blue-900">
          Core Components for Autonomous CRM Marketing
        </h1>
      </div>

      <div className="flex flex-col md:flex-row items-stretch gap-6 mt-10 w-full">
        {coreComponets.map((core) => (
          <div
            key={core.id}
            className="relative group flex-grow transition-all md:w-56 h-[250px] md:h-[400px] duration-500 hover:md:w-full rounded-lg overflow-hidden shadow-md"
          >
            <img
              className="h-full w-full object-cover object-center rounded-lg transition-transform duration-500 group-hover:scale-110"
              src={core.img}
              alt={core.Title}
            />
            <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10 text-white bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300">
              <h1 className="text-xl md:text-3xl font-semibold">{core.Title}</h1>
              <ul className="mt-2 text-xs md:text-sm space-y-1">
                {core.points.map((point, i) => (
                  <li key={i}>• {point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default CoreSection
