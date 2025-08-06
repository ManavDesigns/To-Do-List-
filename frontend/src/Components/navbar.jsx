import React from 'react';
import { Link, Outlet } from 'react-router-dom';

const Navbar = () => {
    return (
        <div>
            <div className="bg-slate-700 text-white font-bold px-6 py-4 flex justify-between items-center">
                
                {/* Logo */}
                <div className="text-xl font-semibold">
                    <Link to="/" className="hover:text-slate-400">ToDo List</Link>
                </div>

                {/* Nav Items */}
                <div className="flex gap-6 text-sm">
                    <Link to="/" className="cursor-pointer hover:text-slate-400">Home</Link>
                    <Link to="/my-tasks" className="cursor-pointer hover:text-slate-400">Tasks</Link>
                    <Link to="/completed" className="cursor-pointer hover:text-slate-400">Completed</Link>
                    <Link to="/profile" className="cursor-pointer hover:text-slate-400">Profile</Link>
                </div>

                {/* Auth Buttons */}
                <div className="flex items-center gap-4">
                    <Link to="/login" className="cursor-pointer hover:text-slate-400">Login</Link>
                    <Link to="/signin" className="bg-white text-slate-700 px-3 py-1 rounded-md cursor-pointer hover:bg-gray-100">Sign Up</Link>
                </div>
            </div>

            {/* Nested Route Rendering */}
            <Outlet />
        </div>
    );
};

export default Navbar;
