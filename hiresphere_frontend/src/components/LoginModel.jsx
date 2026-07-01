import { useForm } from "react-hook-form";
import { z } from "zod";
import { HiOutlineMail } from "react-icons/hi";
import { HiOutlineLockClosed } from "react-icons/hi";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../api/api";
import useAuthStore from "../store/authStore";
import { jwtDecode } from "jwt-decode";
import toast from "react-hot-toast";

const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Enter a valid email address"),
  password: z
    .string()
    .min(1, "Password must be at least 8 characters"),
});

const LoginModal = () => {
  const [isSubmitting, setIsSubmitting] = useState();
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const { setPersonalDetails} = useAuthStore();
  

  const {
    register,
    handleSubmit,
    formState: { errors},
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: "onChange"
  });

  const handleSendOtpToNotVerifiedUser = async (email) => {

    try {
      const response = await api.post(
        "/api/auth/send-otp-not-verified",
        { email }
      );
      
      console.log(response.data);
    } catch (err) {
      console.error("OTP API Error:", err.response?.data);
      console.error("Status:", err.response?.status);
    }

  } 

  const onSubmit = async (data) => {
    if(isSubmitting) return;

    setIsSubmitting(true);
    
    try{
      const response = await api.post("/api/auth/login", {
        email: data.email,
        password: data.password
      });
      
      toast.success("Login successful");
      const accessToken = response.data.accessToken;
      const decoded = jwtDecode(accessToken);
      const role = decoded.role;
      
      login(accessToken, decoded);
      // Fetch profile immediately
      const personalResponse = await api.get(
        "/api/user/fetch-persional-details"
      );

      setPersonalDetails(personalResponse.data);
      
      if(role === "JOBSEEKER") {
          navigate("/candidate/dashboard/profile", { replace: true });
      } else {
          navigate("/recruiter/dashboard/profile", { replace: true });
      }

    } catch(err) {
      
      const errorMessage = err.response?.data?.message || "Login Failed";

      toast.error(errorMessage || "Login Failed");

      if(errorMessage === "User not Verified. Please verify your account") {
        await handleSendOtpToNotVerifiedUser(data.email);
        alert("Your account is not verified. A new OTP has been sent.");
        navigate("/signup/verify");
      }

    } finally {
      setIsSubmitting(false);
    }
    
  };

  return (
    <div className="min-h-screen bg-black/45 flex items-center justify-center px-4 py-8">
      <div className="bg-white rounded-3xl p-6 sm:p-8 w-full max-w-sm sm:max-w-md">

        {/* Illustration */}
        <div className="flex justify-center mb-4">
          <img
            className="w-24 sm:w-30"
            src="https://pixelprime.co/themes/jobster-wp/demo-1/wp-content/themes/jobster/images/signin-fig.png"
            alt="Login illustration"
          />
        </div>

        <h2 className="text-center text-xl sm:text-2xl font-bold text-gray-900 mb-5">
          Welcome back!
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 sm:space-y-4">

          {/* Email */}
          <div>
            <div className="relative">
              <input
                {...register("email")}
                type="email"
                placeholder="Email address"
                className={`w-full border rounded-full py-3 sm:py-4 pl-5 pr-12 text-sm text-gray-700 placeholder-gray-400 focus:outline-none transition
                  ${errors.email ? "border-red-400 focus:border-red-400" : "border-gray-200 focus:border-blue-500"}`}
              />
              <HiOutlineMail className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
            </div>
            {errors.email && (
              <p className="text-red-500 text-xs mt-1 pl-4">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="relative">
              <input
                {...register("password")}
                type="password"
                placeholder="Password"
                className={`w-full border rounded-full py-3 sm:py-4 pl-5 pr-12 text-sm text-gray-700 placeholder-gray-400 focus:outline-none transition
                  ${errors.password ? "border-red-400 focus:border-red-400" : "border-gray-200 focus:border-blue-500"}`}
              />
              <HiOutlineLockClosed className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
            </div>
            {errors.password && (
              <p className="text-red-500 text-xs mt-1 pl-4">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 sm:py-4 rounded-full transition text-sm sm:text-base"
          >
            {isSubmitting ? "Signing in..." : "Continue"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-xs text-gray-400 whitespace-nowrap">or continue with</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Social Buttons */}
        <div className="flex gap-3">
          <button
            onClick={() => {
              window.location.href = `http://localhost:8080/oauth2/authorization/google?action=login`
            }}
            type="button"
            className="flex-1 flex items-center justify-center gap-2 border border-gray-200 rounded-full py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition font-medium"
          >
            <FcGoogle className="text-lg shrink-0" />
            <span>Google</span>
          </button>
          <button
            onClick={() => {
              window.location.href = `http://localhost:8080/oauth2/authorization/github?action=login`
            }}
            type="button"
            className="flex-1 flex items-center justify-center gap-2 border border-gray-200 rounded-full py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition font-medium"
          >
            <FaGithub className="text-lg shrink-0" />
            <span>GitHub</span>
          </button>
        </div>

        <a
          href="/forgot-password"
          className="block text-center text-blue-600 text-sm mt-4 hover:underline"
        >
          Forgot password
        </a>

        <p className="text-center text-xs sm:text-sm text-gray-500 mt-3">
          New to HireSphere?{" "}
          <button
            type="button"
            onClick={() => navigate("/signup")}
            className="text-blue-600 hover:underline bg-transparent border-none cursor-pointer p-0"
          >
            Create an account
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginModal;