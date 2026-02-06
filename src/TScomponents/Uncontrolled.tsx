/* Uncontroller states values With Ts */

import React, { useRef } from "react";


function getString(fd:FormData,k:string):string|null{
    const res=fd.get(k)
    return  typeof res=="string"?res:null
}

function getNumber(fd:FormData,k:string):number|null{

    const checkStringValue=getString(fd,k);
    if(typeof checkStringValue=="string") return null

    const convertToNumber=Number(checkStringValue)
    return Number.isFinite(convertToNumber)?convertToNumber:null
}
export function Uncontroller(){
    const formRef=useRef<HTMLFormElement|null>(null)
function handleUncontroller(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault();

    const fd=new FormData(e.currentTarget)
    const nameValueString=getString(fd,"name")
    const ageValueNumber=getNumber(fd,"age")
    console.log(nameValueString);
    console.log(ageValueNumber);
    

    console.log(formRef);
    
}
    return<>
    <form onSubmit={handleUncontroller} ref={formRef}>
    <input type="text" name="name" defaultValue={"Guest"}/>
    <input type="number" name="age" defaultValue={20} min={0}/>
    <button>Submit</button>
    </form>
    </>
}