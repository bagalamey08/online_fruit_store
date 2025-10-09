import React from 'react'
import BannerPng from "../../assets/assets/fruit-plate2.png";
import { motion } from 'framer-motion';
import { FadeRight, FadeUp ,FadeLeft} from '../../utilities/animation';



export const Banner2 = () => {
  return (
    <section>
        <div className='container grid grid-cols-1 md:grid-cols-2
        space-y-6 md:space-y-0 py-14 md:py-24'>
            {/* Brand Info */}
            <div className='flex flex-col justify-center items-center' >
                <div className='text-center md:text-left space-y-4
                lg:max-w-[400px]'>
                    <motion.h1 
                      variants={FadeLeft(0.5)}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{once:true}}
                      className='text-3xl lg:text-4xl font-bold uppercase'>Online Fruit Store</motion.h1>
                    <motion.p
                      variants={FadeLeft(0.7)}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{once:true}}
                    >Lorem ipsum dolor sit amet consectetur adipisicing
                         elit. Praesentium magnam reprehenderit nisi provident. 
                         Officiis excepturi maxime aliquid iure et, laudantium 
                         nesciunt a ducimus adipisci deleniti nisi repudiandae, 
                         cupiditate maiores molestias.

                    </motion.p>
                    <motion.p
                      variants={FadeLeft(0.9)}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{once:true}}
                    >Lorem ipsum dolor sit amet consectetur adipisicing
                         elit. Praesentium magnam reprehenderit nisi provident. 
                         Officiis excepturi maxime aliquid iure et, laudantium 
                         nesciunt a ducimus adipisci deleniti nisi repudiandae, 
                         cupiditate maiores molestias.

                    </motion.p>
                    {/* Button Section */}
                    <motion.div
                        variants={FadeLeft(1.5)}
                        initial="hidden"
                        animate="visible"
                        className='flex justify-center md:justify-start'
                    >
                        <button className='primary-btn '>
                            
                            Download Now
                        </button>

                    </motion.div>

                </div>
            </div>
            {/* Banner Img */}
            <div className='flex justify-center'>
                <motion.img
                  initial={{opacity:0,x:200,rotate:75}}
                  whileInView={{opacity:1,x:0,rotate:0}}
                  transition={{duration:1,delay:0.2}}
                  viewport={{once:true}}
                  className='w-[400px] md:max-w-[500px] h-full
                  object-contain drop-shadow-2xl' 
                  src={BannerPng}/>
            </div>
        </div>
    </section>
  )
}
