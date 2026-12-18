import React from 'react'
import PlanPage from "../components/PlanPage";
import "../index.css";
import Hero from "../components/SecondSection";
import Features from "../components/Features";
import TeamSection from "../components/Experts";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
function Home() {
  return (
    <div>
       <PlanPage brand="FitMom Club" />
      <Hero />
      <Features />
      <TeamSection />
      <Testimonials />
      <Footer />
    </div>
  )
}

export default Home
