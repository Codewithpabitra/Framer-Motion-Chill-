import React from 'react'
import {motion} from "framer-motion"

const Navbar = () => {
  return (
    <motion.div
    initial={{y: -100}}
    animate={{y: 0}}
    variants={{
        hidden : {y : -100},
        visible : {y:0}
    }}
    
    transition={{duration: 0.5, ease: "easeInOut"}}
    className='flex justify-between items-center p-4 w-full max-w-4xl mx-auto bg-red-500'>
        <div>Logo</div>
        <motion.div
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        variants={{
            hidden : {opacity: 0},
            visible : {opacity: 1}
        }}
        transition={{duration: 0.5, ease: "easeInOut"}}
        className='flex justify-center items-center gap-4 list-none'>
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
            <li>Projects</li>
        </motion.div>
    </motion.div>
  )
}

export default Navbar