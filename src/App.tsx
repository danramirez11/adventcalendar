import {  Routes, Route } from "react-router";
import { HomePage } from "./pages/Home/Home";
import { Unblock } from "./pages/Unblock/Unblock";
import { Cards } from "./pages/Cards/Cards";

function App() {

  return (
      <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/unblock" element={<Unblock/>} />
      <Route path="/cards" element={<Cards />} />
      </Routes>
  )
}

export default App
