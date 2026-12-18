import {Welcome} from "./01_Welcome"
import {Button} from "./02_Button"
import {Hello, HelloWithoutJSX} from "./03_Hello"
import './App.css'
import { Card, CardWithoutJSX} from "./04_Card"
import { UserProfile } from "./05_UserProfile"
import { CandidateProfile } from "./07_CandidateProfile"
import { Product } from "./08_Product"

function App() {
  return (
      <div>
        <Product title="Gaming Laptop" price={1299.99} inStock={true} categories={["Electronics", "Computer", "Gaming"]} />
        <Welcome name="Bruce" alias="Batman" />
        <Welcome name="Clark" alias="Superman"/>
        <Welcome name="Diana" alias="Wonder Woman" />
        <CandidateProfile/>
        <Hello/>
        <UserProfile/>
        <HelloWithoutJSX/>
        <Button/>

        <Card/>
        <CardWithoutJSX/>
      </div>
  )
}

export default App;
