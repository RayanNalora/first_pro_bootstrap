import Button from "./components/Button/Button"
import NavBar from "./components/NavBar/NavBar"
import Taypograph from "./components/Taypograph/Taypograph"


function App() {

  return (
    <div className="bg-warning-subtle">
      <NavBar />
      <div className="container">
        <Button
        name="New Collection 2026"
        />
        <Taypograph/>
        <div className=" d-flex justify-content-between" style={{ maxWidth:"350px"}}>
          <Button
          name="shop new!"
          />
          <Button
          name="view look book"
          />
        </div>
      </div>
    </div>

  )
}

export default App
