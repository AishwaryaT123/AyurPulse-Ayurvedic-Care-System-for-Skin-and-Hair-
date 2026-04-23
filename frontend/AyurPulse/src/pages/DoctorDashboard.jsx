import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function DoctorDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="p-8 my-16 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-emerald-800">Doctor Dashboard</h1>
      </div>

      <div className="bg-white p-6 shadow-md rounded-xl mb-6">
        <h2 className="text-xl font-semibold mb-2">Welcome, Dr. {user?.full_name || 'Doctor'}!</h2>
        <p className="text-gray-600">Specialization: {user?.specialization || 'Not set'}</p>
        <p className="text-gray-600">Email: {user?.email}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <div className="bg-white p-6 shadow-md rounded-xl flex flex-col justify-between items-start border-l-4 border-orange-500 hover:shadow-lg transition cursor-pointer" onClick={() => navigate('/doctor-dashboard/unchecked-plans')}>
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Unchecked Plans (Skin)</h3>
            <p className="text-sm text-gray-500 mb-4">View and review newly generated AI plans from patients seeking your specialization.</p>
          </div>
          <button className="text-orange-600 font-semibold hover:text-orange-800 mt-2">View Pending →</button>
        </div>

        <div className="bg-white p-6 shadow-md rounded-xl flex flex-col justify-between items-start border-l-4 border-emerald-500 hover:shadow-lg transition cursor-pointer" onClick={() => navigate('/doctor-dashboard/reviewed-plans')}>
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Reviewed Plans (Skin)</h3>
            <p className="text-sm text-gray-500 mb-4">Access history of all plans you have previously reviewed and vetted.</p>
          </div>
          <button className="text-emerald-600 font-semibold hover:text-emerald-800 mt-2">View History →</button>
        </div>
      </div>

      <div className="mt-8 mb-6">
        <h2 className="text-2xl font-bold text-indigo-800">Hair Health Vetting</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 shadow-md rounded-xl flex flex-col justify-between items-start border-l-4 border-indigo-500 hover:shadow-lg transition cursor-pointer" onClick={() => navigate('/doctor-dashboard/hair/unchecked-plans')}>
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Unchecked Hair Plans</h3>
            <p className="text-sm text-gray-500 mb-4">Review pending hair care routines and personalized Ayurvedic recommendations.</p>
          </div>
          <button className="text-indigo-600 font-semibold hover:text-indigo-800 mt-2">View Pending →</button>
        </div>

        <div className="bg-white p-6 shadow-md rounded-xl flex flex-col justify-between items-start border-l-4 border-purple-500 hover:shadow-lg transition cursor-pointer" onClick={() => navigate('/doctor-dashboard/hair/reviewed-plans')}>
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Reviewed Hair Plans</h3>
            <p className="text-sm text-gray-500 mb-4">History of all hair care plans you have successfully reviewed.</p>
          </div>
          <button className="text-purple-600 font-semibold hover:text-purple-800 mt-2">View History →</button>
        </div>
      </div>
    </div>
  );
}
