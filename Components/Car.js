import React from 'react'
import cars from './cars';
export default function Car() {
  return (
    <div>
     <h1>Car Info</h1>
     {
      cars.map((car,index)=>(
          <article key={index}>
            <img src={car.url} height={100} width={100} alt='cars' Left-padding={100}></img>
            <p>{car.name}</p>
            <p>{car.color}</p>
          </article>
      ))
     }
    </div>
  )
}
