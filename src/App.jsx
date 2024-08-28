import './App.css';
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/global/Header';
import Signup from './components/Signin/Signin';
import SigninVarify from './components/Signin/SigninVarify';
import SigninNext from './components/Signin/SigninNext';
import SigninForm from './components/Signin/SigninForm';
import Home from './components/Home/home';
import Subscription from './components/SubscriptionModel/Subscription';

function App() {
  return (
    <div className=''>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Signin" element={<Signup />} />
          <Route path="/SigninVarify" element={<SigninVarify />} />
          <Route path="/SigninNext" element={<SigninNext />} />
          <Route path="/SigninForm" element={<SigninForm />} />
          <Route path="/step-by-step" element={<Subscription />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
