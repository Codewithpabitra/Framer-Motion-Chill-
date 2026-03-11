import {motion} from "framer-motion"

const BouncingLoader = () => {
  return (
    <div className='flex justify-center items-center gap-2 '>
        {[...Array(3)].map((_ , index) => (
            <motion.div
            initial={{
                y : 0
            }}
            animate={{
                y : -20
            }}
            transition={{
                duration : 0.8,
                repeat : Infinity,
                delay : 0.2 * index
            }}
            key={index} className='w-5 h-5 bg-sky-500 rounded-full '></motion.div>
        ))}
    </div>
  )
}

export default BouncingLoader