import React from 'react';
import navImg from '../assets/logo.png'
import coinImg from '../assets/currency.png'
const Navbar = ({coin}) => {
    return (
        <div className="navbar pt-7">
            <div className="flex-1">
                <img src={navImg} alt="" />
            </div>
            <div className="flex-none">
                <ul className="menu menu-horizontal gap-5 items-center text-gray-500 font-semibold">
                    <li><a>Home</a></li>
                    <li><a>Fixture</a></li>
                    <li><a>Teams</a></li>
                    <li><a>Schedules</a></li>
                    <li className='border border-gray-100 rounded-lg'>
                        <div className='py-2 px-3'>
                            <p className='font-bold text-black'><span>{coin}</span> Coin</p>
                            <img src={coinImg} alt=""/>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default Navbar;