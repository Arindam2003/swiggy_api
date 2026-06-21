import { useState } from "react";
import { LOGO_URL } from "../utils/constatData";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";

const HeadingComponent = () => {

    const [login, setlogin] = useState("Login");

    const toggle=()=>{
        if(login==="Login")
        {
            setlogin("Logout");
        }else{
            setlogin("Login");
        }
    }

    const onlineStatus=useOnlineStatus();


    return (
        <div className='shadow-[0_10px_20px_rgba(240,_46,_1170,_0.9)] h-full w-full flex justify-between rounded-2xl overflow-hidden'>
            <div className="px-2">
                <img src={LOGO_URL} alt="logo" className='w-25 object-cover' />
                <h3 className="my-auto">Status - { onlineStatus?"✅ Online":"🔴 offline" }</h3>
            </div>
            <div className='navlinks'>
                <ul className='flex justify-between w-180 items-center h-full mr-10'>
                    <li className='px-5 py-1 border-b-4 cursor-pointer hover:scale-90 transition-all rounded-2xl bg-gradient-to-b from-yellow-300 to-amber-500 font-bold'> <Link to="/grocery">Grocery</Link></li>
                    <li className='px-5 py-1 border-b-4 cursor-pointer hover:scale-90 transition-all rounded-2xl bg-gradient-to-b from-pink-300 to-red-500 font-bold text-blue-950'> <Link to="/"> Home</Link></li>
                    <li className='px-5 py-1 border-b-4 cursor-pointer hover:scale-90 transition-all rounded-2xl bg-gradient-to-b from-pink-300 to-red-500 font-bold text-blue-950 '> <Link to="/about">About</Link></li>
                    <li className='px-5 py-1 border-b-4 cursor-pointer hover:scale-90 transition-all rounded-2xl bg-gradient-to-b from-pink-300 to-red-500 font-bold text-blue-950 '><Link to="/contact">Contact Us </Link> </li>
                    <li className='px-5 py-1 border-b-4 cursor-pointer hover:scale-90 transition-all rounded-2xl bg-gradient-to-b from-pink-300 to-red-500 font-bold text-blue-950 '> <Link to="/cart"> Cart</Link></li>
                    <button className='px-5 w-25 border-b-4 py-1 rounded-2xl bg-gradient-to-b from-yellow-300 to-amber-500 font-bold cursor-pointer hover:scale-90 transition-all' 
                    onClick={()=>{
                        toggle();
                    }}>{login}</button>
                </ul>
            </div>
        </div>
    )
}

export default HeadingComponent;