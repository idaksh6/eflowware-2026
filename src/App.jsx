import './App.css';
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/global/Header';
import Home from './components/Home/Home';
import Signup from './components/Signin/Signin';
import SigninVarify from './components/Signin/SigninVarify';
import SigninNext from './components/Signin/SigninNext';
import SigninForm from './components/Signin/SigninForm';


function App() {
  return (
    <div className=''>
      <Router>
        <Routes>
          <Route path="/" element={<><Header/><Home/></>} /> 
          <Route path="/Signin" element={<><Header/><Signup/></>} /> 
          <Route path="/SigninVarify" element={<><Header/><SigninVarify/></>} />
          <Route path="/SigninNext" element={<><Header/><SigninNext/></>} /> 
          <Route path="/SigninForm" element={<><Header/><SigninForm/></>} /> 
        </Routes>
      </Router>
    </div>
  );
}

export default App;
