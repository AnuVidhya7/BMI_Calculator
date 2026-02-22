import React from 'react'

export default function Student(props) {
  return (
    <div>
      <h1>Student Info</h1>
      <p>Name:{props.name}</p>
      <p>Roll no:{props.rollno}</p>
      <p>Dept:{props.dept}</p>
    </div>
  )
}
