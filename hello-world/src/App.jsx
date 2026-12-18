import {Welcome} from "./01_Welcome"
import {Button} from "./02_Button"
import {Hello, HelloWithoutJSX} from "./03_Hello"
import './App.css'
import { Card, CardWithoutJSX} from "./04_Card"
import { UserProfile } from "./05_UserProfile"
import { CandidateProfile } from "./07_CandidateProfile"

function App() {
  return (
      <div>
        <CandidateProfile/>
        <Hello/>
        <UserProfile/>
        <HelloWithoutJSX/>
        <Welcome />
        <Button/>

        <Card/>
        <CardWithoutJSX/>
      </div>
  )
}

export default App;
