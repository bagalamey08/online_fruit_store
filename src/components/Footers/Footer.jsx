import React from 'react'
import { FaFacebook,FaTwitter,FaInstagram,FaLeaf } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
   <footer className='bg-primary/40 text-white py-10'>
        <motion.div 
          className='container flex justify-between items-center'
        >
            {/* Logo Section */}
            <div className="text-2xl flex items-center gap-2 font-bold">
                <p className='text-primary'>Fruit</p>
                <p className='text-secondary'>Store</p>
                <FaLeaf className='text-green-500'/>
            </div>
            <div className='flex gap-5 scale-130 text-gray-700'>
                <FaFacebook/>
                <FaInstagram/>
                <FaTwitter/>
            </div>
        </motion.div>
   </footer>
  );
}

export default Footer;