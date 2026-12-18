import React from "react";
import ReactDOM from "react-dom/client";
import PlanPage from "./components/PlanPage";
import "./index.css";
import Hero from "./components/SecondSection";
import Features from "./components/Features";
import TeamSection from "./components/Experts";
import Testimonials from "./components/Testimonials";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <PlanPage brand="FitMom Club" />
    <Hero/>
    <Features/>
    <TeamSection/>
    <Testimonials/>
    
  </React.StrictMode>
);
