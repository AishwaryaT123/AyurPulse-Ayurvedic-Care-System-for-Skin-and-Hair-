import React, { useState, useRef } from 'react';
import { UploadCloud, X, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import api from '../api/axiosConfig';

export default function AiAnalysis() {
  const [step, setStep] = useState('UPLOAD'); // 'UPLOAD', 'RESULTS', 'QUIZ', 'PLAN'
  const [activeTab, setActiveTab] = useState('skin'); // 'skin' or 'hair'
  const [dragActive, setDragActive] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState(null);
  const [hairProfile, setHairProfile] = useState({ age: '21-30', gender: 'Female', scalpType: 'Normal' });

  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const validateAndSetFile = (file) => {
    if (!file) return;
    const validTypes = ['image/jpeg', 'image/png', 'image/jpg'];
    if (!validTypes.includes(file.type)) {
      alert("Invalid file type. Please upload a JPG or PNG.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      alert("File size exceeds 10MB limit.");
      return;
    }
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setResult(null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setPreviewUrl('');
    setResult(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleAnalyze = async () => {
    if (!imageFile) return;
    setIsAnalyzing(true);
    setResult(null);

    // Real API Call
    try {
      const formData = new FormData();
      formData.append('file', imageFile);

      const endpoint = activeTab === 'skin' ? '/predict' : '/hair/predict';
      const response = await api.post(endpoint, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      const data = response.data;

      if (activeTab === 'skin') {
        const maxConfidence = data.all_probabilities.length > 0
          ? Math.max(...data.all_probabilities.map(p => p.confidence))
          : 0;

        setResult({
          prediction_id: data.prediction_id,
          confidence: maxConfidence,
          detected: data.detected_conditions.length > 0 ? data.detected_conditions : ['None Detected'],
          recommendation: data.message,
          next_step: data.next_step,
          all_probabilities: data.all_probabilities,
          consult_doctor: data.consult_doctor
        });
      } else {
        setResult({
          prediction_id: data.prediction_id,
          confidence: data.confidence,
          detected: [data.condition],
          recommendation: data.message,
          severity: data.severity_level
        });
      }
      setStep('RESULTS');
    } catch (error) {
      console.error("Analysis failed:", error);
      const errorMsg = error.response?.data?.detail || "Connection to AI server failed. Please try again.";
      alert(errorMsg);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const startQuiz = async () => {
    try {
      const response = await api.get('/plan/questions');
      setQuizQuestions(response.data.unified_form);
      setStep('QUIZ');
      // Initialize quiz answers with first option for each question
      const initialAnswers = {};
      response.data.unified_form.forEach(q => {
        if (q.type === 'select') {
          initialAnswers[q.id] = q.options[0].value;
        } else if (q.type === 'multiselect') {
          initialAnswers[q.id] = [];
        }
      });
      setQuizAnswers(initialAnswers);
    } catch (error) {
      alert("Failed to load Dosha questions.");
    }
  };

  const handleQuizChange = (id, value, type) => {
    if (type === 'multiselect') {
      const current = quizAnswers[id] || [];
      const updated = current.includes(value)
        ? current.filter(v => v !== value)
        : [...current, value];
      setQuizAnswers(prev => ({ ...prev, [id]: updated }));
    } else {
      setQuizAnswers(prev => ({ ...prev, [id]: value }));
    }
  };

  const handleGeneratePlan = async () => {
    setIsGeneratingPlan(true);
    try {
      let response;
      if (activeTab === 'skin') {
        const payload = {
          prediction_id: result.prediction_id,
          dosha_answers: {
            body_frame: quizAnswers.body_frame,
            hunger: quizAnswers.hunger,
            sleep: quizAnswers.sleep,
            feeling: quizAnswers.feeling,
            digestion: quizAnswers.digestion,
            mood: quizAnswers.mood
          },
          skin_type: quizAnswers.skin_type,
          age_group: quizAnswers.age_group,
          season: quizAnswers.season,
          lifestyle: quizAnswers.lifestyle
        };
        response = await api.post('/plan/generate', payload);
      } else {
        const payload = {
          prediction_id: result.prediction_id,
          age: parseInt(hairProfile.age.split('-')[0]) || 25,
          gender: hairProfile.gender,
          scalp_type: hairProfile.scalpType
        };
        response = await api.post('/hair/generate', payload);
      }
      setGeneratedPlan(activeTab === 'skin' ? response.data : response.data.generated_plan);
      setStep('PLAN');
    } catch (error) {
      alert("Plan generation failed: " + (error.response?.data?.detail || "Server error"));
    } finally {
      setIsGeneratingPlan(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-32 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">

        {/* Header Block */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-emerald-900 tracking-tight">
            AI Image Analysis
          </h1>
          <p className="text-lg md:text-xl text-emerald-700/80 max-w-2xl mx-auto leading-relaxed">
            Upload clear photos of your skin or scalp for AI-powered analysis and Ayurvedic recommendations.
          </p>
        </div>

        {/* Toggle Buttons */}
        <div className="flex justify-center pt-2 pb-6">
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4">
            <button
              onClick={() => { setActiveTab('skin'); removeImage(); }}
              className={`px-8 py-3.5 rounded-full font-bold transition-all duration-300 ease-in-out border-2 w-full sm:w-64 ${activeTab === 'skin'
                ? 'bg-emerald-600 border-emerald-600 text-white shadow-xl shadow-emerald-200/50 transform scale-[1.02]'
                : 'bg-white border-emerald-600 text-emerald-600 hover:bg-emerald-50 hover:shadow-md'
                }`}
            >
              Skin Analysis
            </button>
            <button
              onClick={() => { setActiveTab('hair'); removeImage(); }}
              className={`px-8 py-3.5 rounded-full font-bold transition-all duration-300 ease-in-out border-2 w-full sm:w-64 ${activeTab === 'hair'
                ? 'bg-emerald-600 border-emerald-600 text-white shadow-xl shadow-emerald-200/50 transform scale-[1.02]'
                : 'bg-white border-emerald-600 text-emerald-600 hover:bg-emerald-50 hover:shadow-md'
                }`}
            >
              Hair Analysis
            </button>
          </div>
        </div>

        {/* Main Interface Wrapper */}
        <div className="bg-white rounded-[2rem] shadow-2xl shadow-emerald-100/50 border border-emerald-50 p-6 sm:p-12 mb-12 relative overflow-hidden">

          {/* Subtle Accent Background Bubble */}
          <div className="absolute top-[-20%] left-[-10%] w-[40%] h-[40%] bg-emerald-100/30 rounded-full blur-3xl pointer-events-none"></div>

          {/* Upload Portal */}
          {step === 'UPLOAD' && !imageFile && (
            <form
              className={`relative z-10 flex flex-col items-center justify-center w-full min-h-[300px] border-[3px] border-dashed rounded-3xl cursor-pointer transition-all duration-300 ease-in-out ${dragActive
                ? 'border-emerald-500 bg-emerald-50/80 scale-[1.01]'
                : 'border-emerald-200 bg-emerald-50/20 hover:border-emerald-400 hover:bg-emerald-50/50'
                }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept=".jpg,.jpeg,.png"
                onChange={handleChange}
              />
              <UploadCloud className={`w-20 h-20 mb-6 transition-colors duration-300 ${dragActive ? 'text-emerald-600' : 'text-emerald-400/80'}`} />

              <h3 className="text-xl sm:text-2xl font-bold text-gray-800 text-center mb-2 px-4">
                <span className="text-emerald-600">Click to upload</span> or drag and drop
              </h3>
              <p className="text-gray-500 font-medium mb-1">
                Supports JPG, PNG up to 10MB
              </p>

              <div className="mt-8 px-4 py-2 bg-white/80 rounded-full shadow-sm border border-emerald-100 backdrop-blur-sm">
                <p className="text-sm text-emerald-700 font-semibold tracking-wide uppercase">
                  ✓ {activeTab === 'skin' ? 'Accepts face and skin photography' : 'Accepts macroscopic scalp footage'}
                </p>
              </div>
            </form>
          )}

          {/* Preview & Analyzer Block */}
          {step === 'UPLOAD' && imageFile && (
            <div className="relative z-10 flex flex-col items-center">

              <div className="relative group w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl border-4 border-white select-none">
                <img src={previewUrl} alt="Subject Preview" className="w-full h-auto object-cover max-h-[400px] bg-gray-100" />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-emerald-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {!isAnalyzing && !result && (
                  <button
                    onClick={removeImage}
                    className="absolute top-4 right-4 p-2.5 bg-white text-rose-500 hover:bg-rose-50 hover:text-rose-600 rounded-full shadow-lg transition-transform transform hover:scale-110 active:scale-95 z-20"
                    title="Remove Image"
                  >
                    <X className="w-6 h-6 stroke-[2.5]" />
                  </button>
                )}

                {/* Analyze Button overlays directly below image */}
              </div>

              {!result && (
                <button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className={`mt-10 px-12 py-4 rounded-full font-bold text-lg text-white shadow-xl transition-all duration-300 transform flex items-center justify-center min-w-[280px] ${isAnalyzing
                    ? 'bg-emerald-400 cursor-not-allowed scale-100'
                    : 'bg-emerald-600 hover:bg-emerald-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-emerald-300/50'
                    }`}
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="w-6 h-6 mr-3 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    `Analyze ${activeTab === 'skin' ? 'Skin' : 'Hair'}`
                  )}
                </button>
              )}
            </div>
          )}

          {/* Results Block */}
          {step === 'RESULTS' && result && (
            <div className="p-8 bg-gradient-to-br from-emerald-50/80 to-teal-50/80 rounded-[1.5rem] border border-emerald-100/50 shadow-inner">

              <h3 className="text-2xl font-extrabold text-emerald-900 flex items-center mb-8 border-b border-emerald-200/50 pb-4">
                <CheckCircle2 className="w-8 h-8 mr-3 text-emerald-600" />
                Analysis Complete
              </h3>

              {/* Confidence Card */}
              <div className="bg-white rounded-2xl p-6 shadow-[0_4px_20px_-4px_rgba(16,185,129,0.1)] border border-emerald-50 mb-6 transition-transform hover:-translate-y-1 duration-300">
                <div className="flex justify-between items-end mb-3">
                  <span className="text-gray-600 font-bold uppercase tracking-wide text-sm">Confidence Score</span>
                  <span className="text-3xl font-extrabold text-emerald-700">{result.confidence}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden shadow-inner">
                  <div
                    className="bg-emerald-500 h-full rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${result.confidence}%` }}
                  ></div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Detections */}
                <div className="bg-white rounded-2xl p-6 shadow-[0_4px_20px_-4px_rgba(16,185,129,0.1)] border border-emerald-50 transition-transform hover:-translate-y-1 duration-300">
                  <h4 className="text-xs font-bold tracking-widest text-emerald-500 uppercase mb-4">Detected Features</h4>
                  <ul className="space-y-3">
                    {result.detected.map((item, idx) => (
                      <li key={idx} className="flex items-center text-gray-800 font-bold text-lg bg-gray-50/50 p-2 rounded-lg border border-gray-100">
                        <div className="w-3 h-3 rounded-full bg-rose-400 shadow-sm shadow-rose-200 mr-3"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recommendations */}
                <div className="bg-white rounded-2xl p-6 shadow-[0_4px_20px_-4px_rgba(16,185,129,0.1)] border border-emerald-50 transition-transform hover:-translate-y-1 duration-300">
                  <h4 className="text-xs font-bold tracking-widest text-emerald-500 uppercase mb-4">Ayurvedic Recommendation</h4>
                  <p className="text-gray-700 font-medium leading-relaxed text-lg mb-4">
                    {result.recommendation}
                  </p>
                  {result.next_step && (
                    <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                      <p className="text-emerald-800 text-sm font-semibold">
                        <span className="uppercase text-[10px] tracking-widest block mb-1 opacity-60">Next Step</span>
                        {result.next_step}
                      </p>
                    </div>
                  )}
                  {result.consult_doctor && (
                    <div className="mt-4 flex items-center p-3 bg-rose-50 border border-rose-100 rounded-xl text-rose-700 animate-pulse">
                      <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0" />
                      <p className="text-sm font-bold leading-tight">Highly unusual patterns detected. Professional consultation recommended.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
                <button
                  onClick={removeImage}
                  className="flex items-center justify-center px-8 py-3 bg-white text-emerald-700 font-bold rounded-full border-2 border-emerald-100 hover:border-emerald-300 hover:bg-emerald-50 shadow-sm transition-all"
                >
                  Analyze Another Photo
                </button>
                {activeTab === 'skin' ? (
                  <button
                    onClick={startQuiz}
                    className="flex items-center justify-center px-8 py-3 bg-emerald-600 text-white font-bold rounded-full hover:bg-emerald-500 shadow-lg shadow-emerald-200 transition-all"
                  >
                    Generate Ayurvedic Plan →
                  </button>
                ) : (
                  <button
                    onClick={() => setStep('QUIZ')}
                    className="flex items-center justify-center px-8 py-3 bg-emerald-600 text-white font-bold rounded-full hover:bg-emerald-500 shadow-lg shadow-emerald-200 transition-all"
                  >
                    Generate Scalp Care Plan →
                  </button>
                )}
              </div>

            </div>
          )}

          {/* Quiz Block */}
          {step === 'QUIZ' && activeTab === 'skin' && (
            <div className="p-8 bg-white rounded-[1.5rem]">
              <h3 className="text-2xl font-extrabold text-emerald-900 mb-6 border-b pb-4">
                Personalized Assessment
              </h3>
              <p className="text-gray-600 mb-8 italic">
                Answer these 6 quick questions to help us determine your Dosha and refine your 7-day routine.
              </p>

              <div className="space-y-8">
                {quizQuestions.map((q) => (
                  <div key={q.id} className="space-y-4">
                    <label className="block text-lg font-bold text-gray-800">
                      {q.label}
                    </label>
                    {q.type === 'select' ? (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {q.options.map((opt) => (
                          <button
                            key={opt.value}
                            onClick={() => handleQuizChange(q.id, opt.value, 'select')}
                            className={`px-4 py-3 rounded-xl border-2 font-medium transition-all text-sm ${quizAnswers[q.id] === opt.value
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-700 shadow-sm'
                              : 'border-gray-100 text-gray-600 hover:border-emerald-200'
                              }`}
                          >
                            {opt.text}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {q.options.map((opt) => (
                          <button
                            key={opt.value}
                            onClick={() => handleQuizChange(q.id, opt.value, 'multiselect')}
                            className={`px-4 py-3 rounded-xl border-2 font-medium transition-all text-sm text-left ${quizAnswers[q.id]?.includes(opt.value)
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-700 shadow-sm'
                              : 'border-gray-100 text-gray-600 hover:border-emerald-200'
                              }`}
                          >
                            {quizAnswers[q.id]?.includes(opt.value) ? '✓ ' : ''}{opt.text}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-12 flex justify-center gap-4">
                <button
                  onClick={() => setStep('RESULTS')}
                  className="px-8 py-3 text-gray-500 font-bold hover:text-gray-700"
                >
                  Back to Results
                </button>
                <button
                  onClick={handleGeneratePlan}
                  disabled={isGeneratingPlan}
                  className="px-10 py-3 bg-emerald-600 text-white font-bold rounded-full hover:bg-emerald-500 shadow-lg disabled:opacity-50 flex items-center"
                >
                  {isGeneratingPlan ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    'Generate My 7-Day Plan'
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Hair Profile Form Block */}
          {step === 'QUIZ' && activeTab === 'hair' && (
            <div className="p-8 bg-white rounded-[1.5rem]">
              <h3 className="text-2xl font-extrabold text-emerald-900 mb-6 border-b pb-4">
                Hair Profile Details
              </h3>
              <p className="text-gray-600 mb-8 italic">
                Please provide your details to customize your 7-day hair care plan.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Age */}
                <div className="space-y-4">
                  <label className="block text-sm font-bold text-emerald-800 uppercase tracking-wider">Age Group</label>
                  <select 
                    value={hairProfile.age}
                    onChange={(e) => setHairProfile({...hairProfile, age: e.target.value})}
                    className="w-full p-4 rounded-xl border-2 border-emerald-50 bg-emerald-50/30 text-emerald-900 font-bold focus:border-emerald-500 outline-none transition-all"
                  >
                    <option value="10-20">10-20 Years</option>
                    <option value="21-30">21-30 Years</option>
                    <option value="31-40">31-40 Years</option>
                    <option value="40+">40+ Years</option>
                  </select>
                </div>

                {/* Gender */}
                <div className="space-y-4">
                  <label className="block text-sm font-bold text-emerald-800 uppercase tracking-wider">Gender</label>
                  <select 
                    value={hairProfile.gender}
                    onChange={(e) => setHairProfile({...hairProfile, gender: e.target.value})}
                    className="w-full p-4 rounded-xl border-2 border-emerald-50 bg-emerald-50/30 text-emerald-900 font-bold focus:border-emerald-500 outline-none transition-all"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Scalp Type */}
                <div className="space-y-4">
                  <label className="block text-sm font-bold text-emerald-800 uppercase tracking-wider">Scalp Type</label>
                  <select 
                    value={hairProfile.scalpType}
                    onChange={(e) => setHairProfile({...hairProfile, scalpType: e.target.value})}
                    className="w-full p-4 rounded-xl border-2 border-emerald-50 bg-emerald-50/30 text-emerald-900 font-bold focus:border-emerald-500 outline-none transition-all"
                  >
                    <option value="Dry (Vata)">Dry (Vata)</option>
                    <option value="Oily (Pitta)">Oily (Pitta)</option>
                    <option value="Thick/Greasy (Kapha)">Thick/Greasy (Kapha)</option>
                    <option value="Normal">Normal</option>
                  </select>
                </div>
              </div>

              <div className="mt-12 flex justify-center gap-4">
                <button
                  onClick={() => setStep('RESULTS')}
                  className="px-8 py-3 text-gray-500 font-bold hover:text-gray-700"
                >
                  Back to Results
                </button>
                <button
                  onClick={handleGeneratePlan}
                  disabled={isGeneratingPlan}
                  className="px-10 py-3 bg-emerald-600 text-white font-bold rounded-full hover:bg-emerald-500 shadow-lg disabled:opacity-50 flex items-center"
                >
                  {isGeneratingPlan ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    'Generate My Hair Plan'
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Plan Block */}
          {step === 'PLAN' && generatedPlan && (
            <div className="p-4 sm:p-8 bg-white">
              <div className="flex flex-col sm:flex-row justify-between items-start mb-8 gap-4">
                <div>
                  <h3 className="text-3xl font-extrabold text-emerald-900 mb-2">{generatedPlan.title}</h3>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-wider">
                      Focus: {generatedPlan.dosha_focus}
                    </span>
                    <span className="text-gray-400 text-sm">Created: {new Date(generatedPlan.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
                <button
                  onClick={() => window.print()}
                  className="hidden sm:block px-4 py-2 border border-emerald-200 text-emerald-700 rounded-lg hover:bg-emerald-50 text-sm font-bold"
                >
                  Save as PDF / Print
                </button>
              </div>

              <div className="bg-emerald-50/50 p-6 rounded-2xl border border-emerald-100 mb-10">
                <h4 className="text-emerald-800 font-bold mb-2 uppercase text-xs tracking-widest">Overview</h4>
                <p className="text-gray-700 leading-relaxed font-medium">{generatedPlan.overview}</p>
              </div>

              <div className="space-y-12">
                {generatedPlan.days.map((day) => {
                  // Normalize data for both Skin (morning/evening) and Hair (morning_routine/night_routine)
                  const morning = day.morning || day.morning_routine;
                  const evening = day.evening || day.night_routine;
                  const routineSteps = morning.routine || morning.steps || [];
                  const eveningSteps = evening.routine || evening.steps || [];
                  const lunch = day.diet.lunch || day.diet.lunch_dinner || "";
                  const dinner = day.diet.dinner || day.diet.lunch_dinner || "";
                  const lunchDinner = day.diet.lunch_dinner || (day.diet.lunch && day.diet.dinner ? `${day.diet.lunch} / ${day.diet.dinner}` : '');
                  const wellness = day.yoga || day.wellness || '';

                  return (
                    <div key={day.day} className="border-l-4 border-emerald-500 pl-6 py-2 relative">
                      <div className="absolute -left-[9px] top-4 w-4 h-4 bg-emerald-500 rounded-full shadow-sm shadow-emerald-200"></div>
                      <div className="mb-6">
                        <h4 className="text-2xl font-bold text-gray-900 flex items-center">
                          Day {day.day}: <span className="text-emerald-700 ml-2">{day.theme || day.title}</span>
                        </h4>
                      </div>

                      {day.tip && (
                        <div className="mb-6 flex items-start gap-3 p-4 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100">
                          <span className="text-xl">💡</span>
                          <p className="text-sm text-emerald-800 font-semibold leading-relaxed">{day.tip}</p>
                        </div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-6">
                          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                            <h5 className="font-bold text-emerald-600 mb-3 flex items-center">
                              <span className="mr-2">🌅</span> Morning Routine {morning.time ? `(${morning.time})` : ''}
                            </h5>
                            <ul className="space-y-2">
                              {routineSteps.map((r, i) => (
                                <li key={i} className="text-gray-700 text-sm flex items-start italic">
                                  <span className="mr-2 opacity-40">•</span> {r}
                                </li>
                              ))}
                            </ul>
                            {morning.ingredients?.length > 0 && (
                              <div className="mt-4 pt-4 border-t border-gray-50">
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Ingredients</p>
                                <p className="text-gray-800 font-medium text-sm">
                                  {Array.isArray(morning.ingredients) ? morning.ingredients.join(", ") : morning.ingredients}
                                </p>
                              </div>
                            )}
                            {(morning.procedure?.length > 0 || morning.tips?.length > 0) && (
                              <div className="mt-4 pt-4 border-t border-gray-50">
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                                  {morning.procedure?.length > 0 ? 'Procedure' : 'Expert Tips'}
                                </p>
                                <ul className="space-y-2">
                                  {(morning.procedure || morning.tips || []).map((step, i) => (
                                    <li key={i} className="flex items-start gap-2 text-xs text-gray-700 leading-relaxed">
                                      <span className="mr-2 opacity-40">•</span> {step.replace(/^\d+\.\s*/, '')}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>

                          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                            <h5 className="font-bold text-emerald-600 mb-3 flex items-center">
                              <span className="mr-2">🧘</span> Yoga & Wellness
                            </h5>
                            <p className="text-gray-700 text-sm font-medium">
                              {Array.isArray(wellness) ? wellness.join(", ") : wellness}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-6">
                          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                            <h5 className="font-bold text-emerald-600 mb-3 flex items-center">
                              <span className="mr-2">🥗</span> Diet Plan
                            </h5>
                            <div className="space-y-3">
                              <div>
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Breakfast:</span>
                                <p className="text-gray-700 text-sm font-medium leading-tight">{day.diet.breakfast}</p>
                              </div>
                              <div>
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Lunch & Dinner:</span>
                                <p className="text-gray-700 text-sm font-medium leading-tight">{lunchDinner}</p>
                              </div>
                              <div className="p-2 bg-rose-50 rounded-lg">
                                <span className="text-[10px] font-bold text-rose-400 uppercase tracking-tighter">Avoid:</span>
                                <p className="text-rose-700 text-xs font-bold">{day.diet.avoid.join(", ")}</p>
                              </div>
                            </div>
                          </div>

                          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                            <h5 className="font-bold text-emerald-600 mb-3 flex items-center">
                              <span className="mr-2">🌙</span> Night Routine {evening.time ? `(${evening.time})` : ''}
                            </h5>
                            <ul className="space-y-2">
                              {eveningSteps.map((r, i) => (
                                <li key={i} className="text-gray-700 text-sm flex items-start italic">
                                  <span className="mr-2 opacity-40">•</span> {r}
                                </li>
                              ))}
                            </ul>
                            {evening.ingredients?.length > 0 && (
                              <div className="mt-4 pt-4 border-t border-gray-50">
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Ingredients</p>
                                <p className="text-gray-800 font-medium text-sm">
                                  {Array.isArray(evening.ingredients) ? evening.ingredients.join(", ") : evening.ingredients}
                                </p>
                              </div>
                            )}
                            {(evening.procedure?.length > 0 || evening.tips?.length > 0) && (
                              <div className="mt-4 pt-4 border-t border-gray-50">
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                                  {evening.procedure?.length > 0 ? 'Procedure' : 'Expert Tips'}
                                </p>
                                <ul className="space-y-2">
                                  {(evening.procedure || evening.tips || []).map((step, i) => (
                                    <li key={i} className="flex items-start gap-2 text-xs text-gray-700 leading-relaxed">
                                      <span className="mr-2 opacity-40">•</span> {step.replace(/^\d+\.\s*/, '')}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-16 pt-10 border-t-2 border-emerald-100 flex justify-center">
                <button
                  onClick={() => { removeImage(); setStep('UPLOAD'); }}
                  className="px-12 py-4 bg-emerald-900 text-white font-bold rounded-full hover:bg-emerald-800 shadow-xl transition-all"
                >
                  Finish and Back Home
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
