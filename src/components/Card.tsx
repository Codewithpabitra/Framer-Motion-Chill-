import {motion, spring} from "framer-motion"

const Card = () => {
  return (
    <motion.div
    // whileHover={{
    //     rotate : 30,
    //     scale : 1.05
    // }}

    whileTap={{
        scale : 0.95,
        backgroundColor : "crimson"
    }}
    transition={{
        type : spring,
        stiffness : 300
    }}

    className="flex justify-center items-center w-40 h-40 rounded bg-yellow-300 text-black "
    >Card</motion.div>
  )
}

export default Card