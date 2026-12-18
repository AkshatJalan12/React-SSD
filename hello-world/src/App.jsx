import {Welcome} from "./01_Welcome"
import {Button} from "./02_Button"
import {Hello, HelloWithoutJSX} from "./03_Hello"
import './App.css'
import { Card, CardWithoutJSX} from "./04_Card"
import { UserProfile } from "./05_UserProfile"
import { CandidateProfile } from "./07_CandidateProfile"
import { Product } from "./08_Product"
import { Greeting } from "./09_Greeting"
import { CardWrapper } from "./12_CardWrapper"
import { UserDetails } from "./13_UserDeatils"
import { ProductList } from "./14_ProductLists"
import { Alert } from "./15_Alert"
import { NewButton } from "./16_NewButton"

function App() {
  return (
      <div>
        <Alert>Your changes has been saved!</Alert>
        <Alert type="error">Something went wrong!</Alert>
        <NewButton/>

        <ProductList />

        <UserDetails name="Bruce Wayne" isOnline = {true} isPremium={true} isNewUser={true} role="VIP"/>
        <UserDetails name="Clark Kent" isOnline = {false} role="VIP"/>
        <UserDetails name="Akshat Jalan" isOnline = {false} hideOffline={true}/>

        <CardWrapper title="User Profile">
            <p>Bruce Wayne</p>
            <p>batman@jl.com</p>
            <button>Edit Profile</button>
        </CardWrapper>

        <Greeting name="Bruce" message="Good morning" />
        <Greeting name="Clark" />
        <Greeting message="Welcome" />
        <Greeting />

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
