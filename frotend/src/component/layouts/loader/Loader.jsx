import React from "react";
import { ReactComponent as HydraulicCylinder } from "./HydraulicCylinder.svg"; // Make sure the SVG file is in the same folder
import "./Loader.css";

const HydraulicLoader = () => (
  <div className="hydraulic-loader">
    <HydraulicCylinder className="piston-anim" />
  </div>
);

export default HydraulicLoader;
