import Navbar from "./Navbar";
import {BrowserRouter, Route, Routes} from "react-router-dom"
import Home from "./pages/Home";
import Burger from "./pages/Burger";
import Dosa from "./pages/Dosa";
import Momos from "./pages/Momos";
import Pasta from "./pages/Pasta";
import Pizza from "./pages/Pizza";
import Samosa from "./pages/Samosa";
import Tikki from "./pages/Tikki";
export default function App() {
  return (
   <>
   


   <BrowserRouter>
   <Navbar/>
   <Routes>
    <Route  path="/"  element={<Home/>}/>
    <Route  path="/burger"  element={<Burger/>}/>
    <Route  path="/dosa"  element={<Dosa/>}/>
    <Route  path="/momos"  element={<Momos/>}/>
    <Route  path="/pasta"  element={<Pasta/>}/>
    <Route  path="/pizza"  element={<Pizza/>}/>
    <Route  path="/samosa"  element={<Samosa/>}/>
    <Route  path="/tikki"  element={<Tikki/>}/>


   </Routes>
   </BrowserRouter>
   </>
  )
}
