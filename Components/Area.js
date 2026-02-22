import React from 'react'
function cal(r){
    return 3.14*r*r;
}
export default function Area() {
  return (
    <div>
      <p>Area:{cal(5)}</p>
    </div>
  )
}
