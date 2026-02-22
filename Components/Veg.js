import React from 'react'
import veg from './veggies';
export default function Veg() {
  return (
    <div>
        {
      veg.map((vegs,index)=>(
          <article key={index}>
            <img src={vegs.url} height={100} width={100} alt='cars'></img>
            <p>{vegs.name}</p>
            <p>{vegs.color}</p>
          </article>
      ))
    }
    </div>
  )
}
