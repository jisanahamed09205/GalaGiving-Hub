import { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router-dom";
import ViewDetailsCard from "./ViewDetailsCard";
import Navbar from '../Navbar/Navbar';

const ViewDetails = () => {

    const [details,setDetails] =useState([]);

    const pearm = useParams();

    const loadDetails = useLoaderData();

    useEffect(()=>{
        const findDetailsPage = loadDetails?.find(detail=> detail.id == pearm.id)
        // console.log(findDetailsPage)
        setDetails(findDetailsPage)
    },[pearm,loadDetails])
    console.log(details);

    return (
        <div>
            <Navbar></Navbar>
            <div className="mt-6">
                <h2 className="mb-6 text-2xl md:text-5xl font-bold text-center">Our Details Page</h2>
                <ViewDetailsCard details={details}></ViewDetailsCard>
            </div>
        </div>
    );
};

export default ViewDetails;