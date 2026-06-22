import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "../Home/Home";
import Signup from "../Signup/Signup";
import SignupVarify from "../Signup/SignupVarify";
import SignupNext from "../Signup/SignupNext";
import SignupForm from "../Signup/SignupForm";
import Subscription from "../SubscriptionModel/Subscription";
import ProjectSetup from "../Signup/ProjectSetup";
import NewProject from "../Signup/NewProject";
import EditProject from "../Signup/EditProject";
import Login from "../Login/Login";
import PasswordDisplay from "../Login/PasswordDisplay";
import ForgotPassword from "../Login/ForgotPassword";
import ProcessFrameCard from "./ProcessFrameCard";
import ProcessBuilder from "../Process Builder/ProcessBuilder";
import ResourceCalculatorMainBody from "../Resource Calculator/ResourceCalculatorMainBody";
import ProjectLists from "../ProjectLists/ProjectLists";
import MotionTimer from "../MotionTimer/MotionTimer";
import SelectProject from "../ExecutiveDashboard/SelectProject";
import ExecutiveDashboard from "../ExecutiveDashboard/ExecutiveDashboard";
import { CustomizedReports } from "../CustomizedReports/CustomizedReports";
import Thankyou from "./Thankyou";
import { test } from "../../test";
import EditProcess from "../EditProcess/EditProcess";
import { ResourceCalculator } from "../ResourceCalculatorNew/ResourceCalculator";
import { MoneyTalk } from "../MoneyTalk/MoneyTalk";

function Body() {
  return (
    <div
      className="min-h-screen body bg-cover"
      style={{ backgroundImage: "url('/assets/login/signup-bg.png')" }}
    >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/signup-varify" element={<SignupVarify />} />
        <Route path="/signup-next" element={<SignupNext />} />
        <Route path="/signup-form" element={<SignupForm />} />
        <Route path="/step-by-step" element={<Subscription />} />
        <Route path="/stepbystep" element={<ProcessBuilder />} />
        <Route path="/project-setup" element={<ProjectSetup />} />
        <Route path="/new-project" element={<NewProject />} />
        <Route path="/edit-project" element={<EditProject />} />
        <Route path="/login" element={<Login />} />
        <Route path="/enter-password" element={<PasswordDisplay />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/process-frame" element={<ProcessFrameCard />} />
        <Route path="/process-builder" element={<ProcessBuilder />} />
        {/* <Route
          path="/resource-calculator"
          element={<ResourceCalculatorMainBody />}
        /> */}

        <Route path="/resource-calculator" element={<ResourceCalculator />} />

        <Route path="/edit-process" element={<ProjectLists />} />

        <Route path="/money-talk" element={<MoneyTalk />} />
        <Route
          path="/edit-process/:projectId" // Accept projectId as a route parameter
          element={<EditProcess />}
        />
        <Route path="/customized-reports" element={<CustomizedReports />} />
        <Route path="/thank-you" element={<Thankyou />} />
        <Route path="/motion-timer" element={<MotionTimer />} />
        <Route path="/executive-dashboard" element={<SelectProject />} />
        <Route
          path="/executive-dashboard/:projectId"
          element={<ExecutiveDashboard />}
        />
      </Routes>
    </div>
  );
}

export default Body;
