import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSearchParams } from "react-router-dom";
import api from '../api/axiosConfig';
import {
  ArrowLeft,
  Loader2,
  AlertCircle,
  CalendarDays,
  User,
  Stethoscope,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Sun,
  Moon,
  Salad,
  Flame,
  Wind,
  Droplets,
  Star,
  ClipboardList,
  HeartPulse,
  BookOpen,
} from 'lucide-react';

/* ─── Helpers ─────────────────────────────────────────────────── */
const conditionLabel = (raw) => {
  if (!raw || raw.length === 0) return 'Not Specified';
  return raw.map((c) => c.charAt(0).toUpperCase() + c.slice(1)).join(', ');
};

const doshaIcon = (dosha = '') => {
  const d = dosha.toLowerCase();
  if (d.includes('vata')) return <Wind className="w-4 h-4" />;
  if (d.includes('pitta')) return <Flame className="w-4 h-4" />;
  if (d.includes('kapha')) return <Droplets className="w-4 h-4" />;
  return <Sparkles className="w-4 h-4" />;
};

const doshaColor = (dosha = '') => {
  const d = dosha.toLowerCase();
  if (d.includes('vata')) return 'from-violet-500 to-purple-600';
  if (d.includes('pitta')) return 'from-orange-500 to-red-500';
  if (d.includes('kapha')) return 'from-sky-500 to-cyan-600';
  return 'from-emerald-500 to-teal-600';
};

/* ─── Sub-components ──────────────────────────────────────────── */

function StatusBadge({ isVetted, isModified }) {
  if (isVetted && isModified) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-blue-100 text-blue-700 border border-blue-200 shadow-sm">
        <ShieldCheck className="w-3.5 h-3.5" />
        Doctor Vetted &amp; Modified
      </span>
    );
  }
  if (isVetted) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 border border-emerald-200 shadow-sm">
        <CheckCircle2 className="w-3.5 h-3.5" />
        Doctor Vetted
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-amber-100 text-amber-700 border border-amber-200 shadow-sm">
      <Sparkles className="w-3.5 h-3.5" />
      AI Generated
    </span>
  );
}

function DayCard({ day }) {
  const [open, setOpen] = useState(day.day === 1); // Day 1 open by default

  return (
    <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md">
      {/* Day Header — always visible */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-6 py-5 group"
        id={`day-${day.day}-toggle`}
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-white font-extrabold flex items-center justify-center text-sm shadow-md shadow-emerald-200/50 flex-shrink-0">
            {day.day}
          </div>
          <div className="text-left">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Day {day.day}</p>
            <h3 className="font-bold text-gray-800 text-base leading-tight">{day.theme}</h3>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:block text-xs font-semibold text-emerald-600 bg-emerald-50 rounded-full px-3 py-1 border border-emerald-100">
            💡 {(day.tip || "").slice(0, 40)}…
          </span>
          {open ? (
            <ChevronUp className="w-5 h-5 text-gray-400 group-hover:text-emerald-500 transition-colors flex-shrink-0" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-400 group-hover:text-emerald-500 transition-colors flex-shrink-0" />
          )}
        </div>
      </button>

      {/* Day Body — expandable */}
      {open && (
        <div className="px-6 pb-8 pt-2 border-t border-gray-50">
          {/* Tip highlight */}
          <div className="mb-6 flex items-start gap-3 p-4 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100">
            <Star className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-emerald-800 font-semibold leading-relaxed">{day.tip}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* ── Morning Routine ── */}
            <div className="space-y-4">
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-5 border border-amber-100">
                <h4 className="flex items-center gap-2 font-bold text-amber-800 mb-4 text-sm uppercase tracking-wide">
                  <Sun className="w-4 h-4" /> Morning Routine
                  <span className="ml-auto text-xs font-normal text-amber-600 bg-amber-100 rounded-full px-2 py-0.5">
                    {day.morning.time}
                  </span>
                </h4>
                <ul className="space-y-2 mb-4">
                  {day.morning.routine.map((r, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0 mt-1.5" />
                      {r}
                    </li>
                  ))}
                </ul>
                {day.morning.ingredients.length > 0 && (
                  <div className="pt-3 border-t border-amber-100">
                    <p className="text-[10px] font-bold text-amber-500 uppercase tracking-widest mb-1.5">
                      Ingredients
                    </p>
                    <p className="text-xs text-gray-700 font-medium leading-relaxed">
                      {day.morning.ingredients.join(' · ')}
                    </p>
                  </div>
                )}
                {day.morning.procedure?.length > 0 && (
                  <div className="pt-3 border-t border-amber-100 mt-3">
                    <p className="text-[10px] font-bold text-amber-500 uppercase tracking-widest mb-2">
                      Step-by-step Procedure
                    </p>
                    <ol className="space-y-2">
                      {day.morning.procedure.map((step, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-gray-700 leading-relaxed">
                          <span className="w-4 h-4 rounded-full bg-amber-200 text-amber-800 font-bold flex items-center justify-center flex-shrink-0 mt-0.5 text-[9px]">
                            {i + 1}
                          </span>
                          {step.replace(/^\d+\.\s*/, '')}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>

              {/* Yoga */}
              <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl p-5 border border-violet-100">
                <h4 className="flex items-center gap-2 font-bold text-violet-800 mb-3 text-sm uppercase tracking-wide">
                  🧘 Yoga &amp; Wellness
                </h4>
                <p className="text-sm text-gray-700 leading-relaxed font-medium">{day.yoga}</p>
              </div>
            </div>

            {/* ── Right Column ── */}
            <div className="space-y-4">
              {/* Diet */}
              <div className="bg-gradient-to-br from-lime-50 to-green-50 rounded-2xl p-5 border border-lime-100">
                <h4 className="flex items-center gap-2 font-bold text-lime-800 mb-4 text-sm uppercase tracking-wide">
                  <Salad className="w-4 h-4" /> Diet Plan
                </h4>
                <div className="space-y-3 text-sm text-gray-700">
                  <div>
                    <span className="text-[10px] font-bold text-lime-600 uppercase tracking-widest block mb-0.5">
                      Breakfast
                    </span>
                    <p className="font-medium">{day.diet.breakfast}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-lime-600 uppercase tracking-widest block mb-0.5">
                      Lunch
                    </span>
                    <p className="font-medium">{day.diet.lunch}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-lime-600 uppercase tracking-widest block mb-0.5">
                      Dinner
                    </span>
                    <p className="font-medium">{day.diet.dinner}</p>
                  </div>
                  {day.diet.drinks?.length > 0 && (
                    <div>
                      <span className="text-[10px] font-bold text-sky-500 uppercase tracking-widest block mb-0.5">
                        Drinks
                      </span>
                      <p className="font-medium">{day.diet.drinks.join(', ')}</p>
                    </div>
                  )}
                  {day.diet.avoid?.length > 0 && (
                    <div className="p-3 bg-rose-50 rounded-xl border border-rose-100 mt-2">
                      <span className="text-[10px] font-bold text-rose-500 uppercase tracking-widest block mb-1">
                        ⚠️ Avoid
                      </span>
                      <p className="text-xs font-bold text-rose-700">{day.diet.avoid.join(', ')}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Evening Routine */}
              <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-5 border border-indigo-100">
                <h4 className="flex items-center gap-2 font-bold text-indigo-800 mb-4 text-sm uppercase tracking-wide">
                  <Moon className="w-4 h-4" /> Evening Routine
                  <span className="ml-auto text-xs font-normal text-indigo-600 bg-indigo-100 rounded-full px-2 py-0.5">
                    {day.evening.time}
                  </span>
                </h4>

                {/* Evening routine steps — bullet list matching morning style */}
                <ul className="space-y-2 mb-4">
                  {day.evening.routine.map((r, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0 mt-1.5" />
                      {r}
                    </li>
                  ))}
                </ul>

                {/* Evening ingredients — was missing entirely */}
                {day.evening.ingredients?.length > 0 && (
                  <div className="pt-3 border-t border-indigo-100">
                    <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest mb-1.5">
                      Ingredients
                    </p>
                    <p className="text-xs text-gray-700 font-medium leading-relaxed">
                      {day.evening.ingredients.join(' · ')}
                    </p>
                  </div>
                )}

                {/* Evening step-by-step procedure — numbered like morning */}
                {day.evening.procedure?.length > 0 && (
                  <div className="pt-3 border-t border-indigo-100 mt-3">
                    <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest mb-2">
                      Step-by-step Procedure
                    </p>
                    <ol className="space-y-2">
                      {day.evening.procedure.map((step, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-gray-700 leading-relaxed">
                          <span className="w-4 h-4 rounded-full bg-indigo-200 text-indigo-800 font-bold flex items-center justify-center flex-shrink-0 mt-0.5 text-[9px]">
                            {i + 1}
                          </span>
                          {step.replace(/^\d+\.\s*/, '')}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function WeeklySummaryCard({ summary }) {
  return (
    <div className="bg-gradient-to-br from-emerald-900 to-teal-900 rounded-3xl p-8 text-white shadow-2xl shadow-emerald-900/30">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
          <ClipboardList className="w-5 h-5 text-emerald-300" />
        </div>
        <h2 className="text-xl font-extrabold text-white">
          Weekly Summary
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="bg-white/10 rounded-2xl p-5 backdrop-blur-sm border border-white/10">
          <p className="text-[10px] font-bold text-emerald-300 uppercase tracking-widest mb-3">
            🌿 Key Ingredients
          </p>
          <ul className="space-y-1.5">
            {summary.key_ingredients.map((ing, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-white/90 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                {ing}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white/10 rounded-2xl p-5 backdrop-blur-sm border border-white/10">
          <p className="text-[10px] font-bold text-teal-300 uppercase tracking-widest mb-3">
            🥗 Diet Changes
          </p>
          <ul className="space-y-1.5">
            {summary.key_diet_changes.map((d, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-white/90 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400 flex-shrink-0 mt-1.5" />
                {d}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white/10 rounded-2xl p-5 backdrop-blur-sm border border-white/10">
          <p className="text-[10px] font-bold text-amber-300 uppercase tracking-widest mb-2">
            ✨ Expected Results
          </p>
          <p className="text-sm text-white/90 font-medium leading-relaxed">{summary.expected_results}</p>
        </div>

        <div className="bg-white/10 rounded-2xl p-5 backdrop-blur-sm border border-white/10">
          <p className="text-[10px] font-bold text-purple-300 uppercase tracking-widest mb-2">
            🔄 After 7 Days
          </p>
          <p className="text-sm text-white/90 font-medium leading-relaxed">{summary.continue_after_7_days}</p>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Page ───────────────────────────────────────────────── */
export default function PatientPlanView() {
  const { plan_id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const planType = searchParams.get('type') || 'skin';

  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPlan = async () => {
      try {
        setLoading(true);
        setError(null);
        // Route to correct endpoint based on type
        const endpoint = planType === 'hair' ? `/hair/plan/${plan_id}` : `/plan/${plan_id}`;
        const res = await api.get(endpoint);
        setPlan(res.data);
      } catch (err) {
        const msg =
          err.response?.data?.detail ||
          'Failed to load the plan. Please try again.';
        setError(msg);
      } finally {
        setLoading(false);
      }
    };
    fetchPlan();
  }, [plan_id, planType]);

  /* ── Loader ── */
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-32 flex flex-col items-center justify-center gap-6">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-2xl shadow-emerald-200 animate-pulse">
          <HeartPulse className="w-10 h-10 text-white" />
        </div>
        <div className="text-center">
          <p className="text-xl font-extrabold text-emerald-900">Loading your plan…</p>
          <p className="text-sm text-emerald-600/70 mt-1">Fetching your personalized Ayurvedic routine</p>
        </div>
        <Loader2 className="w-6 h-6 text-emerald-500 animate-spin" />
      </div>
    );
  }

  /* ── Error ── */
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 pt-32 flex flex-col items-center justify-center gap-6 px-4">
        <div className="w-16 h-16 rounded-full bg-rose-100 flex items-center justify-center">
          <AlertCircle className="w-8 h-8 text-rose-500" />
        </div>
        <div className="text-center max-w-md">
          <p className="text-xl font-extrabold text-gray-800 mb-2">Couldn't load the plan</p>
          <p className="text-sm text-gray-500">{error}</p>
        </div>
        <button
          onClick={() => navigate('/patient-dashboard')}
          className="px-6 py-3 bg-emerald-600 text-white font-bold rounded-full hover:bg-emerald-500 shadow-lg shadow-emerald-200 transition-all transform hover:-translate-y-0.5"
        >
          ← Back to Dashboard
        </button>
      </div>
    );
  }

  if (!plan) return null;

  const dosha = plan.dosha_focus || 'Ayurvedic Wellness';
  const gradientClass = doshaColor(dosha);
  const hasDoctor = plan.doctor_name || plan.doctor_notes;

  // Handle different timestamp field names between MongoDB and SQLite
  const rawDate = plan.created_at || plan.timestamp;
  const createdDate = rawDate
    ? new Date(rawDate).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
    : 'N/A';

  const reviewedDate = plan.reviewed_at
    ? new Date(plan.reviewed_at).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
    : null;

  return (
    <div className="min-h-screen bg-gray-50 pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* ── Back Button ── */}
        <button
          onClick={() => navigate('/patient-dashboard')}
          className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-900 transition-colors group"
          id="back-to-dashboard"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Dashboard
        </button>

        {/* HERO — Plan Overview */}
        <div className={`relative bg-gradient-to-br ${gradientClass} rounded-3xl p-8 text-white shadow-2xl overflow-hidden`}>
          <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-12 -left-8 w-36 h-36 bg-white/5 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <StatusBadge
                isVetted={plan.is_doctor_vetted}
                isModified={plan.is_doctor_modified}
              />
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-white/20 border border-white/30 backdrop-blur-sm">
                📅 7 Days Plan
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight mb-3">
              {plan.title || "Your Ayurvedic Plan"}
            </h1>
            <p className="text-white/80 text-base leading-relaxed max-w-2xl mb-8">
              {plan.overview}
            </p>

            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 bg-white/15 border border-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                {doshaIcon(dosha)}
                <span className="text-sm font-bold">{dosha}</span>
              </div>

              {plan.required_specialty && (
                <div className="flex items-center gap-2 bg-white/15 border border-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                  <Stethoscope className="w-4 h-4" />
                  <span className="text-sm font-bold">{plan.required_specialty}</span>
                </div>
              )}

              <div className="flex items-center gap-2 bg-white/15 border border-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                <CalendarDays className="w-4 h-4" />
                <span className="text-sm font-bold">Created {createdDate}</span>
              </div>
            </div>
          </div>
        </div>

        {/* CONDITION + PERSONALIZATION NOTES */}
        {(plan.personalization_notes?.length > 0) && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-emerald-600" />
              </div>
              <h2 className="text-lg font-extrabold text-gray-800">
                Personalization Notes
              </h2>
            </div>
            <ul className="space-y-3">
              {plan.personalization_notes.map((note, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 p-3 rounded-xl bg-emerald-50/60 border border-emerald-100"
                >
                  <span className="w-5 h-5 rounded-full bg-emerald-500 text-white text-[10px] flex items-center justify-center font-bold flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <p className="text-sm text-emerald-900 font-medium leading-relaxed">{note}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* ── Doctor Section ── */}
        {hasDoctor && (
          <div className={`rounded-2xl border p-6 shadow-sm ${plan.is_doctor_vetted
              ? 'bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200'
              : 'bg-white border-gray-100'
            }`}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                <User className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-gray-800">
                  Doctor Review
                </h2>
                {reviewedDate && (
                  <p className="text-xs text-gray-400 font-medium">
                    Reviewed on {reviewedDate}
                  </p>
                )}
              </div>
              <div className="ml-auto">
                <StatusBadge
                  isVetted={plan.is_doctor_vetted}
                  isModified={plan.is_doctor_modified}
                />
              </div>
            </div>

            {plan.doctor_name && (
              <div className="flex items-center gap-3 mb-4 p-4 bg-white rounded-xl border border-blue-100 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 text-white font-extrabold flex items-center justify-center text-sm shadow-md">
                  {plan.doctor_name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    Reviewing Doctor
                  </p>
                  <p className="font-bold text-gray-800">
                    👨‍⚕️ {plan.doctor_name}
                  </p>
                </div>
              </div>
            )}

            {plan.doctor_notes && (
              <div className="p-5 bg-white rounded-xl border border-blue-100 shadow-sm">
                <p className="text-[10px] font-bold text-blue-500 uppercase tracking-widest mb-2">
                  📝 Doctor's Notes
                </p>
                <p className="text-sm text-gray-700 leading-relaxed font-medium italic">
                  "{plan.doctor_notes}"
                </p>
              </div>
            )}
          </div>
        )}

        {/* 7-DAY PLAN — Expandable Days */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center">
              <CalendarDays className="w-5 h-5 text-emerald-600" />
            </div>
            <h2 className="text-xl font-extrabold text-gray-800">
              Your 7-Day Ayurvedic Plan
            </h2>
          </div>

          <div className="space-y-4">
            {plan.days?.map((day) => {
              // Normalize data differences between Skin and Hair plans
              const morning = day.morning || day.morning_routine || {};
              const evening = day.evening || day.night_routine || {};
              const routineSteps = morning.steps || morning.routine || [];
              const eveningSteps = evening.steps || evening.routine || [];
              
              // Handle diet mapping (legacy lunch_dinner vs new lunch/dinner)
              const lunch = day.diet.lunch || day.diet.lunch_dinner || "";
              const dinner = day.diet.dinner || day.diet.lunch_dinner || "";
              const lunchDinner = day.diet.lunch_dinner || (day.diet.lunch && day.diet.dinner ? `${day.diet.lunch} / ${day.diet.dinner}` : '');
              
              const wellness = day.wellness || day.yoga || '';
              const tip = day.tip || (morning.tips && morning.tips[0]) || (evening.tips && evening.tips[0]) || "Follow this daily routine for best results.";
              
              const normalizedDay = {
                ...day,
                morning: { ...morning, routine: routineSteps, time: morning.time || "Morning" },
                evening: { ...evening, routine: eveningSteps, time: evening.time || "Night" },
                diet: { ...day.diet, lunch, dinner, lunch_dinner: lunchDinner },
                yoga: wellness,
                theme: day.theme || day.title,
                tip: tip
              };
              return <DayCard key={day.day} day={normalizedDay} />;
            })}
          </div>
        </div>

        {/* WEEKLY SUMMARY */}
        {plan.weekly_summary && (
          <WeeklySummaryCard summary={plan.weekly_summary} />
        )}

        {/* Footer CTA */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
          <button
            onClick={() => window.print()}
            className="px-8 py-3 rounded-full border-2 border-emerald-200 text-emerald-700 font-bold hover:bg-emerald-50 hover:border-emerald-400 transition-all text-sm"
          >
            🖨️ Print / Save as PDF
          </button>
          <Link
            to="/analysis"
            className="px-8 py-3 rounded-full bg-emerald-600 text-white font-bold hover:bg-emerald-500 shadow-lg shadow-emerald-200 transition-all text-sm text-center transform hover:-translate-y-0.5"
          >
            Start New Analysis →
          </Link>
        </div>

      </div>
    </div>
  );
}
