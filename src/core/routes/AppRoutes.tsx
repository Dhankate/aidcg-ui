import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from '@modules/moduleA/pages/Home';
import UserDashboard from '@modules/moduleA/pages/UserDashboard';
import ProtectedRoute from '@shared/components/ProtectedRoute';
import Callback from '@shared/components/Callback';

const AppRoutes: React.FC = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute action="VIEW_USERS">
            <UserDashboard />
          </ProtectedRoute>
        }
      />
      <Route path="/callback" element={<Callback />} />
      <Route path="*" element={<div>404 - Page Not Found</div>} />
    </Routes>
  </BrowserRouter>
);

export default AppRoutes;
