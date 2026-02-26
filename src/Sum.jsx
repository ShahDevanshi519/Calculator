import React, { useState } from "react"
function Sum(){
    const [no1,setNo1] = useState('');
    const [no2,setNo2] = useState('');
    const [ans,setAns] = useState('');

    const sumfun = () =>{
        let c = 0;
        c = parseInt(no1) + parseInt(no2);
        setAns(c)
    }

    return(<div>
        No1:<input type="text" onChange={(e) => {setNo1(e.target.value)}}/>
        No2:<input type="text" onChange={(e) => {setNo2(e.target.value)}}/>
        <button type="button" onClick={sumfun}>Click Me</button>
        Sum Is = {ans}
    </div>)
}

export default Sum