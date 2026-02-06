
// import type React from 'react'
import './App.css'
import { BasedonVariant } from './TScomponents/as_const'
import { PanelChildren, RequiredChildrensPassingProps } from './TScomponents/childrenProps'
import { Buttoncomp } from './TScomponents/componentsAsProps'
// import { Movie,Cinema } from './TScomponents/defaultProps'
import { EventComponet } from './TScomponents/EventinTs'
import { User } from './TScomponents/propsPassing'
import { Counter, LoadingStates, NotNullState, SimpleCount } from './TScomponents/state'
import { TestingContext } from './TScomponents/testingContext'
import { Uncontroller } from './TScomponents/Uncontrolled'
import { ButtonReducer } from './TScomponents/useReducertype'

function App() {
  return (
    <>
      <h1>React+TypeScript</h1>
      <User id={2}/>
      <User id={2} name='Ben' age={30} something={<p>Say Hello to Ben</p>}/>

      {/* <Movie/> */}
      {/* <Cinema/> */}
      <PanelChildren title='Emma Waston'/>
      <RequiredChildrensPassingProps title='Harry Potter' children={<p>Data is presenting.</p>}/>
      <RequiredChildrensPassingProps title='Harry Potter' >
        Data is passed as props children
      </RequiredChildrensPassingProps>

      <BasedonVariant label={`Jack's Parro`} variants='secondary'/>

      <Buttoncomp title='Click Me !😊😁👍👌' varitant='secondary' onClick={()=>{alert("This ComponentProps<>")}}/>

        <SimpleCount/>
        <Counter/>
        <LoadingStates/>
        <NotNullState/>
<EventComponet/>

<ButtonReducer initalValue={2} />
<Uncontroller/>
<TestingContext/>
    </>
  )
}

export default App
