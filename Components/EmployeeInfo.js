import React, { useState } from 'react'

export default function EmployeeInfo() {
    const[emp,setEmp]=useState({
        fullName:" ",
        phoneNo:" ",
        skill:[],
        country:" "
    })
    const handleEmployee=(e)=>{
       const[name,value,type,checked]=e.target;
       setEmp((prev)=>({
        ...prev,
        [name]:
        type==="checkbox"
        ? checked
        ? [...prev[name],value]
        :prev[name].filter((item)=>item !== value)
        :value,

    }))};
  return (
    <div>
      <form>
        <label>Name:</label>
        <input type='text' name='fullName' value={emp.fullName} onChange={handleEmployee}/>
        <br></br>
        <label>Phone No:</label>
        <input type='text' name='phoneNo' value={emp.phoneNo} onChange={handleEmployee}/>
        <br></br>
        <label>skills</label>
        <input type='checkbox' name='skill' value={"JAVA"} onChange={handleEmployee}/>
        <input type='checkbox' name='skill' value={"React"} onChange={handleEmployee}/>
        <input type='checkbox' name='skill' value={"OS"} onChange={handleEmployee}/>
        <br></br>
        <label>Country</label>
        <select name='country'>
            <option value={""}>Select</option>
             <option value={"India"}>India</option>
              <option value={"Russia"}>Russia</option>
        </select>
        <input type='submit'>Submit</input>
      </form>
    </div>
  )
}
