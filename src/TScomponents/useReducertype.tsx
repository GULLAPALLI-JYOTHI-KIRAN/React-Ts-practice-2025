import  { useReducer, type Dispatch } from "react";

type ReducerState={
    initalValue:number,
    step:number
}
type Action={
    type:"INCREMENTAL"
}|{type:"DECREMENTAL"}|{type:"RESET",to?:number}|{type:"DOUBLEFROMCHILDDISPACTCH" ,mul?:number}

function reducer(state:ReducerState,action:Action):ReducerState{
switch(action.type){
    case "INCREMENTAL":
        return {...state,initalValue:state.initalValue+state.step }
    case "DECREMENTAL":
        return {...state,initalValue:state.initalValue-state.step }
    case "RESET":
        return {...state,initalValue:action.to??0 }
    case "DOUBLEFROMCHILDDISPACTCH":
        return{...state,initalValue:state.initalValue*(action.mul?? 2)}
    default:
        return state
}
}
function init(initalValue:number):ReducerState{
    return{
        initalValue:initalValue,
        step:1
    }
}

export const ButtonReducer=({initalValue=0}:{initalValue?:number})=>{
const [state,dispatch]=useReducer(reducer,initalValue,init)

return<>
<hr />
{state.initalValue}
<br />
<button onClick={()=>dispatch({type:"INCREMENTAL"})}>Increment</button>
<button onClick={()=>dispatch({type:"DECREMENTAL"})}>Decrement</button>
<button onClick={()=>dispatch({type:"RESET",to:1})}>Reset</button>

{/* If you want to pass a dispatcher to a child component via props then */}
<PassingDispatchInChildComp dispatch={dispatch}/>
<hr />
</>
}

// We need to create a dispatch type by providing that its action then pass it into the child component as a prop
type dispactType=Dispatch<Action>
export const PassingDispatchInChildComp=({dispatch}:{dispatch:dispactType})=>{
    return<>
    <button onClick={()=>dispatch({type:"DOUBLEFROMCHILDDISPACTCH",mul:3})}>Double the Number</button>
    </>
}