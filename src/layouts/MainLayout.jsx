import { Outlet } from "react-router-dom";

const MainLyout = () => {
    return (
        <div className="max-w-6xl mx-auto">
            <Outlet></Outlet>
        </div>
    );
};

export default MainLyout;