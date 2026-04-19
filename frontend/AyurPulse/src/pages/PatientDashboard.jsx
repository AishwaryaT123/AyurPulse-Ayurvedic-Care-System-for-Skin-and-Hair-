import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Activity, ClipboardList, Calendar, ChevronRight, Loader2 } from 'lucide-react';
import api from '../api/axiosConfig';
import { Link } from 'react-router-dom';

export default function PatientDashboard() {
  const { user } = useAuth();
  const [analysisHistory, setAnalysisHistory] = useState([]);
  const [planHistory, setPlanHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [analysisRes, planRes] = await Promise.all([
          api.get('/predict/history'),
          api.get('/plan/history')
        ]);
        setAnalysisHistory(analysisRes.data.history || []);
        setPlanHistory(planRes.data || []);
      } catch (error) {
        console.error("Dashboard fetch failed:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pt-32 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Welcome Header */}
        <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-emerald-100/20 border border-emerald-50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-100/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="relative z-10 flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="text-center sm:text-left">
              <h1 className="text-3xl font-extrabold text-emerald-900 mb-2">
                Namaste, {user?.full_name || 'Patient'}
              </h1>
              <p className="text-emerald-700/70 font-medium">
                Track your skin progress and Ayurvedic wellness journey.
              </p>
            </div>
            <Link 
              to="/analysis"
              className="px-6 py-3 bg-emerald-600 text-white font-bold rounded-full hover:bg-emerald-500 shadow-lg shadow-emerald-200 transition-all transform hover:-translate-y-1"
            >
              Start New Analysis
            </Link>
          </div>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 text-emerald-600">
            <Loader2 className="w-10 h-10 animate-spin mb-4" />
            <p className="font-bold">Syncing your health records...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Analysis History Section */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 px-2">
                <Activity className="w-6 h-6 text-emerald-600" />
                <h2 className="text-xl font-bold text-gray-800">Recent Skin Scans</h2>
              </div>
              
              <div className="space-y-4">
                {analysisHistory.length > 0 ? (
                  analysisHistory.map((scan, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group cursor-pointer">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <span className="text-xs font-bold text-gray-500">{new Date(scan.created_at).toLocaleDateString()}</span>
                          </div>
                          <h3 className="font-bold text-gray-800 mb-1">
                            {scan.detected_conditions.join(", ") || "Normal Skin"}
                          </h3>
                          <p className="text-sm text-emerald-600 font-medium">{scan.message}</p>
                        </div>
                        <div className="text-right">
                           <span className="text-2xl font-black text-emerald-100 group-hover:text-emerald-500 transition-colors">
                             {idx + 1}
                           </span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="bg-emerald-50/50 border-2 border-dashed border-emerald-100 rounded-2xl p-10 text-center">
                    <p className="text-emerald-700 font-bold mb-4">No analysis history yet.</p>
                    <Link to="/analysis" className="text-emerald-600 hover:underline text-sm font-bold">Perform your first AI Scan →</Link>
                  </div>
                )}
              </div>
            </div>

            {/* Plan History Section */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 px-2">
                <ClipboardList className="w-6 h-6 text-emerald-600" />
                <h2 className="text-xl font-bold text-gray-800">Ayurvedic Plans</h2>
              </div>

              <div className="space-y-4">
                {planHistory.length > 0 ? (
                  planHistory.map((plan, idx) => (
                    <Link
                      key={idx}
                      to={`/patient/plan/${plan.id}`}
                      className="block bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-emerald-200 transition-all relative overflow-hidden group cursor-pointer transform hover:-translate-y-0.5"
                      id={`plan-card-${idx}`}
                    >
                      <div className="absolute top-0 right-0 p-3">
                         <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-emerald-500 transition-colors" />
                      </div>
                      <div className="mb-4">
                         <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-bold uppercase tracking-widest">
                           {plan.dosha_focus}
                         </span>
                      </div>
                      <h3 className="font-bold text-gray-800 text-lg mb-2 pr-8">{plan.title}</h3>
                      <div className="flex items-center gap-4 text-xs font-medium text-gray-400">
                         <span className="flex items-center gap-1">
                           <Calendar className="w-3 h-3" />
                           {new Date(plan.created_at).toLocaleDateString()}
                         </span>
                         <span className={plan.is_doctor_vetted ? "text-blue-500" : "text-amber-500"}>
                           {plan.is_doctor_vetted ? "✓ Doctor Vetted" : "🕒 AI Generated"}
                         </span>
                      </div>
                      <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-xs font-bold text-emerald-600">View full plan →</span>
                      </div>
                    </Link>
                  ))
                ) : (
                  <div className="bg-emerald-50/50 border-2 border-dashed border-emerald-100 rounded-2xl p-10 text-center">
                    <p className="text-emerald-700 font-bold mb-4">No plans generated yet.</p>
                    <p className="text-xs text-emerald-600/70">Plans are created after your skin scan and Dosha quiz.</p>
                  </div>
                )}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
