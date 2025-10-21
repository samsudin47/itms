import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import LoginPage from "./pages/LoginPage";
import SimpleLoginTest from "./pages/SimpleLoginTest";
import TestPage from "./pages/TestPage";
import SimpleTest from "./pages/SimpleTest";
import DashboardPage from "./pages/DashboardPage";
import ProfilePage from "./pages/ProfilePage";
import OrganizationPage from "./pages/OrganizationPage";
import TalentManagementPage from "./pages/TalentManagementPage";
import TalentPage from "./pages/TalentPage";
import TalentSourcePage from "./pages/TalentSourcePage";
import TalentClassificationPage from "./pages/TalentClassificationPage";
import TalentFinalizationPage from "./pages/TalentFinalizationPage";
import CareerPage from "./pages/CareerPage";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes - Only Login */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/test" element={<SimpleTest />} />

          {/* Protected Routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="home" element={<DashboardPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="organization" element={<OrganizationPage />} />
            <Route path="dashboard" element={<TalentPage />} />
            <Route
              path="talent-management"
              element={<TalentManagementPage />}
            />
            <Route path="talent/source" element={<TalentSourcePage />} />
            <Route
              path="talent/classification"
              element={<TalentClassificationPage />}
            />
            <Route
              path="talent/finalization"
              element={<TalentFinalizationPage />}
            />
            <Route path="career" element={<CareerPage />} />
          </Route>

          {/* Development/Test Routes - Also Protected */}
          <Route
            path="/simple-login"
            element={
              <ProtectedRoute>
                <SimpleLoginTest />
              </ProtectedRoute>
            }
          />
          <Route
            path="/test"
            element={
              <ProtectedRoute>
                <TestPage />
              </ProtectedRoute>
            }
          />

          {/* Catch all route - Redirect to dashboard if authenticated, login if not */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
