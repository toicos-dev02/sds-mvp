import { Route, Routes } from "react-router-dom"
import DemoSelect from "./pages/DemoSelect"

const App = () => {

  return (
    <Routes>
      <Route path="/" element={<DemoSelect />}/>
    </Routes>
  )
}

export default App
