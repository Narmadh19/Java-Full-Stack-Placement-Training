import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LoginHook } from "./LoginHook";
import { Home } from "./Home";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginHook />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;