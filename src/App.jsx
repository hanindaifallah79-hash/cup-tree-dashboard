import DashBoredLayouts from "./layouts/DashboradLayouts";
import { BrowserRouter , Router , Route, Navigate, Routes } from "react-router-dom";
import Login from "./pages/Login";
import { useState } from "react";
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (

  <BrowserRouter>
  <Routes>
<Route element ={<Login setIsLoggedIn={setIsLoggedIn}/>} path ="/Login"></Route>
<Route path="/dashbored" element={ isLoggedIn?<DashBoredLayouts setIsLoggedIn={setIsLoggedIn} />:<Navigate to="/Login"/> }></Route>
  </Routes>
    <DashBoredLayouts/>
  </BrowserRouter>


  )
}

export default App;
