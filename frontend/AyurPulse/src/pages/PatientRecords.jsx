import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';

export default function PatientRecords() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPatientRecords = async () => {
      try {
        const response = await api.get('/doctor/patient-records');
        setPatients(response.data);
      } catch (err) {
        console.error("Failed to fetch patient records:", err);
        setErrorMsg("Failed to load patient records. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchPatientRecords();
  }, []);

  const handleEditPlan = (planId) => {
    navigate(`/doctor/plan/${planId}`);
  };

  return (
    <div className="p-8 my-16 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-emerald-800">Patient Records</h1>
      </div>

      {errorMsg && (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6 border border-red-200">
          {errorMsg}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center items-center py-16">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-emerald-600"></div>
        </div>
      ) : patients.length === 0 ? (
        <div className="bg-white p-8 rounded-xl shadow-md text-center">
          <p className="text-gray-500 italic">No patient records available yet.</p>
        </div>
      ) : (
        <div className="bg-white shadow-md rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full leading-normal">
              <thead>
                <tr>
                  <th className="px-5 py-4 border-b-2 border-gray-200 bg-gray-50 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Name / Email
                  </th>
                  <th className="px-5 py-4 border-b-2 border-gray-200 bg-gray-50 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Predicted Disease
                  </th>
                  <th className="px-5 py-4 border-b-2 border-gray-200 bg-gray-50 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Doctor
                  </th>
                  <th className="px-5 py-4 border-b-2 border-gray-200 bg-gray-50 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Plan Preview
                  </th>
                  <th className="px-5 py-4 border-b-2 border-gray-200 bg-gray-50 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {patients.map((patient) => {
                  const disease = patient.detected_conditions?.[0] || 'Unknown';
                  const preview = patient.generated_plan 
                    ? patient.generated_plan.substring(0, 110) + (patient.generated_plan.length > 110 ? '...' : '')
                    : 'No preview available';

                  return (
                    <tr key={patient.id || patient.plan_id} className="hover:bg-emerald-50 transition-colors">
                      <td className="px-5 py-5 border-b border-gray-200 text-sm">
                        <div className="flex items-center">
                          <div className="ml-3">
                            <p className="text-gray-900 whitespace-no-wrap font-bold">{patient.full_name}</p>
                            <p className="text-gray-500 whitespace-no-wrap text-xs mt-1">{patient.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-5 border-b border-gray-200 text-sm">
                        <span className="relative inline-block px-3 py-1 font-semibold text-emerald-900 leading-tight">
                          <span aria-hidden className="absolute inset-0 bg-emerald-200 opacity-50 rounded-full"></span>
                          <span className="relative text-xs capitalize">{disease}</span>
                        </span>
                      </td>
                      <td className="px-5 py-5 border-b border-gray-200 text-sm">
                        <p className="text-gray-900 whitespace-no-wrap">{patient.doctor_name}</p>
                      </td>
                      <td className="px-5 py-5 border-b border-gray-200 text-sm w-1/3">
                        <p className="text-gray-600 whitespace-no-wrap italic truncate text-xs" style={{maxWidth: '250px'}}>"{preview}"</p>
                      </td>
                      <td className="px-5 py-5 border-b border-gray-200 text-sm text-right">
                        <button
                          onClick={() => handleEditPlan(patient.plan_id)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2 px-4 rounded transition shadow inline-flex items-center gap-1"
                        >
                          <span>Edit Plan</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
