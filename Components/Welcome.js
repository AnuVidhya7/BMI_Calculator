import React from 'react'

export default function Welcome() {
    const hours=new Date().getHours();
    const greet=hours<12 ? "Good morning": hours<17 ? "Good afternoon" :"Good evening";
  return (
    <div>
      {greet}
    </div>
  )
}
