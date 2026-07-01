import { Link } from "react-router-dom";

const Footer = () => {

  return (
    <footer className="bg-[#EAF2FA] px-6 sm:px-10 lg:px-16 py-12">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 font-poppins">

        {/* Company Info */}
        <div className="col-span-2 lg:col-span-1">
          <h1 className="text-2xl font-bold text-[#002745]">
            HireSphere
          </h1>

          <h2 className="mt-5 text-lg font-semibold">
            Call us
          </h2>

          <p className="mt-2 text-lg font-semibold text-[#0969c3]">
            +91 98765 43210
          </p>

          <div className="mt-5 text-gray-600 text-sm leading-6">
            <p>Connaught Place, New Delhi</p>
            <p>India</p>
            <p>support@hiresphere.com</p>
          </div>
        </div>

        {/* For Candidates */}
        <div>
          <h2 className="text-lg font-semibold mb-4">
            Candidates
          </h2>

          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link className="hover:text-[#0969c3]">Find Jobs</Link></li>
            <li><Link className="hover:text-[#0969c3]">Browse Companies</Link></li>
            <li><Link className="hover:text-[#0969c3]">Saved Jobs</Link></li>
            <li><Link className="hover:text-[#0969c3]">Applied Jobs</Link></li>
            <li><Link className="hover:text-[#0969c3]">Dashboard</Link></li>
          </ul>
        </div>

        {/* For Employers */}
        <div>
          <h2 className="text-lg font-semibold mb-4">
            Recruiters
          </h2>

          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link className="hover:text-[#0969c3]">Post a Job</Link></li>
            <li><Link className="hover:text-[#0969c3]">Manage Jobs</Link></li>
            <li><Link className="hover:text-[#0969c3]">Find Candidates</Link></li>
            <li><Link className="hover:text-[#0969c3]">Dashboard</Link></li>
            <li><Link className="hover:text-[#0969c3]">Company Profile</Link></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h2 className="text-lg font-semibold mb-4">
            Resources
          </h2>

          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link className="hover:text-[#0969c3]">Career Tips</Link></li>
            <li><Link className="hover:text-[#0969c3]">Resume Builder</Link></li>
            <li><Link className="hover:text-[#0969c3]">Interview Guide</Link></li>
            <li><Link className="hover:text-[#0969c3]">Blog</Link></li>
            <li><Link className="hover:text-[#0969c3]">Job Alerts</Link></li>
          </ul>
        </div>

        {/* About */}
        <div>
          <h2 className="text-lg font-semibold mb-4">
            About
          </h2>

          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link to="/about" className="hover:text-[#0969c3]">About HireSphere</Link></li>
            <li><Link className="hover:text-[#0969c3]">Contact Us</Link></li>
            <li><Link className="hover:text-[#0969c3]">FAQs</Link></li>
            <li><Link className="hover:text-[#0969c3]">Privacy Policy</Link></li>
            <li><Link className="hover:text-[#0969c3]">Terms & Conditions</Link></li>
          </ul>
        </div>

      </div>

      <div className="border-t border-gray-300 mt-10 pt-5 text-center text-xs sm:text-sm text-gray-500">
        © {new Date().getFullYear()} HireSphere. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;