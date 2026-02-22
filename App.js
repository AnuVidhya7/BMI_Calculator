import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Transport/Header";
import Navbar from "./Transport/Navbar";
import Cars from "./Transport/Cars";
import Bikes from "./Transport/Bikes";
import Trucks from "./Transport/Trucks";
import BMI from "./Components/BMI";

function App() {
  return (
  /* <Router>
      <Header />
      <Navbar />

      <Routes>
        <Route path="/" element={<Cars />} />
        <Route path="/Car" element={<Cars />} />
        <Route path="/Bike" element={<Bikes />} />
        <Route path="/Truck" element={<Trucks />} />
      </Routes>
    </Router>*/
    <BMI/>
  );
}

export default App;
