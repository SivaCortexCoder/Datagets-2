import React from 'react'
import HeroSection from '../sections/HeroSection'
import BannerSection from '../sections/BannerSection'
import CoreSection from '../sections/CoreSection'
import Core from '../sections/Core'
import CrmFlow from '../sections/CrmFlow'
import CallToAction from '../components/CallToAction'
import CrmMarketing from '../sections/CrmMarketing'
import GenieSection from '../sections/GenieSection'
import useDocumentTitle from '../hooks/useDocumentTitle'

const Crm = () => {
  useDocumentTitle('CRM 2.0 | Datagets')
  return (
    <div>
        <HeroSection/>
        <BannerSection/>
        {/* <CoreSection/> */}
        <Core/>
        <CrmFlow/>
        
        <CrmMarketing/>
        <GenieSection/>
        <CallToAction/>
    </div>
  )
}

export default Crm