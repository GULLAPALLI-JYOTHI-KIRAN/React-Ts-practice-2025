/* Events in Ts */

import React, { useState, type ChangeEvent, /* type FormEvent */ } from "react";

export const EventComponet=()=>{
    const [count,setCount]=useState<number>(0);
    const [text,setText]=useState<string>("");
// here we are using event paramter on handler function by default event will be any but We need to specify event type that specify the event is handling that here handleClickEvent handler dealing with MouseEvent<where this mouse evnt occur on a button or div  or other>
    function handleClickEvent(event:React.MouseEvent<HTMLButtonElement>){
        event.preventDefault()
        console.log(event);
        setCount(count+1)
        

    }

    function handleChangeEvent(event:ChangeEvent<HTMLInputElement>){
        setText(event.target.value)
    }

    function handlebackendEvent(event:React.SubmitEvent<HTMLFormElement>){
        console.log(event);
        
    }
    return<>
    <hr />
    <form onSubmit={handlebackendEvent} >
    <input type="text" value={text} onChange={handleChangeEvent}/>
    <button type="submit" onClick={handleClickEvent}>Click Me {count}</button>

    </form>
    </>
}