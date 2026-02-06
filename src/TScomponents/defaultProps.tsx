// import  { type ReactNode } from "react";

// one way to passing default props

type Film={
    id:string,
    name:string,
    cost?:number|string,
    rating:string,
   readonly releaseDate:Date
}

export const Movie=({id='1',name="RajaSabh",cost="300cr",rating="3.5 OutOf Five",releaseDate=new Date()}:Film)=>{
    return<>
    <hr />
    <h1>{id}</h1>

    <h2>{name}</h2>
    <h3>{cost}</h3>

    <h4>{rating}</h4>
    <h5>{`${releaseDate}`}</h5>
    <hr />
    
    </>
}
type OldFilm={
    id:string,
    name:string,
    cost?:number|string,
    rating?:string,
   readonly releaseDate?:Date
}


//second way
export const Cinema=(props:OldFilm)=>{
    const {id="23",name="Alluri Sita Rama Raju",cost="50L",rating="5/5",releaseDate=new Date()}=props
    return<>
    <h1>{id}</h1>

    <h2>{name}</h2>
    <h3>{cost}</h3>

    <h4>{rating}</h4>
    <h5>{`${releaseDate}`}</h5>
    <hr />
    
    </>
}