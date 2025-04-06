import { Link } from "react-router-dom";

const Profile = () => {
    return (
        <div className="h-screen flex justify-center items-center ">
            <h1 className=" text-4xl text-center">Empty <br /> <span><Link to='/'><button className="btn btn-error font-semibold">Go Home</button></Link></span></h1>
        </div>
    );
};

export default Profile;