import React, { useState } from 'react'

const App = () => {
  const [def_color,set_color]=useState("black")
  let red=()=>{
    set_color("red")
    console.log("red")
  }
  let blue=()=>{
    set_color("blue")
    console.log("blue")
  }
  let green=()=>{
    set_color("green")
    console.log("green")
  }
  let orange=()=>{
    set_color("orange")
    console.log("orange")
  }
  return (
    <div style={{backgroundColor:def_color, height:"100vh"}}>
      <div className="container">
        <button onClick={red}>RED</button>
        <button onClick={blue}>BLUE</button>
        <button onClick={green}>GREEN</button>
        <button onClick={orange}>ORANGE</button>
      </div>
    </div>
  )
}

export default App


