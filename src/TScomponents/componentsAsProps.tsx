import  { type ComponentProps, type CSSProperties } from "react";


/* Component Props in Ts React */

/* when you want to create a resusable component using tsReact we are having ComponentProps<"typeofcomponent like button or other tags...">type this will having all js properties.
Here we methoded as button so all properties of a button your pass as props
and if you want extra properties we are combining with other object then using intersection. */
type ButtonProps=ComponentProps<"button"> //if you specify it's h1 tag then all DOM properties will applied with this components

type ButtonType=ButtonProps & {title:string,varitant?:"primary"|"secondary"}

//Here in this component we passing extra props like title and varitant along with style and other rest of the properties of a button by destruction it will passing a props
export const Buttoncomp=({title,varitant="primary",style,...rest}:ButtonType)=>{
// Here we specifying type of baseStyle variable is cssProperties as allowing it having all css properties will apply for a Html element
    const baseStyle:CSSProperties={
        padding:"10px",backgroundColor:"yellowgreen"
    }
    return <>
{/* {...rest} means rest of the propertie this component having like onClick value, target other etc... */}

    <hr />
    <button style={{...baseStyle,...style}} {...rest}>{title}</button>
    </>
}

/* whenever this component mount in App.jsx we are will extra props (what ever you specified in declaration) and also that component like here we make that component as button all button related properties  and we pass styles as well. */