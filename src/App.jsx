import './App.css';
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/global/Header';
import Home from './components/Home/home';


function App() {
  return (
    <div className=''>
      <Router>
        <Routes>
          <Route path="/" element={<><Header/><Home/></>} /> 
        </Routes>
      </Router>
    </div>
  );
}

export default App;
