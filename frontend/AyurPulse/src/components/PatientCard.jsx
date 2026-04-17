import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function PatientCard({ record }) {
  const navigate = useNavigate();

  const handleEditPlan = () => {
    navigate(`/doctor/plan/${record.plan_id}`);
  };

  // Safe slicing for preview
  const preview = record.generated_plan 
    ? record.generated_plan.substring(0, 120) + (record.generated_plan.length > 120 ? '...' : '')
    : "No preview available.";

  return (
    <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-emerald-500 hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-800">{record.full_name}</h3>
          <p className="text-sm text-gray-500">{record.email}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 text-sm">
        <div className="bg-emerald-50 p-3 rounded-lg">
          <p className="font-semibold text-emerald-800 mb-1">Predicted Disease</p>
          <p className="text-gray-700">{record.detected_condition}</p>
        </div>
        <div className="bg-blue-50 p-3 rounded-lg">
          <p className="font-semibold text-blue-800 mb-1">Doctor Name</p>
          <p className="text-gray-700">{record.doctor_name}</p>
        </div>
      </div>

      <div className="mb-6">
        <p className="font-semibold text-gray-700 mb-2">Plan Preview</p>
        <p className="text-gray-600 text-sm italic border-l-2 border-gray-300 pl-3">"{preview}"</p>
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleEditPlan}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-6 rounded-lg transition shadow flex items-center gap-2"
        >
          <span>Edit Plan</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>
    </div>
  );
}
