import {motion} from "framer-motion"

const AnimatedShape = () => {

    const variants = {
        initial : {
            scale : 1,
            rotate : 0,
            skew : 0
        },
        hover : {
            scale : 1.2,
            rotate : 15,
            skew : 10,
            transition : {duration : 0.3}
        },
        click : {
            scale : 0.95,
            rotate : -15,
            skew : -10,
            transition : {duration : 0.3}
        }
    }

  return (
    <motion.div
    drag
    whileDrag={{
        backgroundColor : "red"
    }}
    variants={variants}
    initial="initial"
    whileHover="hover"
    whileTap="click"
    className="flex justify-center items-center w-40 h-40 bg-blue-500 rounded-lg cursor-pointer"
    >AnimatedShape</motion.div>
  )
}

export default AnimatedShape