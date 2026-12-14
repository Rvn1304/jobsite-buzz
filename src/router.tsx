import React, { lazy, Suspense } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import { ProtectedRoute } from "./components/ProtectedRoute";

const LandingPage = lazy(() => import("./pages/LandingPage").then(m => ({ default: m.LandingPage })));
const CandidateLogin = lazy(() => import("./pages/CandidateLogin").then(m => ({ default: m.CandidateLogin })));
const CandidateDashboard = lazy(() => import("./pages/CandidateDashboard").then(m => ({ default: m.CandidateDashboard })));
const JobSearch = lazy(() => import("./pages/JobSearch").then(m => ({ default: m.JobSearch })));
const ResumeWriting = lazy(() => import("./pages/ResumeWriting").then(m => ({ default: m.ResumeWriting })));
const UpskillRoadmap = lazy(() => import("./pages/UpskillRoadmap").then(m => ({ default: m.UpskillRoadmap })));
const RecruiterLanding = lazy(() => import("./pages/RecruiterLanding").then(m => ({ default: m.RecruiterLanding })));
const NotFound = lazy(() => import("./pages/NotFound").then(m => ({ default: m.NotFound })));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword").then(m => ({ default: m.ForgotPassword })));
const ResetPassword = lazy(() => import("./pages/ResetPassword").then(m => ({ default: m.ResetPassword })));
const UserAuth = lazy(() => import("./pages/UserAuth").then(m => ({ default: m.UserAuth })));
const About = lazy(() => import("./pages/About").then(m => ({ default: m.About })));
const Contact = lazy(() => import("./pages/Contact").then(m => ({ default: m.Contact })));
const CandidateOverview = lazy(() => import("./components/CandidateOverview").then(m => ({ default: m.CandidateOverview })));
const JobList = lazy(() => import("./components/JobList").then(m => ({ default: m.JobList })));
const JobCopilot = lazy(() => import("./pages/JobCopilot").then(m => ({ default: m.JobCopilot })));
const PlaceholderView = lazy(() => import("./components/dashboard/PlaceholderView").then(m => ({ default: m.PlaceholderView })));
const RecruiterDashboard = lazy(() => import("./pages/RecruiterDashboard").then(m => ({ default: m.RecruiterDashboard })));
const RecruiterOverview = lazy(() => import("./components/RecruiterOverview").then(m => ({ default: m.RecruiterOverview })));
const JobFeedManager = lazy(() => import("./pages/JobFeedManager").then(m => ({ default: m.JobFeedManager })));
const ATSAnalyzer = lazy(() => import("./components/ats/ATSAnalyzer").then(m => ({ default: m.ATSAnalyzer })));
const PremiumUpgrade = lazy(() => import("./pages/PremiumUpgrade").then(m => ({ default: m.PremiumUpgrade })));
const TermsAndConditions = lazy(() => import("./pages/TermsAndConditions").then(m => ({ default: m.TermsAndConditions })));
const RefundPolicy = lazy(() => import("./pages/RefundPolicy").then(m => ({ default: m.RefundPolicy })));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy").then(m => ({ default: m.PrivacyPolicy })));
const JobDetails = lazy(() => import("./pages/JobDetails").then(m => ({ default: m.JobDetails })));
const RecruiterAuth = lazy(() => import("./pages/RecruiterAuth").then(m => ({ default: m.RecruiterAuth })));
const PostJob = lazy(() => import("./pages/PostJob").then(m => ({ default: m.PostJob })));
const EditJob = lazy(() => import("./pages/EditJob").then(m => ({ default: m.EditJob })));

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen bg-gray-950 text-white">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
  </div>
);

const withSuspense = (Component: React.LazyExoticComponent<any>) => (
  <Suspense fallback={<PageLoader />}>
    <Component />
  </Suspense>
);

export const router = createBrowserRouter([
  { path: "/", element: withSuspense(LandingPage) },
  { path: "/auth", element: withSuspense(UserAuth) },
  { path: "/login", element: withSuspense(UserAuth) },
  { path: "/forgot-password", element: withSuspense(ForgotPassword) },
  { path: "/reset-password", element: withSuspense(ResetPassword) },
  { path: "/terms", element: withSuspense(TermsAndConditions) },
  { path: "/refund", element: withSuspense(RefundPolicy) },
  { path: "/privacy", element: withSuspense(PrivacyPolicy) },
  { path: "/privacy-policy", element: <Navigate to="/privacy" replace /> },
  { path: "/about", element: withSuspense(About) },
  { path: "/contact", element: withSuspense(Contact) },
  { path: "/jobs", element: withSuspense(JobSearch) },
  { path: "/jobs/:id", element: withSuspense(JobDetails) },
  
  { path: "/candidate/login", element: withSuspense(CandidateLogin) },
  { path: "/candidate/jobs", element: withSuspense(JobSearch) },
  { path: "/candidate/resume", element: withSuspense(ResumeWriting) },
  { path: "/candidate/upskill", element: withSuspense(UpskillRoadmap) },
  { path: "/ats-analyzer", element: withSuspense(ATSAnalyzer) },
  {
    element: <ProtectedRoute allowedRole="candidate" />,
    children: [
      {
        path: "/candidate/dashboard",
        element: withSuspense(CandidateDashboard),
        children: [
          { index: true, element: withSuspense(CandidateOverview) },
          { path: "jobs", element: withSuspense(JobList) },
          { path: "resume", element: withSuspense(ResumeWriting) },
          { path: "upskill", element: withSuspense(UpskillRoadmap) },
          { path: "copilot", element: withSuspense(JobCopilot) },
          { path: "profile", element: withSuspense(PlaceholderView) },
          { path: "settings", element: withSuspense(PlaceholderView) },
        ],
      },
      { path: "/upgrade", element: withSuspense(PremiumUpgrade) },
    ],
  },
  { path: "/recruiter", element: withSuspense(RecruiterLanding) },
  { path: "/recruiter/login", element: withSuspense(RecruiterAuth) },
  {
    element: <ProtectedRoute allowedRole="recruiter" />,
    children: [
      {
        path: "/recruiter-dashboard",
        element: withSuspense(RecruiterDashboard),
        children: [
          { index: true, element: withSuspense(RecruiterOverview) },
          { path: "post", element: withSuspense(PostJob) },
          { path: "edit/:id", element: withSuspense(EditJob) },
          { path: "feeds", element: withSuspense(JobFeedManager) },
          { path: "team", element: withSuspense(PlaceholderView) },
          { path: "profile", element: withSuspense(PlaceholderView) },
          { path: "settings", element: withSuspense(PlaceholderView) },
        ],
      },
    ],
  },
  { path: "*", element: withSuspense(NotFound) },
]);
