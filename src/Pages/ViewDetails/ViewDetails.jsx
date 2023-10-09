import { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router-dom";
import ViewDetailsCard from "./ViewDetailsCard";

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
        <div className="mt-6">
            <h2 className="mb-6 text-2xl md:text-5xl font-bold text-center">Our Details Page</h2>
            <ViewDetailsCard details={details}></ViewDetailsCard>
            {/* <div className="image_wrapper hero h-96 md:min-h-screen" style={{backgroundImage:`url(${picture})`}}> */}
            {/* <div className="image_wrapper hero h-96 md:min-h-screen" style={{backgroundImage:`url(https://i.ibb.co/VMqGfMZ/banner.png)`}}>
                <div className="overlay overlay_1 text-neutral-content">
                    <button className="btn btn-primary normal-case text-white border-none">Donate : price</button>
                </div>
            </div>
            <h1 className="mt-14 text-2xl md:text-5xl font-bold">Lorem ipsum dolor sit.</h1>
            <p className="mt-6 mb-32">Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae, error.</p> */}
        </div>
    );
};

export default ViewDetails;