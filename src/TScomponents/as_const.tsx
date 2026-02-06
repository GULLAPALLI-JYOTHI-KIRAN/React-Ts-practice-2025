import React from "react";


const Variants=["primary","secondary","ghost"] as const
// “Take the values inside the Variants array and convert them into a union type.”

/* const Variants = ["primary", "secondary", "ghost"] as const
//           ↓
typeof Variants
//           ↓
readonly ["primary", "secondary", "ghost"]
//           ↓
[number]
//           ↓
type VARIANTS="primary" | "secondary" | "ghost"
 */
type VARIANTS=(typeof Variants)[number]

type BasedONProps={
    label:string,
    variants:VARIANTS
}

export function BasedonVariant({label,variants="primary"}:BasedONProps){
// here we are creating Records type where keys are finite and thier values are React.CSSProperties
    const style:Record<VARIANTS,React.CSSProperties>={
        "primary":{
            backgroundColor:"Red"
        },
        "secondary":{
            backgroundColor:"Green"
        },
        "ghost":{
            backgroundColor:"yellow"
        }

    }

    return<>
    <hr />
    <strong style={style[variants]}>{label}</strong>
    </>
}