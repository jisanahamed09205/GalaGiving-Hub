import { useLoaderData } from "react-router-dom";
import Banner from "../Banner/Banner";
import Footer from "../Footer/Footer";
import Navbar from "../Navbar/Navbar";
import Cards from "../ServiceCard/Cards";
import EventPortfolio from "../EventPortfolio/EventPortfolio";
import FutureSection from "../FutureSection/FutureSection";

const Home = () => {
    
    const LoadData = useLoaderData();
    // console.log(LoadData);

    return (
        <div>
            <Navbar></Navbar>
            <Banner></Banner>
            <EventPortfolio></EventPortfolio>
            <div className="mt-10">
                <h2 id="servicesSection" className="mb-6 text-2xl md:text-5xl font-bold text-center">Our Services</h2>
                <div className=" grid grid-cols-1 md:grid-cols-2 gap-5">
                    {
                        LoadData.map (cardData => <Cards key={cardData.id} cardData={cardData}></Cards>)
                    }
                </div>

            </div>

            <FutureSection></FutureSection>

            <Footer></Footer>
        </div>
    );
};

export default Home;