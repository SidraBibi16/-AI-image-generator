import React from 'react'
import { stepsData } from '../assets/assets'
import { motion } from 'motion/react'
const Steps = () => {
  return (
    <motion.div className=' flex flex-col items-center'
    initial={{opacity:0.2,y:100}}
    transition={{duration:1}}
    viewport={{once:true}}
    whileInView={{opacity:1,y:0}}
    >
      <h1 className='text-3xl sm:text-4xl mb-2 font-semibold'>How it works</h1>
      <p className='text-lg text-gray-600 mb-8'>Transform Words Into Stunning Images</p>
<div className='space-y-4 w-full max-w-3xl text-sm'>
    {stepsData.map((items,index)=>(
<div key={index} className='flex items-center p-5 px-8 gap-4 rounded-lg bg-white/20 shadow-md cursor-pointer border hover:scale[1.02] transition-all duration-300 '>
        <img src={items.icon} alt="" />
        <div>
<h2 className='text-xl font-medium'>{items.title}</h2>
<p className='text-gray-500'>{items.description}</p>
        </div>
        </div>
    ))}
    
</div>
</motion.div>
  )
}

export default Steps
