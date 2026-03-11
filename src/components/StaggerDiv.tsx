import {motion} from "framer-motion"

const parentVariants = {
    hidden : {
        opacity : 0,
    },
    visible : {
        opacity : 1,
        transition : {
            staggerChildren : 0.3,
            duration : 1
        }
    }
}

const childVariants = {
    hidden : {
        opacity : 0
    },
    visible : {
        opacity : 1
    }
}

const StaggerDiv = () => {
  return (
    <motion.div
    className="flex justify-center items-center gap-3 "
    variants={parentVariants}
    initial="hidden"
    animate="visible"
    >
        {[...Array(5)].map((_,index) => (
            <motion.div
            variants={childVariants}
            key={index} className="w-20 h-20 bg-blue-500 rounded-full "></motion.div>
        ))}
    </motion.div>
  )
}

export default StaggerDiv