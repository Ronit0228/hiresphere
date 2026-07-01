import { useState } from "react";
import {
  CircleUserRound, MapPin, PenLine, Mail,
  FileText, Check, X, ExternalLink, Trash2,
  Building2,
  Briefcase,
  FileCode
} from "lucide-react";
import { FaLinkedin, FaSquareGithub } from "react-icons/fa6";
import useAuthStore from "../../store/authStore";
import api from "../../api/api"
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const InfoRow = ({ icon, label, value, href, isLink, placeholder }) => (
  <div className="flex flex-col gap-1">
    <span className="text-[0.68rem] text-gray-400 font-semibold tracking-widest uppercase flex items-center gap-1.5">
      {icon}
      {label}
    </span>
    {value ? (
      isLink ? (
        <a
          href={href || value}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 text-sm text-[#002745] hover:underline w-fit font-medium"
        >
          {label === "Resume"
            ? "View Resume"
            : label === "Email"
            ? value
            : value?.replace(/^https?:\/\//, "")
          }
          <ExternalLink size={12} />
        </a>
      ) : href ? (
        <a
          href={href}
          className="text-sm text-gray-700 hover:text-blue-600 transition-colors w-fit"
        >
          {value}
        </a>
      ) : (
        <p className="text-sm text-gray-700">{value}</p>
      )
    ) : (
      <p className="text-sm text-gray-400 italic">{placeholder}</p>
    )}
  </div>
);

const EditField = ({ label, icon, name, value, onChange, placeholder, type = "text" }) => (
  <div className="flex flex-col gap-1">
    <label className="text-[0.68rem] text-gray-400 font-semibold tracking-widest uppercase flex items-center gap-1.5">
      {icon}
      {label}
    </label>
    <input
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="text-sm text-gray-700 bg-transparent border-b border-gray-300 focus:border-[#002745] outline-none py-1 transition-colors duration-200 w-full placeholder:text-gray-300"
    />
  </div>
);



const UserProfile = () => {
  const { personalDetails, setPersonalDetails } = useAuthStore();
  const email = personalDetails?.email;

  const [isEditing, setIsEditing] = useState(false);

  const [form, setForm] = useState({
    fullName:               personalDetails?.fullName       || "",
    email:                  personalDetails?.email          || "",
    currentCompany:         personalDetails?.currentCompany || "",
    occupationRole:         personalDetails?.occupationRole || "",
    aboutUser:              personalDetails?.aboutUser      || "",
    city:                   personalDetails?.city           || "",
    country:                personalDetails?.country        || "",
    githubUrl:              personalDetails?.githubUrl      || "",
    linkedinUrl:            personalDetails?.linkedinUrl    || "",
    resumePath:             personalDetails?.resumePath     || "",
    websiteOrPortfolioUrl:  personalDetails?.websiteOrPortfolioUrl || "",
  });

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSave = async () => {
    try {
      const payload = {
        fullName : form.fullName,
        email: form.email,
        currentCompany: form.currentCompany,
        occupationRole: form.occupationRole,
        aboutUser: form.aboutUser,
        city: form.city,
        country: form.country,
        githubUrl: form.githubUrl,
        linkedinUrl: form.linkedinUrl,
        resumePath: form.resumePath,
        websiteOrPortfolioUrl: form.websiteOrPortfolioUrl,
      }
      await api.patch("/api/user/update-user-details", payload );
      const response = await api.get("/api/user/fetch-persional-details");
      
      setPersonalDetails(response.data);
      setForm(response.data);

      toast.success(
        "Profile Details update successfully."
      );
    } catch (error) {
      console.error(error);
      toast.error(
        "Profile Details not updated."
      );
    }
    console.log("Saving:", form);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setForm({
      fullName:    personalDetails?.fullName    || "",
      email:       personalDetails?.email       || "",
      city:        personalDetails?.city        || "",
      aboutUser:   personalDetails?.aboutUser   || "",
      country:     personalDetails?.country     || "",
      githubUrl:   personalDetails?.githubUrl   || "",
      linkedinUrl: personalDetails?.linkedinUrl || "",
      resumePath:  personalDetails?.resumePath  || "",
      websiteOrPortfolioUrl : personalDetails?.websiteOrPortfolioUrl || "",
    });
    setIsEditing(false);
  };

  const nagivate = useNavigate();

  

  return (
    <div className="font-poppins">

      {/* ── Header ── */}
      <div className="flex justify-between border-b border-b-gray-200 pb-2">
        <div className="flex items-center gap-2">
          <CircleUserRound size={25} strokeWidth={2} />
          <div className="text-[0.9rem] font-medium">{personalDetails?.role === "JOBSEEKER" ? "Profile Details" : "Company Profile Details"}</div>
        </div>

        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 text-[0.9rem] font-medium cursor-pointer bg-gray-100 px-5 py-2 rounded-full hover:bg-gray-200 transition-colors"
          >
            <PenLine size={16} strokeWidth={2} />
            Edit
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 text-[0.9rem] font-medium cursor-pointer bg-gray-100 px-5 py-2 rounded-full hover:bg-gray-200 transition-colors text-gray-600"
            >
              <X size={16} strokeWidth={2} />
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 text-[0.9rem] font-medium cursor-pointer bg-[#002745] text-white px-5 py-2 rounded-full hover:bg-[#003a63] transition-colors"
            >
              <Check size={16} strokeWidth={2} />
              Save
            </button>
          </div>
        )}
      </div>

      {/* ── About ── */}
      <div className="mt-1">
        <div className="text-blue-300 font-bold py-5">About</div>

        <div className="flex flex-col gap-5 lg:flex-row sm:gap-10 items-start">

          {/* Avatar */}
          <div className="h-25 w-25 grid place-items-center bg-[#002745] text-white border-2 border-[#002745] rounded-full text-4xl font-poppins font-bold cursor-pointer shrink-0">
            {personalDetails?.profileAvatar}
          </div>

          {/* Fields */}
          <div className="space-y-5 sm:space-y-0 sm:grid sm:grid-cols-2 gap-x-8 gap-y-5">

            {/* Full Name */}
            {isEditing ? (
              <div className="flex flex-col gap-1">
                <label className="text-[0.68rem] text-gray-400 font-semibold tracking-widest uppercase">
                  {personalDetails?.role === "JOBSEEKER" ? "Full name" : "Company name"}
                </label>
                <input
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="e.g. Ronit Kumar"
                  className="text-xl font-bold text-[#002745] bg-transparent border-b border-gray-300 focus:border-[#002745] outline-none py-1 transition-colors duration-200 w-full placeholder:text-gray-300"
                />
              </div>
            ) : (
              <div className="flex flex-col gap-0.5">
                <span className="text-[0.68rem] text-gray-400 font-semibold tracking-widest uppercase">
                  {personalDetails?.role === "JOBSEEKER" ? "Full name" : "Company name"}
                </span>
                {personalDetails?.fullName ? (
                  <h1 className="text-2xl font-bold text-[#002745]">
                    {personalDetails.fullName}
                  </h1>
                ) : (
                  <p className="text-2xl font-bold text-gray-300 italic">Update your name</p>
                )}
              </div>
            )}

            {/* 2-col grid for the rest */}
            <div className="space-y-5 sm:space-y-5 lg:grid lg:grid-cols-2 gap-x-15 gap-y-5">

              {isEditing ? (
                <>
                  {
                    !email && (
                      <EditField
                        label="Email" name="email" type="email"
                        icon={<Mail size={11} />}
                        value={form.email} onChange={handleChange}
                        placeholder="you@email.com"
                      />
                    ) 
                  }
                  <EditField
                    label="City" name="city"
                    icon={<MapPin size={11} />}
                    value={form.city} onChange={handleChange}
                    placeholder="e.g. Gurugram"
                  />
                  <EditField
                    label="Country" name="country"
                    icon={<MapPin size={11} />}
                    value={form.country} onChange={handleChange}
                    placeholder="e.g. India"
                  />
                  {personalDetails?.role === "JOBSEEKER" && 
                    <EditField
                      label="Current company" name="currentCompany"
                      icon={<Building2 size={11} />}
                      value={form.currentCompany} onChange={handleChange}
                      placeholder="e.g. India"
                    />
                  }
                  {personalDetails?.role === "JOBSEEKER" && 
                    <EditField
                      label="Role" name="occupationRole"
                      icon={<Briefcase size={11} />}
                      value={form.occupationRole} onChange={handleChange}
                      placeholder="e.g. India"
                    />
                  }
                </>
              ) : (
                <>
                  <InfoRow
                    label="Email" icon={<Mail size={11} />}
                    value={personalDetails?.email}
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personalDetails?.email}`}
                    isLink
                  />
                  <InfoRow
                    label="Location" icon={<MapPin size={11} />}
                    value={
                      personalDetails?.city && personalDetails?.country
                        ? `${personalDetails.city}, ${personalDetails.country}`
                        : personalDetails?.city || personalDetails?.country || null
                    }
                    placeholder="No location added yet"
                  />

                  {personalDetails?.role === "JOBSEEKER" && 
                    <InfoRow
                      label="Company" icon={<Building2 size={11} />}
                      value={personalDetails?.currentCompany}
                      placeholder="No Company added yet"
                    />
                  }
                  {personalDetails?.role === "JOBSEEKER" && 
                    <InfoRow
                      label="Role" icon={<Briefcase size={11} />}
                      value={personalDetails?.occupationRole}
                      placeholder="No Role added yet"
                    />
                  }
                </>
              )}

            </div>
          </div>
        </div>
      </div>

      {/* ── Social & Links ── */}
      <div className="mt-8 border-t border-gray-200 pt-6">
        <div className="text-blue-300 font-bold mb-5">{personalDetails?.role === "JOBSEEKER" ? "Profile Description" : "Company Description"}</div>
        {isEditing ? (
          <EditField
            label={`${personalDetails?.role === "JOBSEEKER" ? "Profile Description" : "Company Description"}`} name="aboutUser"
            icon={<FileCode size={11} />}
            value={form.aboutUser} onChange={handleChange}
            placeholder="Type some thing about youself"
          />
        ) : (
          <InfoRow
            label={`${personalDetails?.role === "JOBSEEKER" ? "Profile Description" : "Company Description"}`}
            icon={<FileCode size={11} />}
            value={personalDetails?.aboutUser}
            placeholder="No description added yet"
          />
        )}
      </div> 

      {/* ── Social & Links ── */}
      <div className="mt-8 border-t border-gray-200 pt-6">
        <div className="text-blue-300 font-bold mb-5">{personalDetails?.role === "JOBSEEKER" ? "Social & Links" : "Company Social & Links"}</div>

        <div className="space-y-5 sm:space-y-0 sm:grid sm:grid-cols-2 gap-x-8 gap-y-5">

          {isEditing ? (
            <>
              <EditField
                label="GitHub" name="githubUrl" type="url"
                icon={<FaSquareGithub size={11} />}
                value={form.githubUrl} onChange={handleChange}
                placeholder="https://github.com/username"
              />
              <EditField
                label="LinkedIn" name="linkedinUrl" type="url"
                icon={<FaLinkedin size={11} />}
                value={form.linkedinUrl} onChange={handleChange}
                placeholder="https://linkedin.com/in/username"
              />
              <div className="flex flex-col gap-1 col-span-2">
                <label className="text-[0.68rem] text-gray-400 font-semibold tracking-widest uppercase flex items-center gap-1.5">
                  <FileText size={11} /> Resume link
                </label>
                <input
                  name="resumePath"
                  type="url"
                  value={form.resumePath}
                  onChange={handleChange}
                  placeholder="Paste Google Drive / Dropbox shareable link"
                  className="text-sm text-gray-700 bg-transparent border-b border-gray-300 focus:border-[#002745] outline-none py-1 transition-colors duration-200 w-full placeholder:text-gray-300"
                />
                <p className="text-[0.7rem] text-gray-400 mt-1">
                  Upload your PDF to Google Drive, set sharing to "Anyone with link", then paste the URL here.
                </p>
              </div>
              <EditField
                label={personalDetails?.role === "JOBSEEKER" ? "Portfolio" : "Company Website"} name="websiteOrPortfolioUrl" type="url"
                icon={<FaLinkedin size={11} />}
                value={form.websiteOrPortfolioUrl} onChange={handleChange}
                placeholder="https://hiresphere.com"
              />
            </>
          ) : (
            <>
              <InfoRow
                label="GitHub" icon={<FaSquareGithub size={11} />}
                value={personalDetails?.githubUrl}
                isLink 
                placeholder="No GitHub profile added yet"
              />
              <InfoRow
                label="LinkedIn" icon={<FaLinkedin size={11} />}
                value={personalDetails?.linkedinUrl}
                isLink 
                placeholder="No LinkedIn profile added yet"
              />
              <InfoRow
                label="Resume" icon={<FileText size={11} />}
                value={personalDetails?.resumePath}
                isLink 
                placeholder="No resume link added yet"
              />
              <InfoRow
                label={personalDetails?.role === "JOBSEEKER" ? "Portfolio" : "Company Website"} icon={<FaLinkedin size={11} />}
                value={personalDetails?.websiteOrPortfolioUrl}
                isLink 
                placeholder={personalDetails?.role === "JOBSEEKER" ? "No Portfolio added yet" : "No Company website added yet"}
              />
            </>
          )}

        </div>
      </div>

      {/* ── Danger Zone ── */}
      <div className="mt-10 border-t border-gray-200 pt-6">
        <div className="text-red-400 font-bold mb-2">Danger Zone</div>
        <div className="sm:flex items-center justify-between bg-red-50 border border-red-100 rounded-xl px-5 py-4">
          <div>
            <p className="text-sm font-semibold text-gray-700">Delete Account</p>
            <p className="text-xs text-gray-400 mt-0.5">
              Permanently delete your account and all associated data. This cannot be undone.
            </p>
          </div>
          <button
            onClick={ async () => {
              try{
                await api.delete("/api/user/delete-user");
                localStorage.removeItem("accessToken");
                toast.success(
                    "Account Delete Successfully",
                );
                nagivate("/")
              } catch(error) {
                console.error(error);
              }
              console.log("Delete account");
            }}
            className="mt-5 sm:mt-0 flex items-center gap-2 text-sm font-medium text-red-500 border border-red-300 px-4 py-2 rounded-full hover:bg-red-500 hover:text-white hover:border-red-500 transition-all duration-200 cursor-pointer shrink-0 ml-6"
          >
            <Trash2 size={15} />
            Delete Account
          </button>
        </div>
      </div>

    </div>
  );
};

export default UserProfile;
