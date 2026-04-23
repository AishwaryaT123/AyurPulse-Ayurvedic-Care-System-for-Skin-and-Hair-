import React from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import PatientDashboard from './pages/PatientDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import NearbyShops from './pages/NearbyShops';
import ProtectedRoute from './components/ProtectedRoute';
import { Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Footer from './components/Footer';
import AiAnalysis from './pages/AiAnalysis';
import UncheckedPlans from './pages/UncheckedPlans';
import ReviewedPlans from './pages/ReviewedPlans';
import DoctorPlanEditor from './pages/DoctorPlanEditor';
import PatientRecords from './pages/PatientRecords';
import PatientPlanView from './pages/PatientPlanView';
import Chatbot from './pages/Chatbot';
import UncheckedHairPlans from './pages/UncheckedHairPlans';
import ReviewedHairPlans from './pages/ReviewedHairPlans';



const App = () => {
  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/about' element={<About />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/login' element={<Login />} />

            {/* Protected Routes for Patient */}
            <Route element={<ProtectedRoute allowedRoles={['user', 'patient']} />}>
              <Route path='/patient-dashboard' element={<PatientDashboard />} />
              <Route path='/analysis' element={<AiAnalysis />} />
              <Route path='/shops' element={<NearbyShops />} />
              <Route path='/chat' element={<Chatbot />} />
              <Route path='/patient/plan/:plan_id' element={<PatientPlanView />} />
            </Route>

            {/* Protected Routes for Doctor */}
            <Route element={<ProtectedRoute allowedRoles={['doctor']} />}>
              <Route path='/doctor-dashboard' element={<DoctorDashboard />} />
              <Route path='/doctor-dashboard/unchecked-plans' element={<UncheckedPlans />} />
              <Route path='/doctor-dashboard/reviewed-plans' element={<ReviewedPlans />} />
              <Route path='/doctor-dashboard/hair/unchecked-plans' element={<UncheckedHairPlans />} />
              <Route path='/doctor-dashboard/hair/reviewed-plans' element={<ReviewedHairPlans />} />
              <Route path='/records' element={<PatientRecords />} />
              <Route path='/doctor/plan/:plan_id' element={<DoctorPlanEditor />} />
            </Route>

          </Routes>
        </main>
      </div>
    </AuthProvider>
  );
}

export default App;
