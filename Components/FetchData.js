import React, { useEffect, useState } from 'react'

export default function FetchData() {
    const[user,setUser]=useState([]);
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((res)=>res.json())
        .then((data)=>setUser(data))
    },[])
  return (
    <div>
        <h2>User List</h2>
        {user.map((u) => (
        <div key={u.id} >
          <p><b>Name:</b> {u.name}</p>
          <p><b>Email:</b> {u.email}</p>
          <p><b>City:</b> {u.address.city}</p>
    </div>
        ))}
   </div>
  )
}
