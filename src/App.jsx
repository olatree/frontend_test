import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import FizzBuzz from "./FizzBuzz";
import ReverseString from "./ReverseString";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fizz" element={<FizzBuzz />} />
        <Route path="/reversed" element={<ReverseString />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;