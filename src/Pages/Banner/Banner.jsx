import { Link } from "react-router-dom";

const Banner = () => {
    return (
        <div className=" mt-6 hero  h-[30vh] md:h-[50vh] lg:h-[80vh]" style={{ backgroundImage: 'url(https://i.ibb.co/VMqGfMZ/banner.png)' }}>
            <div className="md:hero-overlay bg-opacity-60"></div>
            <div className="hero-content text-center text-neutral-content">
                <div className="max-w-md">
                    <h1 className="mb-5 text-5xl font-bold">What We Do</h1>
                    <p className="mb-5">We Are The Leading Event Planning Agency.Through these events we gather of people and we inspire people to donate with our magnanimity.</p>
                    <a href="#servicesSection"><button  className="btn btn-primary">Our Services</button></a>
                    
                </div>
            </div>
        </div>
    );
};

export default Banner;