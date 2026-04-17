import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import PlanTable from '../components/PlanTable';

export default function UncheckedPlans() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const fetchUncheckedPlans = async () => {
      try {
        const response = await api.get('/plan/unchecked-plans');
        setPlans(response.data);
      } catch (err) {
        console.error("Failed to fetch unchecked plans:", err);
        setErrorMsg("Failed to load unchecked plans. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchUncheckedPlans();
  }, []);

  return (
    <div className="p-8 my-16 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-emerald-800">Unchecked Plans</h1>
      </div>

      {errorMsg && (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6 border border-red-200">
          {errorMsg}
        </div>
      )}

      <PlanTable 
        title="Patients Waiting for Review" 
        plans={plans} 
        loading={loading} 
        emptyMessage="Great job! There are no unreviewed plans matching your specialization." 
      />
    </div>
  );
}
