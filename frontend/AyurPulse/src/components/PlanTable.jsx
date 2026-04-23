import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function PlanTable({ title, plans, loading, emptyMessage }) {
  const navigate = useNavigate();

  const handleRowClick = (plan) => {
    // Navigate with type query param so editor knows which backend to hit on refresh
    const planType = plan.type || 'skin';
    navigate(`/doctor/plan/${plan.id || plan.plan_id}?type=${planType}`, { state: { plan } });
  };

  return (
    <div className="bg-white shadow-md rounded-xl p-6">
      <h2 className="text-xl font-bold text-emerald-800 mb-4">{title}</h2>
      
      {loading ? (
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
        </div>
      ) : plans.length === 0 ? (
        <p className="text-gray-500 italic py-4">{emptyMessage || 'No plans available.'}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full leading-normal">
            <thead>
              <tr>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Patient
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Title / Focus
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {plans.map((plan) => (
                <tr 
                  key={plan.id || plan.plan_id} 
                  onClick={() => handleRowClick(plan)}
                  className="hover:bg-emerald-50 cursor-pointer transition-colors"
                >
                  <td className="px-5 py-4 border-b border-gray-200 text-sm">
                    <p className="text-gray-900 whitespace-no-wrap font-bold">{plan.patient_name || "Unknown Patient"}</p>
                    <p className="text-gray-400 whitespace-no-wrap text-[10px]">{plan.patient_email || "N/A"}</p>
                  </td>
                  <td className="px-5 py-4 border-b border-gray-200 text-sm">
                    <p className="text-gray-900 whitespace-no-wrap font-medium">{plan.title}</p>
                    <p className="text-gray-500 whitespace-no-wrap text-xs">{plan.dosha_focus}</p>
                  </td>
                  <td className="px-5 py-4 border-b border-gray-200 text-sm">
                    <p className="text-gray-900 whitespace-no-wrap">
                      {new Date(plan.created_at).toLocaleDateString()}
                    </p>
                  </td>
                  <td className="px-5 py-4 border-b border-gray-200 text-sm">
                    <span className={`relative inline-block px-3 py-1 font-semibold leading-tight ${plan.is_doctor_vetted ? 'text-green-900' : 'text-orange-900'}`}>
                      <span aria-hidden className={`absolute inset-0 opacity-50 rounded-full ${plan.is_doctor_vetted ? 'bg-green-200' : 'bg-orange-200'}`}></span>
                      <span className="relative text-xs">{plan.is_doctor_vetted ? 'Reviewed' : 'Pending'}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
