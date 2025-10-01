import React, { useState } from "react";
import './CounterApp.css';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import RestoreIcon from '@mui/icons-material/Restore';


function CounterApp () { 

    const [count, setCount] = useState(0);

    const incrementCount = () => setCount((precount)=> precount +1);
    const decrementCount = () => setCount((precount)=>precount-1);
    const reset = () => setCount(0);

    return ( 
        <div className="container">
            <div className="counter-app">
                <div className="header"><h1>Counter App</h1></div>
                <div className="display-count"> <h2>{count}</h2> </div>
                <div className="btn-values">
                <Button className="btn-align" variant="contained" onClick={incrementCount}><AddIcon /> </Button>
                <Button variant="contained" onClick={decrementCount}><RemoveIcon /></Button>
                <Button variant="contained" className="reset" onClick={reset}><RestoreIcon /></Button>
                </div>

            </div>
        </div>
    )

}

export default CounterApp;