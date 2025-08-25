import { assets, infoList, toolsData } from '@/assets/assets';
import Image from 'next/image';
import React from 'react';
import { motion } from "motion/react";

const About = () => {
    return (
        
        <div id='about' className='w-full px-[10%] py-12 scroll-mt-20'>

            <div className='flex w-full flex-col lg:flex-row items-center justify-center gap-20 my-20'>
                
                <motion.div initial={{y: 20, opacity: 0}} whileInView={{y: 0, opacity: 1}} transition={{duration: 0.6, delay: 0.3}} className='w-64 sm:w-96 rounded-3xl max-w-none shadow-lg hover:-translate-y-2 duration-500'>
                    <Image src={assets.aj_img} className='w-full rounded-3xl' alt='user' />
                </motion.div>

                <motion.div initial={{y: 20, opacity: 0}} whileInView={{y: 0, opacity: 1}} transition={{duration: 0.6, delay: 0.3}} className='flex flex-col'>
                    <div>
                        <h4 className='mb-2 text-lg mont'>A Little About Me</h4>
                        <h2 className='text-5xl mont'>My Journey</h2>
                    </div>
                    <p className='md:max-w-xl mx-auto mt-5 mont'>
                        I’m Ajith D, a MERN Stack Developer focused on building responsive, modern full-stack web applications. I combine clean design with solid functionality to deliver impactful digital experiences. 
                        My core stack includes React.js, Node.js, Express.js, and MongoDB, and I often work with AWS to deploy scalable, cloud-native solutions. I'm also exploring Three.js to bring interactive 3D elements to the web. I care deeply about performance, clean code, SEO best practices, and creating solutions that drive real value.
                    </p>
                </motion.div>
            
            </div>
        
        </div>
    
    );
};

export default About;