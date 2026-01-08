import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/login';
import LayoutAdmin from './layouts/LayoutAdmin';
import LayoutUser from './layouts/LayoutUser';
import Register from './pages/Register';
import Instructions from "./pages/Instructions";
import ProtectedRoute from './components/ProtectedRoute';

// Admin Pages
import DashboardAdmin from './pages/Admin/DashboardAdmin';
import DashboardDataUser from './pages/Admin/DashboardDataUser';
import DashboardDeveloper from './pages/Admin/DashboardDeveloper';
import DashboardInstruction from './pages/Admin/DashboardInstruction';
import DashboardGejala from './pages/Admin/DashboardGejala';
import DashboardSolusi from './pages/Admin/DashboardSolusi';

// User Pages
import DashboardUser from './pages/User/DashboardUser';
import DashboardGejalaSolusi from './pages/User/DashboardGejalaSolusi';
import DashboardDeveloperUser from './pages/User/DashboardDeveloperUser';
import DashboardKonsultasi from './pages/User/DashboardKonsultasi';
import DashboardDiagnosis from './pages/User/DashboardDiagnosis';
import DashboardInstructions from './pages/User/DashboardInstructions';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/instructions" element={<Instructions />} />

        {/* Admin Routes */}
        <Route path="/dashboard-admin" element={
          <ProtectedRoute allowedRole="admin">
            <DashboardAdmin />
          </ProtectedRoute>
        } />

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

        <Route path="/dashboard-instruction" element={
          <ProtectedRoute allowedRole="admin">
            <LayoutAdmin>
              <DashboardInstruction />
            </LayoutAdmin>
          </ProtectedRoute>
        } />

        <Route path="/dashboard-developer" element={
          <ProtectedRoute allowedRole="admin">
            <LayoutAdmin>
              <DashboardDeveloper />
            </LayoutAdmin>
          </ProtectedRoute>
        } />

        <Route path="/dashboard-gejala" element={
          <ProtectedRoute allowedRole="admin">
            <LayoutAdmin>
              <DashboardGejala />
            </LayoutAdmin>
          </ProtectedRoute>
        } />

        <Route path="/dashboard-solusi" element={
          <ProtectedRoute allowedRole="admin">
            <LayoutAdmin>
              <DashboardSolusi />
            </LayoutAdmin>
          </ProtectedRoute>
        } />
        
        {/* User Routes */}
        <Route path="/dashboard-user" element={
          <ProtectedRoute allowedRole="user">
              <DashboardUser />
          </ProtectedRoute>
        } />

        <Route path="/dashboard-developer-user" element={
          <ProtectedRoute allowedRole="user">
            <LayoutUser>
              <DashboardDeveloperUser />
            </LayoutUser>
          </ProtectedRoute>
        } />
        <Route path="/dashboard-gejala-solusi-user" element={
          <ProtectedRoute allowedRole="user">
            <LayoutUser>
              <DashboardGejalaSolusi />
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
        
        {/* Default redirect jika route tidak ditemukan */}
        <Route path="*" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
