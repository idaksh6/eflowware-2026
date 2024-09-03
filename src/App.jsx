import "./App.css";
import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Header from "./components/global/Header";
import Signup from "./components/Signin/Signin";
import SigninVarify from "./components/Signin/SigninVarify";
import SigninNext from "./components/Signin/SigninNext";
import SigninForm from "./components/Signin/SigninForm";
import Home from "./components/Home/Home";
import Subscription from "./components/SubscriptionModel/Subscription";
import NewProject from "./components/Signin/NewProject";
import EditProject from "./components/Signin/EditProject";
import Login from "./components/Login/login";
import PasswordDisplay from "./components/Login/PasswordDisplay";
import ForgotPassword from "./components/Login/ForgotPassword";
import EditProcess from "./components/Main/EditProcess";
import MotionTimer from "./components/Main/MotionTimer";
import { ProjectProvider } from "./contexts/api/ProjectContext"; // Import the IndustryProvider
import { IndustryProvider } from "./contexts/api/IndustryContext"; // Import the IndustryProvider
import { MotionGroupProvider } from "./contexts/api/MotionGroupContext";

function App() {
  return (
    <div className="">
      {" "}
      {/* Wrap your application with IndustryProvider */}
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Signin" element={<Signup />} />
          <Route path="/SigninVarify" element={<SigninVarify />} />
          <Route path="/SigninNext" element={<SigninNext />} />
          <Route path="/SigninForm" element={<SigninForm />} />
          <Route path="/step-by-step" element={<Subscription />} />
          <Route path="/newProject" element={<NewProject />} />
          <Route path="/EditProject" element={<EditProject />} />
          <Route path="/login" element={<Login />} />
          <Route path="/enter-password" element={<PasswordDisplay />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          <Route
            path="/edit-process"
            element={
              <ProjectProvider>
                <EditProcess />
              </ProjectProvider>
            }
          />
          <Route
            path="/motion-timer"
            element={
              <IndustryProvider>
                <MotionGroupProvider>
                  <MotionTimer />
                </MotionGroupProvider>
              </IndustryProvider>
            }
          />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
