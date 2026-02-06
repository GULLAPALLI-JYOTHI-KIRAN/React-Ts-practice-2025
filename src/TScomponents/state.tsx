/* Working with UseState() in Ts React */

import { useEffect, useState } from "react";

// implicity ts will do inference when you hover tha useState(0) you will get useState<number>(0)

// explicity we you want to set useState type then syntax
// usestate<typename>(typeValue)
export const SimpleCount=()=>{
    const [count,setCount]=useState(0);
    useEffect(()=>{
        setCount(count+1)
    })
    return<>
    <hr />
    {count}
    </>
}

//useState with number
export const Counter=()=>{
    const [counter,setCounter]=useState<number>(0)

    return <>
    
    <hr />
    <button onClick={()=>setCounter(counter+1)}>Counter {counter}</button>
    
    </>
}


// useState<with objects type>

type LoadingStatus={status:"idle"}|{status:"created"}|{status:"success",data:string}|{status:"error",message:string}
export const LoadingStates=()=>{

    const [loading,setLoading]=useState<LoadingStatus>({status:"idle"})

    async function fetchedData() {
        setLoading({status:"created"})
        try{
            // Making api call
            // data is fecthing

            setLoading({status:"success",data:"Data collected"})
        }
        catch{
            setLoading({status:"error",message:"Something went Wrong"})
        }
    }
    useEffect(()=>{
        fetchedData()
    },[])
    return<>

    {loading.status=="success"&&loading.data}
    </>
}



// Don't keep null as initial Value for UseState in Ts

export const NotNullState=()=>{

    // const [someState,setSomeState]=useState(null)//this means you will set only null not other type
    const [message,setMessage]=useState<string|null>(null) //you can set string or null type either
useEffect(()=>{
    setMessage("")
})
    return<>
    
    {message}
    </>
}

