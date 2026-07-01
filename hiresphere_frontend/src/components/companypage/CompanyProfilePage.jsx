import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import api from "../../api/api";
import ComapanyComponentProfile from "./CompanyComponentsProfile";


const CompanyProfilePage = () => {

    const { id } = useParams();

    const[company, setCompany] = useState(null);
    const[loading, setLoading] = useState(false);


    useEffect(() => {
        const fetchCompany = async () => {
            setLoading(true);
            try {
                const response = await api.get(`/api/all/candidate/profile/${id}`,);
                setCompany(response.data);
            } catch (error) {
                console.error(error);
                
            } finally{
                setLoading(false)
            }
        }

        fetchCompany();

    }, [id])

    if (loading) return <p>Loading...</p>;
    if (!company) return <p>Company not found</p>;

    return (
        <div>
            <ComapanyComponentProfile company={company} />
        </div>
    )
}

export default CompanyProfilePage