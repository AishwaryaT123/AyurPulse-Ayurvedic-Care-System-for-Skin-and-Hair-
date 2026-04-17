import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Loader2 } from "lucide-react";

export default function Login() {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [isDoctorSignup, setIsDoctorSignup] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Common Fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Signup Fields (Patient & Doctor)
  const [name, setName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Doctor-Specific Fields
  const [specialization, setSpecialization] = useState("");
  const [clinicAddress, setClinicAddress] = useState("");
  const [experienceYears, setExperienceYears] = useState("");

  const navigate = useNavigate();
  const { login, registerPatient, registerDoctor } = useAuth();

  const validateEmail = (email) => {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(email);
  };

  const handleToggleMode = (mode) => {
    setIsLoginMode(mode);
    setErrorMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!validateEmail(email)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setIsLoading(true);

    try {
      if (isLoginMode) {
        // Handle Login
        const user = await login(email, password);
        // Redirect based on role
        if (user.role === 'doctor') {
          navigate("/doctor-dashboard");
        } else {
          navigate("/patient-dashboard");
        }

      } else {
        // Handle Signup
        if (password !== confirmPassword) {
          setErrorMsg("Passwords do not match.");
          setIsLoading(false);
          return;
        }

        if (isDoctorSignup) {
          if (!specialization) {
            setErrorMsg("Please select a specialization.");
            setIsLoading(false);
            return;
          }
          await registerDoctor({
            full_name: name,
            email,
            password,
            specialization,
            clinic_address: clinicAddress,
            experience_years: parseInt(experienceYears, 10) || 0
          });
        } else {
          await registerPatient(name, email, password);
        }

        alert("Registration Successful! Please log in.");
        setIsLoginMode(true);
      }
    } catch (error) {
      // Extract error message from FastAPI standard 422 or 400 responses
      const msg = error.response?.data?.detail
        ? (typeof error.response.data.detail === 'string' ? error.response.data.detail : error.response.data.detail[0]?.msg)
        : "An error occurred. Please try again.";
      setErrorMsg(msg || "Invalid credentials or request error.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center my-16 py-6">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg shadow-emerald-400">
        <div className="flex justify-center mb-4">
          <h2 className="text-3xl font-semibold text-center text-green-800">
            {isLoginMode ? "Welcome Back" : "Join AyurPulse"}
          </h2>
        </div>

        {errorMsg && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-4 text-center border border-red-200">
            {errorMsg}
          </div>
        )}

        {/* Login / Signup Toggle */}
        <div className="relative flex h-12 mb-6 border border-emerald-300 rounded-full bg-emerald-50 overflow-hidden shadow-inner">
          <button
            type="button"
            onClick={() => handleToggleMode(true)}
            className={`w-1/2 text-lg font-medium transition-all z-10 ${isLoginMode ? "text-white" : "text-emerald-800 hover:bg-emerald-100"
              }`}
          >
            Login
          </button>

          <button
            type="button"
            onClick={() => handleToggleMode(false)}
            className={`w-1/2 text-lg font-medium transition-all z-10 ${!isLoginMode ? "text-white" : "text-emerald-800 hover:bg-emerald-100"
              }`}
          >
            Sign Up
          </button>

          <div
            className={`absolute top-0 h-full w-1/2 rounded-full bg-gradient-to-r from-emerald-600 via-green-500 to-emerald-400 transition-all duration-300 ease-in-out ${isLoginMode ? "left-0" : "left-1/2"
              }`}
          ></div>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>

          {/* Sign Up Mode Extras */}
          {!isLoginMode && (
            <>
              {/* Role Toggle for Registration */}
              <div className="flex bg-gray-100 p-1 rounded-lg outline-none shadow-sm mb-4">
                <button
                  type="button"
                  className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-colors ${!isDoctorSignup ? "bg-white text-emerald-700 shadow" : "text-gray-500 hover:text-gray-700"
                    }`}
                  onClick={() => setIsDoctorSignup(false)}
                >
                  I am a Patient
                </button>
                <button
                  type="button"
                  className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-colors ${isDoctorSignup ? "bg-white text-emerald-700 shadow" : "text-gray-500 hover:text-gray-700"
                    }`}
                  onClick={() => setIsDoctorSignup(true)}
                >
                  I am a Doctor
                </button>
              </div>

              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                required
                className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 placeholder-gray-400 transition"
              />
            </>
          )}

          <input
            type="email"
            placeholder="Email Address"
            title="Please enter a valid email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
            className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 placeholder-gray-400 transition"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
            className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 placeholder-gray-400 transition"
          />

          {!isLoginMode && (
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
              required
              className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 placeholder-gray-400 transition"
            />
          )}

          {/* Doctor Specific Registration Fields */}
          {!isLoginMode && isDoctorSignup && (
            <div className="space-y-4 pt-2 border-t border-gray-100">
              <h3 className="text-sm font-medium text-emerald-800">Professional Details</h3>
              <select
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                required
                className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 appearance-none bg-white font-medium text-gray-700"
              >
                <option value="" disabled>Select Specialization</option>
                <option value="Ayurvedic Dermatology">Ayurvedic Dermatology</option>
                <option value="Skin Rejuvenation">Skin Rejuvenation</option>
                <option value="Anti-Aging (Rasayana)">Anti-Aging (Rasayana)</option>
                <option value="General Ayurveda">General Ayurveda</option>
                <option value="Ayurvedic Trichology">Ayurvedic Trichology</option>
              </select>

              <input
                type="text"
                placeholder="Clinic Address"
                value={clinicAddress}
                onChange={(e) => setClinicAddress(e.target.value)}
                required
                className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 placeholder-gray-400 transition"
              />

              <input
                type="number"
                placeholder="Years of Experience"
                min="0"
                value={experienceYears}
                onChange={(e) => setExperienceYears(e.target.value)}
                required
                className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 placeholder-gray-400 transition"
              />
            </div>
          )}

          {isLoginMode && (
            <div className="text-right pb-2">
              <a href="#" className="text-sm text-green-700 hover:text-green-900 font-medium transition-colors">
                Forgot Password?
              </a>
            </div>
          )}

          <button
            className="w-full p-3 mt-4 bg-gradient-to-r from-emerald-600 via-green-500 to-emerald-400 text-white rounded-full text-lg font-medium hover:shadow-lg hover:-translate-y-0.5 transition-all transform active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? <Loader2 className="animate-spin mr-2" /> : (isLoginMode ? "Login" : "Sign Up")}
          </button>

          <p className="text-center text-sm text-gray-600 pt-4">
            {isLoginMode ? "Don't have an account? " : "Already have an account? "}
            <button
              type="button"
              className="text-green-700 font-semibold hover:underline"
              onClick={() => handleToggleMode(!isLoginMode)}
            >
              {isLoginMode ? "Sign up now" : "Login"}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}