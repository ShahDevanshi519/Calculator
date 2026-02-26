import React, { useState } from "react"
function Mycalc(){
    const [no1,setNo1] = useState('');
    const [no2,setNo2] = useState('');
    const [ans,setAns] = useState('');
    const [data,setData] = useState('');
    const [msg,setMsg] =  useState('');
    const [msg2,setMsg2] = useState('');
    
    const calculator = (e) => {
        e.preventDefault();
        setAns("")
        setMsg("")
        setMsg2("")
        if(no1 === ""){
            setMsg2("Enter Value Of No1")
            return
        }

        if(no2 === ""){
            setMsg2("Enter Value Of No2")
            return
        }

        if(data === ""){
            setMsg2("Select Option")
        }

        let a = parseInt(no1)
        let b = parseInt(no2)
        let c;
        if(data === "+"){
                c = a + b;
                setAns(c)
        }
        else if(data === "-"){
                c = a - b;
                setAns(c)
        }
        else if(data === "*"){
                c = a * b;
                setAns(c)
        }
        else if(data === "/"){
            if(b === 0){
                setMsg("No2 Is Not Zero")
        }
        else{
                c = a / b;
                setAns(c)
            }
                
        }
        else{
            setMsg("please select option");
        }
    }

    return(<div>
        <h1>Calculator</h1>
        <form onSubmit={calculator}>
        No1:<input type="text" onChange={(e) => {setNo1(e.target.value)}}/><br/><br/>
        No2:<input type="text" onChange={(e) => {setNo2(e.target.value)}}/><br/><br/>
        
        select Option:
        <select onChange={(e) => {setData(e.target.value)}}>
            <option value="select option">select option</option>
            <option value="+">+</option>
            <option value="-">-</option>
            <option value="*">*</option>
            <option value="/">/</option>
        </select><br/><br/>
        <button type="submit">Click Me</button><br/>
        </form>
        Your Answer Is = {ans}
        {msg}
        {msg2}
        
    </div>)
}
export default Mycalc