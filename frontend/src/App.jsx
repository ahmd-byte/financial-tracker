import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast'; // Import Toaster
import LoginPage from './pages/Auth/LoginPage.jsx'; // Ensure .jsx extension
import RegisterPage from './pages/Auth/RegisterPage.jsx'; // Ensure .jsx extension
import DashboardPage from './pages/DashboardPage.jsx'; // Ensure .jsx extension
import TransactionsPage from './pages/TransactionsPage.jsx'; // Ensure .jsx extension
import BudgetPlannerPage from './pages/BudgetPlannerPage.jsx'; // Ensure .jsx extension
import ProfileSettingsPage from './pages/ProfileSettingsPage.jsx'; // Ensure .jsx extension
import MainLayout from './components/layout/MainLayout.jsx'; // Ensure .jsx extension

function App() {
  // For now, we're allowing all routes. In production, implement auth context
  // to check if user is logged in and redirect accordingly
  
  return (
    <Router>
      {/* Toaster component for global notifications */}
      <Toaster
        position="top-right"
        reverseOrder={false}
        gutter={8}
        containerClassName=""
        containerStyle={{}}
        toastOptions={{
          className: '',
          duration: 3000,
          style: {
            background: '#fff',
            color: '#333',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            borderRadius: '8px',
            padding: '16px',
            fontSize: '15px',
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: '#6B9080', // Your primary green
              secondary: '#FFFAEE',
            },
          },
          error: {
            duration: 4000,
            iconTheme: {
              primary: '#F28482', // Your accent red
              secondary: '#FFFAEE',
            },
          },
        }}
      />

      <Routes>
        {/* Default route - redirect to login */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        {/* Public Routes - Login and Register pages */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Authenticated Routes - Wrapped in MainLayout with Navigation */}
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/transactions" element={<TransactionsPage />} />
          <Route path="/budget" element={<BudgetPlannerPage />} />
          <Route path="/profile" element={<ProfileSettingsPage />} />
        </Route>

        {/* Catch all unknown routes - redirect to login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;