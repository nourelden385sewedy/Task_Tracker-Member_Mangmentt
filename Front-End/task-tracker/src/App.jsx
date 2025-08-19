import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import MainLayout from "./Components/MainLayout";
import PageWrapper from "./Components/PageWrapper"

import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import TaskDashboard from "./Pages/TaskDashboard";
import Profile from "./Pages/Profile";
import Notifications from "./Pages/Notifications";
import Members from "./Pages/Members";
import AccessDenied from "./Popups/AccessDenied";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { USER_ROLES } from "./types";

function ProtectedRoute({ approvedRoles, children }) {
  const { user, isAuthenticated } = useAuth();
  
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  
  if (approvedRoles && !approvedRoles.includes(user.role)) {
    return <Navigate to="/access-denied" replace />;
  }
  
  return children;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Public */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute approvedRoles={[USER_ROLES.STUDENT, USER_ROLES.TEACHER, USER_ROLES.ADMIN]}>
              <MainLayout><PageWrapper><TaskDashboard/></PageWrapper></MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/members"
          element={
            <ProtectedRoute approvedRoles={[USER_ROLES.TEACHER, USER_ROLES.ADMIN]}>
              <MainLayout><PageWrapper><Members/></PageWrapper></MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute approvedRoles={[USER_ROLES.STUDENT, USER_ROLES.TEACHER, USER_ROLES.ADMIN]}>
              <MainLayout><PageWrapper><Profile /></PageWrapper></MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/notifications"
          element={
            <ProtectedRoute approvedRoles={[USER_ROLES.STUDENT, USER_ROLES.TEACHER, USER_ROLES.ADMIN]}>
              <MainLayout><PageWrapper><Notifications/></PageWrapper></MainLayout>
            </ProtectedRoute>
          }
        />

        {/* Access Denied */}
        <Route path="/access-denied" element={<AccessDenied />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AnimatedRoutes />
      </Router>
    </AuthProvider>
  );
}
