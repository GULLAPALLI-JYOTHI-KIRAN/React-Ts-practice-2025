import  { useContext } from "react";
import { GlobalContext } from "./contextTs";

export const TestingContext=()=>{
    const {count}=useContext(GlobalContext);

    return <>
    {/* This is Global context */}
    "count"
    {count}
    </>
}