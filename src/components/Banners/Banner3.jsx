import React from 'react'
import BannerPng from "../../assets/assets/banner-bg.jpg";
import { motion } from 'framer-motion';
import { FadeRight, FadeUp ,FadeLeft} from '../../utilities/animation';

const bgstyle = {
    backgroundImage:`url(${BannerPng})`,
    backgrundPosition:"center",
    backgroundSize:"cover",
    backgroundRepeat:"no-repeat",
};

const Banner3 = () => {
  return (
    <section className='mx-50 my-6'>
        <div 
          style={bgstyle}
          className='container grid grid-cols-1 md:grid-cols-2 
          space-y-6 md:space-y-0 py-14 rounded-3xl'>
            {/* Banner Img */}
            {/* <div className='flex justify-center items-center'>
                <motion.img
                  initial={{opacity:0,scale:0.5}}
                  whileInView={{opacity:1,scale:1}}
                  transition={{type:"spring",stiffness:100,delay:0.2}}
                  viewport={{once:true}}
                  className='w-[300px] md:max-w-[400px] h-full
                  object-cover drop-shadow'  
                  src={BannerPng}/>
            </div> */}
            {/* Blank Image */}
            <div></div>
            {/* Brand Info */}
            <div className='flex flex-col justify-center items-end '>
                <div className='text-center md:text-left space-y-4
                lg:max-w-[400px] '>
                    <motion.h1 
                      variants={FadeLeft(0.5)}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{once:true}}
                      className='text-3xl lg:text-6xl font-bold uppercase'>Brand Info</motion.h1>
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
                            
                            Learn More
                        </button>

                    </motion.div>

                </div>
            </div>
        </div>
    </section>
  )
}

export default Banner3;