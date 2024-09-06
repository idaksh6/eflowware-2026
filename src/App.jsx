import "./App.css";
import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Header from "./components/global/Header";
import Signup from "./components/Signup/Signup";
import SignupVarify from "./components/Signup/SignupVarify";
import SignupNext from "./components/Signup/SignupNext";
import SignupForm from "./components/Signup/SignupForm";
import Home from "./components/Home/Home";
import Subscription from "./components/SubscriptionModel/Subscription";
import NewProject from "./components/Signup/NewProject";
import EditProject from "./components/Signup/EditProject";
import Login from "./components/Login/login";
import PasswordDisplay from "./components/Login/PasswordDisplay";
import ForgotPassword from "./components/Login/ForgotPassword";
import ProjectSetup from "./components/Signup/ProjectSetup";
import Thankyou from "./components/global/Thankyou";
import EditProcess from "./components/EditProcess/EditProcess";
import MotionTimer from "./components/MotionTimer/MotionTimer";
import { ProjectProvider } from "./contexts/api/ProjectContext";
import { IndustryProvider } from "./contexts/api/IndustryContext";
import { MotionGroupProvider } from "./contexts/api/MotionGroupContext";
import ProcessFrameCard from "./components/global/ProcessFrameCard";
import ProcessBuilder from "./components/Process Builder/ProcessBuilder";



function App() {
  return (
    <div className="">
      <Router>
       <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signup-varify" element={<SignupVarify />} />
          <Route path="/signup-next" element={<SignupNext />} />
          <Route path="/signup-form" element={<SignupForm />} />
          <Route path="/step-by-step" element={<Subscription />} />
          <Route path="/project-setup" element={<ProjectSetup />} />
          <Route path="/new-project" element={<NewProject />} />
          <Route path="/edit-project" element={<EditProject />} />
          <Route path="/login" element={<Login />} />
          <Route path="/enter-password" element={<PasswordDisplay />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/process-frame" element={<ProcessFrameCard />} />
          <Route path="/process-builder" element={<ProcessBuilder />} />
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
          <Route path="/thank-you" element={<Thankyou />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
