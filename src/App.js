import './App.css';
import Login from './Login';
import Addemp from './Addemp';
import Viewall from './Viewall';
import Register from './Register';
import ViewOne from './ViewOne';
import Showemp from './Showemp';
import Modemp from './Modemp';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div className='App'>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/viewall" element={<Viewall/>}/>
        <Route path="/viewone/:id" element={<ViewOne/>}/>
        <Route path="/mod/:id" element={<Modemp/>}/>
        <Route path="/Addemp"element={<Addemp/>}/>
        <Route path="/showemp/:id" element={<Showemp/>}/> 
        
        
      </Routes>
    </BrowserRouter>
    </div>
  );
}

export default App;