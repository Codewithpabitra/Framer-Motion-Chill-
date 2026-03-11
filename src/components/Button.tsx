import React from 'react'
import { motion } from 'framer-motion'

const Button = () => {
  return (
    <motion.div 
    whileHover={{ scale: 1.1 }}
    whileTap={{scale: 0.95}}
    
    className='bg-amber-500 textwhite px-4 py-2 rounded-lg cursor-pointer'>
        Click me
    </motion.div>
  )
}

export default Button