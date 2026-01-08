import React from 'react'
import { assets, testimonialsData } from '../assets/assets'
import { motion } from 'motion/react'
const Testimonial = () => {
  return (
    <motion.div className='flex flex-col justify-center items-center my-20 p-12'
     initial={{opacity:0.2,y:100}}
    transition={{duration:1}}
    viewport={{once:true}}
    whileInView={{opacity:1,y:0}}>
      <h1 className='text-3xl sm:text-4xl font-semibold mb-2'>Customer testimonials</h1>
      <p className='text-gray-500 mb-12'>What Our Users Are Saying</p>
      <div className='flex flex-wrap gap-6'>
        {
          testimonialsData.map((testimonial, index) => (
            <div key={index} className='bg-white/20 rounded-lg p-12 shadow-md order w-80 m-auto cursor-pointer hover:scale-[1.02] transition-all duration-300'>
              <div className='flex flex-col items-center'>
                <img src={testimonial.image} alt="" className='rounded-full w-14' />
                <h2 className='text-xl font-semibold mt-3'>{testimonial.name}</h2>
                <p className='text-gray-500 mb-4'>{testimonial.role}</p>
                <div className='flex mb-4'>
                  {Array(testimonial.stars).fill(" ").map((item,index)=>(
                    <div key={index}>
                      <img src={assets.rating_star} alt="" />
                    </div>
                  ))}
                </div>
                <p className='text-center text-sm text-gray-600 '>{testimonial.text}</p>
              </div>
            </div>
          ))
        }

      </div>
    </motion.div>
  )
}

export default Testimonial
