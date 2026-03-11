import { motion } from "framer-motion";
import Button from "./components/Button";
import Navbar from "./components/Navbar";
import MotonDiv from "./components/MotionDivs/MotonDiv";
import BouncingLoader from "./components/BouncingLoader";
import VariantButton from "./components/VariantButton";

const App = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      {/* <Button /> */}
      {/* <Navbar /> */}
      {/* <MotonDiv /> */}
      {/* <BouncingLoader /> */}
      <VariantButton />
    </div>
  );
};

export default App;
