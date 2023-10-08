
const EventPortfolio = () => {
    return (
        <div className="mt-10">
            <h2 className="mb-6 text-2xl md:text-5xl font-bold text-center">Events Photos</h2>
            <div className="flex">
                <div className="basis-2/6"><img src="https://i.ibb.co/cL7mVZ2/events1.jpg" alt="" /></div>
                <div className="basis-2/6"><img src="https://i.ibb.co/p22dqWW/events2.jpg" alt="" /></div>
                <div className="basis-2/6"><img src="https://i.ibb.co/z5Qy8Lp/events3.jpg" alt="" /></div>
            </div>
            <div className="flex">
                {/* <div className="basis-2/6"><img src="/card1.jpg" alt="" /></div> */}
                <div className="basis-2/6"><img src="https://i.ibb.co/j6W0nGH/events4.jpg" alt="" /></div>
                <div className="basis-2/6"><img src="https://i.ibb.co/9tCXf45/events5.jpg" alt="" /></div>
                <div className="basis-2/6"><img src="https://i.ibb.co/cc0vpM2/events6.jpg" alt="" /></div>
            </div>
            {/* <div className="flex">
                <div className="basis-2/6"><img src="/event5.jpeg" alt="" /></div>
                <div className="basis-2/6"><img className=" md:h-[156px] md:w-[400px] lg:h-[192px] lg:w-[500px]" src="/event7.jpeg" alt="" /></div>
                <div className="basis-2/6"><img src="/event4.jpg" alt="" /></div>
            </div> */}
        </div>
    );
};

export default EventPortfolio;