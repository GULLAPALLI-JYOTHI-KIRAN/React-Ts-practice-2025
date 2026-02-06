import React, { useState, type ReactNode } from "react";

export type globalState={
    count:number,
    setCount:(num:number)=>void
}
export const GlobalContext=React.createContext<globalState>({
    count:10,
    setCount:()=>{}
});


export const GlobalContextProvider=({children}:{children:ReactNode})=>{
    const [count,setCount]=useState(0)
    return<GlobalContext.Provider value={{count,setCount}}>
    {children}
    </GlobalContext.Provider>
}