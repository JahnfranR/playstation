import React from 'react'
import { useState } from 'react';
import { gallery } from '../data/gallery';
import "./Gallery.css";

export default function Gallery() {
    const [selected, setSelected] = useState(null);
  return (
    <section className="gallery-section" id='Gallery'>
        <h2>Galeria</h2>
            <div className="mosaico">
                {gallery.map((gallery) => (
                    <img 
                    key={gallery.id}
                    src={gallery.img}
                    alt={`Imagen ${gallery.id}`}
                    className="thumb"
                    onClick={() => setSelected(gallery.img)}/>
                ))}
            </div>
            {selected && (
                <div className="lightbox" onClick={() => setSelected(null)}>
                    <img src={selected} alt="lightbox-img" />
                    <span className="close">&times;</span> 
                </div>
            )}
    </section>
  )
}


