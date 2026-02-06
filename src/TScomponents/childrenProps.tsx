import { type PropsWithChildren, type ReactNode } from "react";


type PanelProps={
    title:string,
    children?:ReactNode
}

export function PanelChildren({title,children}:PanelProps){
    return<>
    <h4>{title}</h4>
    {children??<p>No content available</p>}
    </>
}

// our own created Interface extends PropsWithChildren interface that all are mandatory.

// 2-ways we can pass childrens

interface RequiredChildrenProps extends PropsWithChildren{
    title:string,
    children:ReactNode
}


export function RequiredChildrensPassingProps({title,children}:RequiredChildrenProps){
     return<>
     <hr />
    <h4>{title}</h4>
    {children??<p>No content available</p>}
    </>
}