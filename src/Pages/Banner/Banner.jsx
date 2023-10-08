import { Link } from "react-router-dom";

const Banner = () => {
    return (
        <div className="hero  h-[30vh] md:h-[50vh] lg:h-[80vh]" style={{ backgroundImage: 'url(https://i.ibb.co/VMqGfMZ/banner.png)' }}>
            <div className="md:hero-overlay bg-opacity-60"></div>
            <div className="hero-content text-center text-neutral-content">
                <div className="max-w-md">
                    <h1 className="mb-5 text-5xl font-bold">Hello there</h1>
                    <p className="mb-5">Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem quasi. In deleniti eaque aut repudiandae et a id nisi.</p>
                    <a href="#servicesSection"><button  className="btn btn-primary">Our Services</button></a>
                    
                </div>
            </div>
        </div>
    );
};

export default Banner;