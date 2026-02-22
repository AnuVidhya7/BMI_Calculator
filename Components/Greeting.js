import React from 'react'

export default function Greeting() {
    const time=new Date().getHours();
    const greet=(time)=>{
        if(time < 12){
            return 'Good morning';
        }
        else if(time > 12 && time < 18){
            return 'Good Afternoon';
        }
        else{
            return 'Good Evening';
        }
    }
  return (
    <div>
        {greet(time)}
    </div>
  )
}
