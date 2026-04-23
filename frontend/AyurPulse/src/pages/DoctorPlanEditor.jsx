import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import api from '../api/axiosConfig';
import EditableField from '../components/EditableField';

export default function DoctorPlanEditor() {
  const { plan_id } = useParams();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Determine if this is a hair plan or skin plan based on URL param or state
  const planType = searchParams.get('type') || location.state?.plan?.type || 'skin';
  const apiPrefix = planType === 'hair' ? '/hair/plan' : '/plan';

  const [plan, setPlan] = useState(null);
  const [doctorNotes, setDoctorNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    const fetchPlan = async () => {
      try {
        // Hair plans use a specific detail endpoint due to SQLite join logic
        const fetchUrl = planType === 'hair' ? `/hair/plan/detail/${plan_id}` : `/plan/${plan_id}`;
        const response = await api.get(fetchUrl);
        setPlan(response.data);
        setDoctorNotes(response.data.doctor_notes || '');
      } catch (err) {
        setErrorMsg(err.response?.data?.detail || "Failed to load plan details.");
      }
    };

    if (location.state?.plan) {
      setPlan(location.state.plan);
      setDoctorNotes(location.state.plan.doctor_notes || '');
    } else {
      fetchPlan();
    }
  }, [plan_id, location.state, planType]);

  const handleDayChange = (dayIndex, field, section, value) => {
    const updatedPlan = { ...plan };
    if (section) {
      updatedPlan.days[dayIndex][section][field] = value;
    } else {
      updatedPlan.days[dayIndex][field] = value;
    }
    setPlan(updatedPlan);
  };

  const handleWeeklyUpdate = (field, value) => {
    setPlan({
      ...plan,
      weekly_summary: {
        ...plan.weekly_summary,
        [field]: value
      }
    });
  };

  const handePlanMetaUpdate = (field, value) => {
    setPlan({
      ...plan,
      [field]: value
    })
  }

  const handleSave = async () => {
    setSaving(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      // Strip metadata fields from the modified_plan object so the backend
      // doesn't overwrite its automatically generated timestamps/names with old null values
      const editedPlan = { ...plan };
      delete editedPlan.is_doctor_vetted;
      delete editedPlan.is_doctor_modified;
      delete editedPlan.doctor_notes;
      delete editedPlan.doctor_name;
      delete editedPlan.reviewed_at;

      const payload = {
        is_doctor_vetted: true,
        doctor_notes: doctorNotes,
        modified_plan: editedPlan
      };

      await api.patch(`${apiPrefix}/${plan_id}/review`, payload);

      setSuccessMsg('Plan successfully reviewed and saved!');
      const redirectPath = planType === 'hair' ? '/doctor-dashboard/hair/reviewed-plans' : '/doctor-dashboard/reviewed-plans';
      setTimeout(() => navigate(redirectPath), 2000);

    } catch (err) {
      setErrorMsg(err.response?.data?.detail || "Failed to save the plan.");
    } finally {
      setSaving(false);
    }
  };

  const handleUpdatePlan = async () => {
    setSaving(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      // Strip metadata fields from the modified_plan object
      const editedPlan = { ...plan };
      delete editedPlan.is_doctor_vetted;
      delete editedPlan.is_doctor_modified;
      delete editedPlan.doctor_notes;
      delete editedPlan.doctor_name;
      delete editedPlan.reviewed_at;

      const payload = {
        is_doctor_vetted: true,
        doctor_notes: doctorNotes,
        modified_plan: editedPlan
      };

      await api.patch(`${apiPrefix}/${plan_id}/review`, payload);

      setPlan(editedPlan); // Update local state immediately
      setSuccessMsg('Plan successfully updated!');

      // Redirect after a short delay
      const redirectPath = planType === 'hair' ? '/doctor-dashboard/hair/reviewed-plans' : '/doctor-dashboard/reviewed-plans';
      setTimeout(() => navigate(redirectPath), 1000);

    } catch (err) {
      setErrorMsg(err.response?.data?.detail || "Failed to update the plan.");
    } finally {
      setSaving(false);
    }
  };

  if (!plan) {
    return (
      <div className="p-8 my-16 max-w-4xl mx-auto">
        <div className="bg-red-50 text-red-600 p-4 rounded-lg">{errorMsg || "Loading..."}</div>
        <button
          onClick={() => navigate('/doctor-dashboard')}
          className="mt-4 text-emerald-700 underline"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="p-8 my-16 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className={`text-3xl font-bold ${planType === 'hair' ? 'text-indigo-800' : 'text-emerald-800'}`}>
            {planType === 'hair' ? 'Hair Plan Review Editor' : 'Plan Review Editor'}
          </h1>
          <p className="text-gray-600 mt-1">Editing {planType.charAt(0).toUpperCase() + planType.slice(1)} Plan: <span className="font-mono text-sm">{plan_id}</span></p>
        </div>
        <button
          onClick={() => navigate('/doctor-dashboard')}
          className="text-gray-500 hover:text-gray-800 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg font-medium transition"
        >
          Back
        </button>
      </div>

      {errorMsg && <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6 border border-red-200">{errorMsg}</div>}
      {successMsg && <div className="bg-green-50 text-green-700 p-4 rounded-lg mb-6 border border-green-200">{successMsg}</div>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column: Plan Meta info & Doctor Notes */}
        <div className="md:col-span-1 space-y-6">
          <div className="bg-white p-6 shadow-md rounded-xl border-t-4 border-emerald-500">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Meta Details</h2>

            <div className="mb-6 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
              <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-1">Target Patient</p>
              <p className="text-lg font-extrabold text-gray-900">{plan.patient_name || "Unknown Patient"}</p>
              <p className="text-xs text-gray-500 font-medium">{plan.patient_email || "N/A"}</p>
            </div>

            <EditableField
              label="Title"
              value={plan.title}
              onChange={(val) => handePlanMetaUpdate('title', val)}
            />
            <EditableField
              label="Dosha Focus"
              value={plan.dosha_focus}
              onChange={(val) => handePlanMetaUpdate('dosha_focus', val)}
            />
            <EditableField
              label="Overview"
              type="textarea"
              value={plan.overview}
              onChange={(val) => handePlanMetaUpdate('overview', val)}
            />
            <EditableField
              label="Required Specialty"
              value={plan.required_specialty}
              onChange={(val) => handePlanMetaUpdate('required_specialty', val)}
            />
          </div>

          <div className="bg-white p-6 shadow-md rounded-xl border-t-4 border-blue-500">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Weekly Summary</h2>
            <EditableField
              label="Key Ingredients"
              value={plan.weekly_summary?.key_ingredients}
              isArray={true}
              onChange={(val) => handleWeeklyUpdate('key_ingredients', val)}
            />
            <EditableField
              label="Key Diet Changes"
              value={plan.weekly_summary?.key_diet_changes}
              isArray={true}
              onChange={(val) => handleWeeklyUpdate('key_diet_changes', val)}
            />
            <EditableField
              label="Expected Results"
              value={plan.weekly_summary?.expected_results}
              type="textarea"
              onChange={(val) => handleWeeklyUpdate('expected_results', val)}
            />
            <EditableField
              label="Continue After 7 Days"
              value={plan.weekly_summary?.continue_after_7_days}
              type="textarea"
              rows={2}
              onChange={(val) => handleWeeklyUpdate('continue_after_7_days', val)}
            />
          </div>

          <div className="bg-yellow-50 p-6 shadow-md rounded-xl border-t-4 border-yellow-400">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Doctor Feedback</h2>
            <p className="text-sm text-gray-600 mb-3">Leave a personalized note for the patient explaining your modifications or offering encouragement.</p>
            <textarea
              value={doctorNotes}
              onChange={(e) => setDoctorNotes(e.target.value)}
              rows={5}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-1 focus:ring-yellow-500 focus:border-yellow-500"
              placeholder="Write your professional notes here..."
            />
          </div>

          <button
            onClick={plan.is_doctor_vetted ? handleUpdatePlan : handleSave}
            disabled={saving}
            className="w-full py-4 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white rounded-xl text-lg font-bold shadow-lg hover:-translate-y-1 transition transform disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
          >
            {saving ? 'Saving...' : (plan.is_doctor_vetted ? 'Update Plan' : 'Save & Approve Plan')}
          </button>
        </div>

        {/* Right Column: Daily Plans */}
        <div className="md:col-span-2 space-y-6">
          {plan.days?.map((day, dIdx) => (
            <div key={dIdx} className="bg-white p-6 shadow-md rounded-xl border-l-4 border-indigo-400">
              <div className="flex justify-between items-center mb-4 border-b pb-2">
                <h2 className="text-lg font-bold text-indigo-900">Day {day.day}: {day.theme}</h2>
              </div>

              <EditableField
                label="Day Theme"
                value={day.theme}
                onChange={(val) => handleDayChange(dIdx, 'theme', null, val)}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                {/* Morning */}
                <div className="bg-orange-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-orange-800 mb-3">Morning Routine</h3>
                  <EditableField label="Time" value={day.morning.time} onChange={(val) => handleDayChange(dIdx, 'time', 'morning', val)} />
                  <EditableField label="Routine" value={day.morning.routine} isArray={true} onChange={(val) => handleDayChange(dIdx, 'routine', 'morning', val)} />
                  <EditableField label="Ingredients" value={day.morning.ingredients} isArray={true} onChange={(val) => handleDayChange(dIdx, 'ingredients', 'morning', val)} />
                  <EditableField label="Procedure" value={day.morning.procedure} isArray={true} onChange={(val) => handleDayChange(dIdx, 'procedure', 'morning', val)} />
                </div>

                {/* Evening */}
                <div className="bg-indigo-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-indigo-800 mb-3">Evening Routine</h3>
                  <EditableField label="Time" value={day.evening.time} onChange={(val) => handleDayChange(dIdx, 'time', 'evening', val)} />
                  <EditableField label="Routine" value={day.evening.routine} isArray={true} onChange={(val) => handleDayChange(dIdx, 'routine', 'evening', val)} />
                  <EditableField label="Ingredients" value={day.evening.ingredients} isArray={true} onChange={(val) => handleDayChange(dIdx, 'ingredients', 'evening', val)} />
                  <EditableField label="Procedure" value={day.evening.procedure} isArray={true} onChange={(val) => handleDayChange(dIdx, 'procedure', 'evening', val)} />
                </div>
              </div>

              {/* Diet */}
              <div className="mt-4 bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-green-800 mb-3">Diet Plan</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <EditableField label="Breakfast" value={day.diet.breakfast} type="textarea" rows={2} onChange={(val) => handleDayChange(dIdx, 'breakfast', 'diet', val)} />
                  <EditableField label="Lunch" value={day.diet.lunch} type="textarea" rows={2} onChange={(val) => handleDayChange(dIdx, 'lunch', 'diet', val)} />
                  <EditableField label="Dinner" value={day.diet.dinner} type="textarea" rows={2} onChange={(val) => handleDayChange(dIdx, 'dinner', 'diet', val)} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                  <EditableField label="Drinks" value={day.diet.drinks} isArray={true} onChange={(val) => handleDayChange(dIdx, 'drinks', 'diet', val)} />
                  <EditableField label="Avoid" value={day.diet.avoid} isArray={true} onChange={(val) => handleDayChange(dIdx, 'avoid', 'diet', val)} />
                </div>
              </div>

              {/* Yoga & Tip */}
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-purple-50 p-4 rounded-lg">
                  <EditableField label="Yoga" value={day.yoga} type="textarea" onChange={(val) => handleDayChange(dIdx, 'yoga', null, val)} />
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <EditableField label="Tip" value={day.tip} type="textarea" onChange={(val) => handleDayChange(dIdx, 'tip', null, val)} />
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
