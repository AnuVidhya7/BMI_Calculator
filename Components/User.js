import React, { useState } from 'react'

export default function User() {
    const [user,setUser]=useState("Anu");
  return (
    <div>
        UserName:
        <input type='text' value={user}
        onChange={(e)=>setUser(e.target.value)}/>
      <p>Hello {user}</p>
    </div>
  )
}
