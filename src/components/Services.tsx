import React from 'react'
import assets from "../assets/assets"
import Title from './Title'
import ServiceCard from './ServiceCard'
import { motion } from "motion/react"
import type { Service } from '../types'

const Services = () => {

    const servicesData: Service[] = [
       {
        title: 'Advertising', 
        description:'we turn bold ieas into powerful digital solutons that connect,engage',
        icon: assets.ads_icon
       },
 {
  title: 'Content writing',
  description: 'We help you create a marketing strategy that drives results.',
  icon: assets.content_icon,
},
       {
        title: 'sicial media',
         description: 'we help you executr your plan deliver results',
         icon: assets.social_icon
        },
        {
  title: 'Content writing',
  description: 'We help you create a marketing strategy that drives results.',
  icon: assets.content_icon,
},
    ]

  return (
    <motion.div
        initial='hidden'
        whileInView='visible'
        transition={{staggerChildren:0.2}}
        viewport={{once:true}}
    id='services' className='relative flex flex-col items-center gap-7 px-4 
    sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700  dark:text-white '>
        <img src={assets.bgImage2} className='absolute -top-110 -left-70  -z-1 dark:hidden'/>
        <Title
  title='How can we help?'
  desc='From strategy to execution, we craft digital solutions that move your business forward.'
/>
<div className='flex flex-col md:grid grid-cols-2'>
  {servicesData.map((service, index)=>(
    <ServiceCard key={index} service={service} index={index}/>
  ))}
</div>

    </motion.div>

  )
}

export default Services