import React from 'react'
import HeroSection2 from '../page2_Sections/HeroSection2'
import Experience from '../page2_Sections/Experience'
import Session from '../page2_Sections/Session'
import RoiSection from '../page2_Sections/RoiSection'
import DigitalBrands from '../page2_Sections/DigitalBrands'
import CallToActiion2 from '../page2_Sections/CallToActiion2'
import useDocumentTitle from '../hooks/useDocumentTitle'

const Personalization = () => {
  useDocumentTitle("Product Personalization | Datagets")
  return (
    <div>
    <HeroSection2/>
    <Experience/>
    <Session/>
    <RoiSection/>
    <DigitalBrands/>
    <CallToActiion2/>
    </div>
  )
}

export default Personalization