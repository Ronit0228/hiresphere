import { useEffect, useRef  } from "react";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../store/authStore";
import { jwtDecode } from "jwt-decode";

const OAuthSuccessPage = () => {

    const navigate = useNavigate();
    const login = useAuthStore((state) => state.login);
    const handled = useRef(false);

    useEffect(() => {   
        if(handled.current) return;
        handled.current = true;

        try {
            const params = new URLSearchParams(window.location.search);
            const accessToken = params.get("accessToken");

            if (!accessToken) {
                console.error("No token found in URL");
                navigate("/login");
                return;
            }

            const decoded = jwtDecode(accessToken);
            const role = decoded.role;
            
            localStorage.setItem("accessToken", accessToken);
            login(accessToken, decoded);

            if(role === "JOBSEEKER") {
                navigate("/candidate/dashboard/profile", { replace: true });
            } else {
                navigate("/recruiter/dashboard", { replace: true });
            }
            
        } catch (err) {
            console.error("OAuth error:", err);
            navigate("/login", { replace: true });
        }

    }, [navigate, login])

    return (
        <div className="h-screen w-full flex items-center justify-center bg-[#0a0a0f]">
            <p className="text-[#f0ede8] text-lg animate-pulse">Signing you in...</p>
        </div>
    );
}

export default OAuthSuccessPage