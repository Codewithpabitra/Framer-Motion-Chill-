import React, { useState } from 'react'
import {motion} from "framer-motion"

const variants = {
    front : {rotateY : 0},
    back : {rotateY : 180}
}


const FlippingCard = () => {
    const [isFlipped, setIsFlipped] = useState<boolean>(false);


  return (
    <motion.div
    variants={variants}
    initial="front"
    animate={isFlipped ? "back" : "front"}
    transition={{
        duration : 0.3
    }}
    className='w-40 h-40 bg-black text-white flex justify-center items-center overflow-hidden rounded-lg'
    onClick={() => setIsFlipped(!isFlipped)}
    >

        {!isFlipped ? 
        <div className='front bg-blue-500'>Front Side</div>
        : 
        <div className='back bg-orange-500'>Back Side</div>
}
    </motion.div>
  )
}

export default FlippingCard