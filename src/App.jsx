import React, { useState } from "react"
import Sum from "./Sum";
import Mycalc from "./Mycalc";
import Mycalc2 from "./Mycalc2";
function App(){
  const [data,setData] = useState('');

  const displaydata = (e) => {
    setData(e.target.value)
  }

  return (<div>
    Name:<input type="text" onChange={displaydata}/><br></br><br></br>
    The Data Is = {data}
    <Sum/>
    <br></br>
    <Mycalc/>
    <br></br>
    <Mycalc2/>
  </div>)
}

export default App