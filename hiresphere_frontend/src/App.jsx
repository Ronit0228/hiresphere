// import React from 'react'

import { BrowserRouter, Route, Routes } from "react-router-dom"
import HomePage from "./pages/HomePage"
import LoginPage from "./pages/LoginPage"
import SignUpPage from "./pages/SignUpPage"
import MainLayout from "./MainLayout"
import OtpPage from "./pages/OtpPage"
import OAuthSuccessPage from "./pages/OAuthSuccessPage"
import CandidateDashboard from "./pages/CandidateDashboard"
import RecruiterDashboard from "./pages/RecruiterDashboard"
import AboutPage from "./pages/AboutPage"
import JobsPage from "./pages/JobsPage"
import CandidatesPage from "./pages/CandidatesPage"
import { Toaster } from "react-hot-toast"
import UserProfile from "./components/candidateDashboard/UserProfile"
import Applications from "./components/candidateDashboard/application/Applications"
import SavedJobs from "./components/candidateDashboard/savedjobs/SavedJobs"
import CompaniesPage from "./pages/CompaniesPage"
import Projects from "./components/candidateDashboard/projects/Projects"
import Blogs from "./components/candidateDashboard/blogs/Blogs"
import BlogsPage from "./pages/BlogsPage"
import CandidateProfilePage from "./components/candidatepage/CandidateProfilePage"
import ProjectsPage from "./pages/ProjectsPage"
import ProjectPageDashboard from "./components/candidateDashboard/projects/ProjectPageDashboard"
import BlogPageDashboard from "./components/candidateDashboard/blogs/BlogPageDashboard"
import PostedJobs from "./components/recruiterDashboard/postedjobs/PostedJobs"
import CompanyProfilePage from "./components/companypage/CompanyProfilePage"
import JobDetailPage from "./components/recruiterDashboard/JobDetailPage"
import Application from "./components/recruiterDashboard/application/Application"
import PrivateRoute from "./routes/PrivateRoute"

const App = () => {
  return (
    <div>
      <Toaster
          position="top-center"
          toastOptions={{
              duration: 3000,
              style: {
                  background: "#002745",
                  color: "#fff",
                  fontFamily: "Poppins",
              },
          }}
      />
      <BrowserRouter>
        <Routes>
          {/* Pages with Navbar + Footer */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />

            <Route path="/about" element={<AboutPage />} />
            <Route path="/jobs" element={<JobsPage />} />
            <Route path="/candidates" element={<CandidatesPage />} />
            <Route path="/companies" element={<CompaniesPage />} />
            <Route path="/blogs" element={<BlogsPage />} />
            <Route path="/projects" element={<ProjectsPage />} />

            <Route element={<PrivateRoute />} >
              <Route path="/candidate/dashboard" element={<CandidateDashboard />} >
                <Route index path="/candidate/dashboard/profile" element={<UserProfile />} />
                <Route path="applications" element={<Applications />} />
                <Route path="savedjobs" element={<SavedJobs />} />
                <Route path="projects" element={<Projects />} />
                <Route path="blogs" element={<Blogs />} />
              </Route>

              <Route path="/recruiter/dashboard" element={<RecruiterDashboard />} >
                <Route index path="/recruiter/dashboard/profile" element={<UserProfile />} />
                <Route index path="/recruiter/dashboard/application" element={<Application />} /> 
                <Route path="posted-jobs" element={<PostedJobs />} />
                <Route path="blogs" element={<Blogs />} />
              </Route>
            </Route>

            <Route path="/candidate/:id" element={<CandidateProfilePage />} />
            <Route path="/company/:id" element={<CompanyProfilePage />} />
            <Route path="/project-detail/:id" element={<ProjectPageDashboard />} />
            <Route path="/blog-detail/:id" element={<BlogPageDashboard />} />
            <Route path="/job-detail/:id" element={<JobDetailPage />} />
          </Route>

          {/* Pages without Navbar + Footer */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/signup/verify" element={<OtpPage />} />
          <Route path="/oauth-success" element={<OAuthSuccessPage />} />
          
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App;