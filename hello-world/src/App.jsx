import {Welcome} from "./Welcome"
import {Button} from "./Button"
import {Hello, HelloWithoutJSX} from "./Hello"
import './App.css'
import { Card, CardWithoutJSX} from "./Card"

function App() {
  return (
      <div>
        <Hello/>
        <HelloWithoutJSX/>
        <Welcome />
        <Button/>

        <Card/>
        <CardWithoutJSX/>
      </div>
  )
}

export default App;
