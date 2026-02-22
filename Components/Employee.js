import React, { useState } from 'react'

export default function Employee() {
    const [employee,setEmployee]=useState({
        name:'Anu',
        age:20,
        salary:2000
    });
  return (
    <div>
      salary:
      <input type='number' value={employee.salary} onChange={(e)=>setEmployee({...employee,salary:e.target.value})}/>
      
    </div>
  )
}
