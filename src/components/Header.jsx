import React from 'react'
import './Header.css'

export default function Header() {
  return (
    <header className="header">

  <div className="header-logo">
    
  </div>

  <nav className="nav-menu">
    <div className="nav-item">Juegos </div>
    <div className="nav-item">PS5 </div>
    <div className="nav-item">PS4 </div>
    <div className="nav-item">PS Plus</div>
    <div className="nav-item">Accesorios </div>
    <div className="nav-item">Noticias </div>
    <div className="nav-item">Tienda </div>
    <div className="nav-item">Asistencia </div>
  </nav>

  <div className="header-actions">
    <button className="login-btn">Iniciar sesión</button>
  </div>

</header>
  )
}
