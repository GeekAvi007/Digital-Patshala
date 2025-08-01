
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css'
import { Home } from './components/Home.jsx'
import About from './components/About'
import Courses from './components/Courses'

function App() {


   return (
    <>
      <Routes>
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />

      </Routes>
    </>
  );
}

export default App
