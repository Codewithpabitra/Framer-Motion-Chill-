import { motion } from "framer-motion";
import Button from "./components/Button";
import Navbar from "./components/Navbar";
import MotonDiv from "./components/MotionDivs/MotonDiv";
import BouncingLoader from "./components/BouncingLoader";
import VariantButton from "./components/VariantButton";
import FlippingCard from "./components/FlippingCard"
import Card from "./components/Card"
import DargCard from "./components/DargCard"
import AnimatedShape from "./components/AnimatedShape"
import StaggerDiv from "./components/StaggerDiv";

const App = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      {/* <Button /> */}
      {/* <Navbar /> */}
      {/* <MotonDiv /> */}
      {/* <BouncingLoader /> */}
      {/* <VariantButton /> */}
      {/* <FlippingCard /> */}
      {/* <Card /> */}
      {/* <DargCard /> */}
      {/* <AnimatedShape /> */}
      <StaggerDiv />
    </div>
  );
};

export default App;
