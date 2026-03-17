
import React from "react";
import Header from "./components/Header.jsx";
import Hero from "./Sections/Hero.jsx";
import RoomsCard from "./components/RoomsCard.jsx";
import Rooms from "./Sections/Rooms.jsx";
import Gallery from "./Sections/Gallery.jsx";
import Footer from "./Sections/Footer.jsx";
import { useState } from "react";

function App(){
  return (
    <>
     <Header></Header>
     <Hero />
    <Rooms />
    <Gallery />
    <Footer />
  
    </>
  );
}
export default App;

