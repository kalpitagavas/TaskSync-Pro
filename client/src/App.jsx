import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Register from './pages/Register';
import { Toaster } from 'react-hot-toast';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

function App() {
  return (
   <div>
    <Toaster
    position='top-center'
    toastOptions={{duration:3000,style:{background:'#b97836',color:'#fff'}}}/>
    <Routes>
      <Route path="/register" element={<Register/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/dashboard" element={<Dashboard/>}/>
    </Routes>
   </div>
  );
}

export default App;