import React from "react";
import "./hero.css";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <h1>PlayStations</h1>
        <p>PlayStation es una plataforma de videojuegos de Sony donde puedes descubrir consolas, juegos y novedades del mundo gamer.</p>
        <button className="hero-btn">Explorar juegos</button>
      </div>
    </section>
  );
}
