import { useState } from "react"

export default function BatsMan(){
    
    const [count,setcount]=useState(0);
    const [six,setSix]=useState(0);
    const handleSingle=()=>{
        let updatedRun=count+1;
        setcount(updatedRun);
    }
    const handleFour=()=>{
        let updatedRun=count+4;
        setcount(updatedRun);
    }
    const handleSix=()=>{
        const updatedSix=six+1;
        setSix(updatedSix);
        const updatedRun=count+6;
        setcount(updatedRun);
    }
    return(
        <div>
            {
                count>=50 && <h1>Congratulations for Half Century</h1>
                
                
            }
            {
                count>=100 && <h1>Congratulations for Century</h1>
            }
            <h2>Batting: Bangladesh</h2>
            <h1>Score: {count}</h1>
            <h3>Six Count: {six}</h3>
            <button onClick={handleSingle}>Single</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}