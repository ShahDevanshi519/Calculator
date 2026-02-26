import { useState } from "react"

function Mycalc2(){
    const [no1,setNo1] = useState('');
    const [no2,setNo2] = useState('');
    const [ans,setAns] = useState('');
    const [data,setData] = useState('');
    const [msg,setMsg] = useState('');
    const [msg2,setMsg2] = useState('');
    const calculator = (e) => {
        setAns("");
        setMsg("");
        setMsg2("");
        e.preventDefault()
        if(no1 === ""){
            setMsg("Enter No1")
            return
        }

        if(no2 === ""){
            setMsg("Enter No2")
        }

        if(data.checked === "false"){
            setMsg("Select radio button")
        }

        let a = parseInt(no1);
        let b = parseInt(no2);
        let c;

        if(data === "+"){
            c = a + b;
            setAns(c)
        }
        else if(data === "-"){
            c = a - b;
            setAns(c);
        }
        else if(data === "*"){
            c = a * b;
            setAns(c);
        }
        else if(data === "/"){
            if(b === 0){
                setMsg2("No2 Must Not Be Zero....");
            }
            else{
                c = a / b;
                setAns(c);
            }
        }
        else{
            setMsg2("Select option");
        }
    }
    return(<div>
        <h2>Second Calculator</h2>
        <form onSubmit={calculator}>
            No1:<input type="text" onChange={(e) => {setNo1(e.target.value)}}/><br/>
            No2:<input type="text" onChange={(e) => {setNo2(e.target.value)}}/><br/>
            <input type="radio" name="option" value="+" onChange={(e) => {setData(e.target.value)}}/>+
            <input type="radio" name="option" value="-" onChange={(e) => {setData(e.target.value)}}/>-
            <input type="radio" name="option" value="*" onChange={(e) => {setData(e.target.value)}}/>*
            <input type="radio" name="option" value="/" onChange={(e) => {setData(e.target.value)}}/>/<br/><br/>
            <button type="submit">Click Me</button><br/>
        </form>
        {ans}
        {msg}
        {msg2}
    </div>)
}

export default Mycalc2