import { Link, NavLink } from "react-router-dom";
import defaultUserPic from '../../assets/user.png'
import { useContext } from "react";
import { AuthContext } from "../../Provider/AuthProvider";

const Navbar = () => {

    const {user,LogOut} = useContext(AuthContext);

    const handleSignOut = () =>{
        LogOut()
            .then()
            .catch(error=>{
                console.error(error);
            })
    }

    const navLinks = <>
        <li>
            <NavLink
                to="/"
                className={({ isActive, isPending }) =>
                    isPending ? "pending" : isActive ? "text-[#3a5ae6] underline" : ""
                }
            >
                Home
            </NavLink>
        </li>
        <li>
            <NavLink
                to="/Login"
                className={({ isActive, isPending }) =>
                    isPending ? "pending" : isActive ? "text-[#3a5ae6] underline" : ""
                }
            >
                Login
            </NavLink>
        </li>
        <li>
            <NavLink
                to="/about"
                className={({ isActive, isPending }) =>
                    isPending ? "pending" : isActive ? "text-[#3a5ae6] underline" : ""
                }
            >
                About
            </NavLink>
        </li>
        <li>
            <NavLink
                to="/profile"
                className={({ isActive, isPending }) =>
                    isPending ? "pending" : isActive ? "text-[#3a5ae6] underline" : ""
                }
            >
                Profile
            </NavLink>
        </li>
    </>

    return (
        <div className="navbar bg-base-100 mt-4">
            <div className="navbar-start">
                <div className="dropdown">
                    <label tabIndex={0} className=" lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
                    </label>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
                        {navLinks}
                    </ul>
                </div>
                <a className="flex items-center font-bold normal-case text-2xl"><img src="/logo2.png" alt="" />Charity Gala</a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className=" text-xl menu menu-horizontal px-1">
                    {navLinks}
                </ul>
            </div>
            <div className="navbar-end">
                <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                    <div className="w-10 rounded-full">
                    <img src={defaultUserPic} />
                        {/* {
                            user ?  <img src={defaultUserPic} /> : <img>{user.photoURL}</img>
                        } */}
                    </div>
                </label>
                {
                    user && <span>{user.displayName}</span>
                }
                {
                    user ?
                    <button onClick={handleSignOut} className="btn normal-case">SignOut</button>
                    :
                        <Link to='/login'>
                            <button className="btn normal-case">Login</button>
                        </Link>
                }
            </div>
        </div>
    );
};

export default Navbar;