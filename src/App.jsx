import "./App.css";
import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Header from "./components/global/Header";
import Signup from "./components/Signup/Signup";
import SignupVarify from "./components/Signup/SignupVarify";
import SignupNext from "./components/Signup/SignupNext";
import SignupForm from "./components/Signup/SignupForm";
import Home from "./components/Home/Home";
import Subscription from "./components/SubscriptionModel/Subscription";
import NewProject from "./components/Signup/NewProject";
import EditProject from "./components/Signup/EditProject";
import Login from "./components/Login/Login";
import PasswordDisplay from "./components/Login/PasswordDisplay";
import ForgotPassword from "./components/Login/ForgotPassword";
import ProjectSetup from "./components/Signup/ProjectSetup";
import Thankyou from "./components/global/Thankyou";
import ProjectLists from "./components/ProjectLists/ProjectLists";
import MotionTimer from "./components/MotionTimer/MotionTimer";
import { MotionTimerProvider } from "./contexts/api/MotionTimerContext";
import { ProcessBuilderProvider } from "./contexts/api/ProcessBuilderContext";
import ProcessFrameCard from "./components/global/ProcessFrameCard";
import ProcessBuilder from "./components/Process Builder/ProcessBuilder";
import ExecutiveDashboard from "./components/ExecutiveDashboard/ExecutiveDashboard";
import SelectProject from "./components/ExecutiveDashboard/SelectProject";
import { ExecutiveDashboardProvider } from "./contexts/api/ExecutiveDashboardContext";
import { CustomizedReports } from "./components/CustomizedReports/CustomizedReports";
import { test } from "./test";
import "./i18n"; // Import your i18n configuration
import StepByStep from "./components/StepByStep/StepByStepSetUp";
import ResourceCalculatorMainBody from "./components/Resource Calculator/ResourceCalculatorMainBody";
import { EditProcess } from "./components/EditProcess/EditProcess";

// Define your router with the loader
// const router = createBrowserRouter([
//   {
//     path: "/executive-dashboard",
//     element: <SelectProject />,
//     loader: test, // Attach the loader function
//   },
// ]);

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

          {/* NEW ROUTE */}
          <Route path="/stepbystep" element={<ProcessBuilder />} />

          <Route path="/project-setup" element={<ProjectSetup />} />
          <Route path="/new-project" element={<NewProject />} />
          <Route path="/edit-project" element={<EditProject />} />
          <Route path="/login" element={<Login />} />
          <Route path="/enter-password" element={<PasswordDisplay />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/process-frame" element={<ProcessFrameCard />} />
          <Route path="/process-builder" element={<ProcessBuilder />} />
          <Route
            path="/resource-calculator"
            element={<ResourceCalculatorMainBody />}
          />

          <Route
            path="/edit-process"
            element={
              <ProcessBuilderProvider>
                <ProjectLists />
              </ProcessBuilderProvider>
            }
          />

          <Route
            path="/edit-process/:projectId" // Accept projectId as a route parameter
            element={<EditProcess />}
          />

          <Route
            path="/motion-timer"
            element={
              <MotionTimerProvider>
                <MotionTimer />
              </MotionTimerProvider>
            }
          />

          <Route
            path="/executive-dashboard"
            element={<SelectProject />}
            loader={test}
          />

          <Route
            path="/executive-dashboard/:projectId"
            element={
              <ExecutiveDashboardProvider>
                <ExecutiveDashboard />
              </ExecutiveDashboardProvider>
            }
          />

          {/* <Route path="/customized-reports" element={<CustomizedReports />} /> */}

          <Route path="/thank-you" element={<Thankyou />} />
        </Routes>
      </Router>
    </div>
  );
}

// const App = () => {
//   return (
//     <RouterProvider router={router}>
//       {/* Your app content goes here */}
//     </RouterProvider>
//   );
// };

export default App;
