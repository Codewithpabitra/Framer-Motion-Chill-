import {motion} from "framer-motion"

const MotonDiv = () => {
  return (
    <motion.div
    animate={{
        scale : [1,2,3,2,1]
    }}
    transition={{
        duration : 3,
        repeat: Infinity,
        ease : "easeInOut"
    }}
    className='w-40 h-40 flex justify-center items-center bg-amber-500 rounded-full '>
        Box 
    </motion.div>
  )
}

export default MotonDiv;