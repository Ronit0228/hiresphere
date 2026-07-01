import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import { useEffect} from "react";
import useAuthStore from "./store/authStore";
import api from "./api/api";

const MainLayout = () => {
  const { personalDetails, setPersonalDetails} = useAuthStore();

  useEffect(() => {
    if (personalDetails) return;

    const fetchPersoanlDetails = async () => {
      try {
        const response = await api.get("/api/user/fetch-persional-details");     
        setPersonalDetails(response.data);
      } catch(error) {
        console.error(error);
      }
    }

    fetchPersoanlDetails();

  }, [personalDetails, setPersonalDetails]);

  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};

export default MainLayout;