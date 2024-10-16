import "./App.css";
import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import Header from "./components/global/Header";
import "./i18n"; 
import Body from "./components/global/Body";

function App() {
  return (
    <div className=""> 
      <Router>
        <Header />
        <Body/>
      </Router>
    </div>
  );
}

export default App;
