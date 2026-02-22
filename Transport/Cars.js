import React from 'react'
import Car from './CarData';
export default function Cars() {
  return (
      <div>
      <h2>Cars List</h2>

      {Car.map((Car, index) => (
        <div key={index} style={{ marginBottom: "20px" }}>
          <h3>{Car.name}</h3>
          <p>Color: {Car.color}</p>
          <img 
            src={Car.url} 
            alt={Car.name} 
            width="300px"
          />
        </div>
      ))}
    </div>
  )
}
