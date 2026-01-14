import { Routes, Route, Link } from "react-router-dom";
import Home from "./page/Home";
import About from "./Componets/About";
import Experince from "./Componets/Experince";
import Hotel from "./Componets/Hotel";

function App() {
  return (
    <>
     

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/Expernice" element={<Experince />} />
        <Route path="/Hotel" element={<Hotel />} />
      </Routes>
    </>
  );
}

export default App;
