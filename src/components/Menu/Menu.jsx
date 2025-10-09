import React from 'react'
import Fruit1 from "../../assets/assets/apple.png";
import Fruit2 from "../../assets/assets/orange.png";
import Fruit3 from "../../assets/assets/avocado.png";
import Fruit4 from "../../assets/assets/cherry.png";
import { delay, motion } from 'framer-motion';


const MenuData = [
    {
        id:1,
        title:"Fresh Red Apple",
        link:"/",
        price:"$2.00",
        img:Fruit1,
        delay:0.3,
    },
    {
        id:2,
        title:"Fresh Oranges",
        link:"/",
        price:"$4.99",
        img:Fruit2,
        delay:0.6,
    },
    {
        id:3,
        title:"Fresh Avacodas",
        link:"/",
        price:"$4.00",
        img:Fruit3,
        delay:0.9,
    },
    {
        id:4,
        title:"Fresh Cherries",
        link:"/",
        price:"$4.50",
        img:Fruit4,
        delay:1.2,
    },
];

const Menu = () => {
  return (
    <section>
        <div className='container'>
            <motion.h1 
                initial={{opacity:0,x:-200}}
                whileInView={{opacity:1,x:0}}
                transition={{duration:0.8,delay:0.3}}
                className='text-2xl font-bold text-left pb-10 uppercase'>
                Our Menu
            </motion.h1>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-20'>
                {MenuData.map((items)=>(
                    <motion.div 
                    initial={{opacity:0,x:-200}}
                    animate={{opacity:1,x:0}}
                    transition={{duration:1.5,delay:items.delay}}
                    className='bg-white rounded-3xl px-4 py-2
                        shadow-[0_0_22px_0_rgba(0,0,0,0.15)] hover:scale-110 duration-300'>
                        <ul>
                            <li><img 
                                    className='w-[60px] mb-4 scale-125 
                                    transform-translate-y-6 mt-3'
                                    src={items.img}
                                />
                            </li>
                            <li className='text-lg font-semibold'>{items.title}</li>
                            <li className=''>{items.price}</li><br/>
                            
                        </ul>
                    </motion.div>
                ))}
            </div>
        
        </div>
    </section>
  )
};

export default Menu;
