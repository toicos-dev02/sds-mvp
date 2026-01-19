import { Route, Routes } from "react-router-dom"
import DemoSelect from "./pages/DemoSelect"
import DemoDashboard from "./pages/DemoDashboard"

const App = () => {

  return (
    <Routes>
      <Route path="/" element={<DemoSelect />}/>
      <Route path="/dashboard/:aptId" element={<DemoDashboard />}/>
    </Routes>
  )
}

export default App
