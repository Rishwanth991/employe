import './App.css';
import Login from './Login';
import Addemp from './Addemp';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div >
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/addemp" element={<Addemp />} />
      </Routes>
    </BrowserRouter>
    </div>
  );
}

export default App;