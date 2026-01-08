// src/App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Home from './pages/Home';
import Login from './pages/login';
import Register from "./pages/Register";
import Instructions from "./pages/Instructions";
import LayoutAdmin from './layouts/LayoutAdmin';

// Admin Pages
import DashboardAdmin from './pages/Admin/DashboardAdmin';
import DashboardDataUser from './pages/Admin/DashboardDataUser';
import DashboardDeveloper from './pages/Admin/DashboardDeveloper';
import DashboardInstruction from './pages/Admin/DashboardInstruction';
import DashboardGejala from './pages/Admin/DashboardGejala';
import Dashboardsolusi from './pages/Admin/DashboardSolusi';

// User Pages
import LayoutUser from './layouts/LayoutUser';
import DashboardDeveloperUser from './pages/User/DashboardDeveloperUser';
import DashboardKonsultasi from './pages/User/DashboardKonsultasi';
import DashboardInstructions from './pages/User/DashboardInstructions';
import DashboardDiagnosis from './pages/User/DashboardDiagnosis';
import DashboardUser from './pages/User/DashboardUser';
import DashboardGejalaSolusi from './pages/User/DashboardGejalaSolusi';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* === Halaman Publik === */}
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/instructions" element={<Instructions />} />

        {/* === Dashboard Admin === */}
        <Route
          path="/dashboard-admin"
          element={
            <ProtectedRoute allowedRole="admin">
              <LayoutAdmin>
                <DashboardAdmin />
              </LayoutAdmin>
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard-data-user"
          element={
            <ProtectedRoute allowedRole="admin">
              <LayoutAdmin>
                <DashboardDataUser />
              </LayoutAdmin>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/dashboard-instruction"
          element={
            <ProtectedRoute allowedRole="admin">
              <LayoutAdmin>
                <DashboardInstruction token={localStorage.getItem('token')}/>
              </LayoutAdmin>
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard-developer"
          element={
            <ProtectedRoute allowedRole="admin">
              <LayoutAdmin>
                <DashboardDeveloper token={localStorage.getItem('token')}/>
              </LayoutAdmin>
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard-gejala"
          element={
            <ProtectedRoute allowedRole="admin">
              <LayoutAdmin>
                <DashboardGejala token={localStorage.getItem('token')}/>
              </LayoutAdmin>
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard-solusi"
          element={
            <ProtectedRoute allowedRole="admin">
              <LayoutAdmin>
                <Dashboardsolusi token={localStorage.getItem('token')}/>
              </LayoutAdmin>
            </ProtectedRoute>
          }
        />

        {/* === Dashboard User === */}
        <Route
          path="/dashboard-user"
          element={
            <ProtectedRoute allowedRole="user">
              <LayoutUser>
                <DashboardUser />
              </LayoutUser>
            </ProtectedRoute>
          } />
          <Route path="/dashboard-gejala-solusi-user" 
          element={
            <ProtectedRoute allowedRole="user">
                <LayoutUser>
                  <DashboardGejalaSolusi />
                </LayoutUser>
              </ProtectedRoute>
          } />

        <Route path="/dashboard-developer-user" element={
            <ProtectedRoute allowedRole="user">
              <LayoutUser>               
                <DashboardDeveloperUser />
              </LayoutUser>
            </ProtectedRoute>
          } />
        
          <Route path="/dashboard-konsultasi" element={
            <ProtectedRoute allowedRole="user">
              <LayoutUser> 
                <DashboardKonsultasi />
              </LayoutUser> 
            </ProtectedRoute>
          } />

          <Route path="/dashboard-instructions" element={
            <ProtectedRoute allowedRole="user">
              <LayoutUser>
                <DashboardInstructions />
              </LayoutUser>
            </ProtectedRoute>
          } />
        
          <Route path="/dashboard-diagnosis" element={
            <ProtectedRoute allowedRole="user">
              <LayoutUser> 
                <DashboardDiagnosis />
              </LayoutUser> 
            </ProtectedRoute>
          } />

        {/* === Redirect semua route lain ke login === */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
