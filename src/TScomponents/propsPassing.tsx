import  { type ReactNode } from "react";


interface UserData{
    id:number,
    name?:string,
    age?:number,
    something?:ReactNode
}

/* React Props::
Whenever  you want to save any data you can use interface.

In the interface also we created optional special property called something which is optional and each ReactNode type. 
If we go to the definition of ReactNode type you will see we can pass team number any react element into it


After creating the interface just pass the props to that user compound as we just pass to a function

*/

export const User=({id,name,age,something}:UserData)=>{

    return <>
    <h2>#{id}</h2>
    <p>{name}</p>
    <p>{age}</p>
    {something?<p>{something}</p>:""}
    </>
}