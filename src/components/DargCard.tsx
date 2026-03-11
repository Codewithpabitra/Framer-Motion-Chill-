import {motion} from "framer-motion"

const DargCard = () => {
  return (
    <motion.div
    drag
    dragConstraints={{
        top : -50,
        bottom : 50,
        left : -50,
        right : 50
    }}
    dragElastic={0.2}
    className="w-40 h-40 rounded-full bg-yellow-300 text-black flex justify-center items-center hover:cursor-grab active:cursor-grabbing"
    >DargCard</motion.div>
  )
}

export default DargCard