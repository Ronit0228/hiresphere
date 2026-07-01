import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { HiOutlineMail } from "react-icons/hi";
import { HiOutlineLockClosed } from "react-icons/hi";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import api from "../api/api"
import useAuthStore from "../store/authStore";
import { IoMdLogIn } from "react-icons/io";
import toast from "react-hot-toast";

const candidateSchema = z.object({
  role: z.literal("JOBSEEKER"),
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  city: z.string().min(1, "City is required"),
  country: z.string().min(1, "Country is required"),
});

const companySchema = z.object({
  role: z.literal("RECRUITER"),
  companyName: z.string().min(1, "Company name is required"),
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  city: z.string().min(1, "City is required"),
  country: z.string().min(1, "Country is required"),
});

const signupSchema = z.discriminatedUnion("role", [candidateSchema, companySchema]);

const inputClass = (error) =>
  `w-full border rounded-full py-4 pl-5 pr-12 text-sm text-gray-700 placeholder-gray-400 focus:outline-none transition ${
    error ? "border-red-400 focus:border-red-400" : "border-gray-200 focus:border-blue-500"
  }`;

const ErrorMsg = ({ error }) =>
  error ? <p className="text-red-500 text-xs mt-1 pl-4">{error.message}</p> : null;

const SignupModal = () => {
  const [role, setRole] = useState("JOBSEEKER");
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { setRegisterEmail} = useAuthStore();

  const [searchParams] = useSearchParams();

  const showPopup = searchParams.get("error") === "oauth_exists"

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: { role: "JOBSEEKER" },
  });

  const handleRoleChange = (newRole) => {
    setRole(newRole);
    reset({ role: newRole });
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try{
      const payload= {
        fullName: role === "JOBSEEKER" ? data.fullName : data.companyName,
        email: data.email,
        country: data.country,
        city: data.city,
        role: data.role,
        password: data.password,
      };

      await api.post("/api/auth/signup", payload);

      toast.success("Account Create Successful");
      setRegisterEmail(data.email);
      navigate("/signup/verify");
      reset()
    } catch(error) {

      toast.error(error.response?.data?.message || "Something went Wrong");
      console.log(error.response?.data);
      console.log(error.response?.status);
      console.log(error);
    } finally {
        setIsSubmitting(false)
    }
  };


  return (
    <div className="fixed inset-0 bg-black/45 flex items-center justify-center px-4">

      { showPopup && (
          <div className="fixed inset-0 bg-black/45 flex items-center justify-center px-4 z-50">
            <div className="bg-red-400 px-5 py-5 rounded-3xl flex flex-col text-white font-poppins gap-5">
              User already exists with this OAuth provider.Please login.
              <button
                onClick={() => navigate("/login")}
                className="font-bold cursor-pointer flex gap-2 items-center justify-center"
              >
                Login <IoMdLogIn />
              </button>
            </div>
          </div>
        )
      }

      <div className="bg-white rounded-3xl p-8 w-full max-w-md">

        <h2 className="text-center text-2xl font-bold text-gray-900 mb-6">
          Create an account
        </h2>

        {/* Role Toggle */}
        <div className="flex border border-gray-200 rounded-full p-1 mb-6">
          <button
            type="button"
            onClick={() => handleRoleChange("JOBSEEKER")}
            className={`flex-1 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
              role === "JOBSEEKER"
                ? "bg-[#002B55] text-white"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            I am Jobseeker
          </button>
          <button
            type="button"
            onClick={() => handleRoleChange("RECRUITER")}
            className={`flex-1 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
              role === "RECRUITER"
                ? "bg-[#002B55] text-white"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            I am Recruiter
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          {/* Hidden role field */}
          <input type="hidden" {...register("role")} value={role} />

          {/* Candidate: Full Name */}
          {role === "JOBSEEKER" && (
            <div>
              <input
                {...register("fullName")}
                type="text"
                placeholder="Full name"
                className={inputClass(errors.fullName)}
              />
              <ErrorMsg error={errors.fullName} />
            </div>
          )}

          {/* Company: Company Name */}
          {role === "RECRUITER" && (
            <div>
              <input
                {...register("companyName")}
                type="text"
                placeholder="Company name"
                className={inputClass(errors.companyName)}
              />
              <ErrorMsg error={errors.companyName} />
            </div>
          )}

          {/* Email */}
          <div>
            <div className="relative">
              <input
                {...register("email")}
                type="email"
                placeholder="Email address"
                className={inputClass(errors.email)}
              />
              <HiOutlineMail className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
            </div>
            <ErrorMsg error={errors.email} />
          </div>

          {/* City + Country side by side */}
          <div className="flex gap-3">
            <div className="flex-1">
              <input
                {...register("city")}
                type="text"
                placeholder="City"
                className={inputClass(errors.city)}
              />
              <ErrorMsg error={errors.city} />
            </div>
            <div className="flex-1">
              <input
                {...register("country")}
                type="text"
                placeholder="Country"
                className={inputClass(errors.country)}
              />
              <ErrorMsg error={errors.country} />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="relative">
              <input
                {...register("password")}
                type="password"
                placeholder="Create password"
                className={inputClass(errors.password)}
              />
              <HiOutlineLockClosed className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
            </div>
            <ErrorMsg error={errors.password} />
          </div>
          
          {/* Social Buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => {
                window.location.href = `http://localhost:8080/oauth2/authorization/google?action=signup&role=${role}`
              }}
              type="button"
              className="flex-1 flex items-center justify-center gap-2 border border-gray-200 rounded-full py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition font-medium"
            >
              <FcGoogle className="text-lg shrink-0" />
              <span>Google</span>
            </button>
            <button
              onClick={() => {
                window.location.href = `http://localhost:8080/oauth2/authorization/github?action=signup&role=${role}`
              }}
              type="button"
              className="flex-1 flex items-center justify-center gap-2 border border-gray-200 rounded-full py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition font-medium"
            >
              <FaGithub className="text-lg shrink-0" />
              <span>GitHub</span>
            </button>
          </div>
          

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-full transition"
          >
            {isSubmitting ? "Creating account..." : "Continue"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="text-blue-600 hover:underline bg-transparent border-none cursor-pointer p-0"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
};

export default SignupModal;