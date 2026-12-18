import React from "react";
import ReactDOM from "react-dom/client";
import PlanPage from "./components/PlanPage";
import "./index.css";
import Hero from "./components/SecondSection";
import Features from "./components/Features";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <PlanPage brand="FitMom Club" />
    <Hero/>
    <Features/>
  </React.StrictMode>
);
