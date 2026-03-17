import React from 'react'
import './RoomCard.css'

export default function RoomsCard({img, title, price, description}) {

  return (
    <article className='room-card'>
      <img src={img} alt={title} />
      <div className='room-info'>
        <h3>{title}</h3>
        <p className='price'>${price}</p>
        <p className='description'>{description}</p>
        <br />
        <button className='btn-primary'>Comprar</button>
      </div>
    </article>
  );
};
