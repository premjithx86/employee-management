import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Main from './pages/Main';
import Registration from './pages/Registration';
import Login from './pages/Login';
import Home from './pages/Home';
import AddEmployee from './pages/AddEmployee';
import ViewEmployee from './pages/ViewEmployee';
import EmployeeProfile from './pages/EmployeeProfile';




function App() {
  return (
      
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/registration" element={<Registration />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/addEmployee" element={<AddEmployee />} />
          <Route path="/viewEmployee" element={<ViewEmployee />} />
          <Route path="/profile" element={<EmployeeProfile />} />
         
        </Routes>
      </BrowserRouter>
      
     
   
    
  );
}

export default App;
