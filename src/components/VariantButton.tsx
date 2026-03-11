import {motion} from "framer-motion"
import { useState } from "react"

import {variants} from "./types/variants"

const VariantButton = () => {

    const [isVisible, setIsVisible] = useState<boolean>(true);

  return (
    <motion.div
    variants={variants}
    initial="hidden"
    animate={isVisible ? "visible" : "hidden"}
    exit="exit"

    transition={{
        duration : 1
    }}
    
    className="w-40 h-40 bg-yellow-500 rounded-full "
    onClick={() => setIsVisible(!isVisible)}
    />

    
  )
}

export default VariantButton