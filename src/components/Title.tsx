import React from 'react'
import { motion } from "motion/react";
type TitleProps = {
  title: string;
  desc: string;
};

const Title = ({ title, desc }: TitleProps) => {
  return (
    < >

      <motion.h2
          initial={{opacity:0, y: 30}}
          transition={{duration: 0.6}}
          whileInView={{opacity:1,y:0}}
          viewport={{once:true}}
      
      className='text-3xl sm:text-5xl font-medium text-center'> {title}</motion.h2>
      <motion.p
          initial={{opacity:0, y: 20}}
          transition={{duration: 0.5, delay: 0.2 }}
          whileInView={{opacity:1,y:0}}
          viewport={{once:true}}
      
      className='max-w-lg text-center text-gray-500 dark:text-white/75 mb-6'>{desc}</motion.p>
    </>
  )
}

export default Title