'use client'
import Link from 'next/link'
import React, { useRef, useState, useEffect } from 'react'
import { LuLayoutDashboard, LuSettings } from "react-icons/lu";
import { GrShop } from "react-icons/gr";
import { TbUsers, TbLogout2 } from "react-icons/tb";
import { FaStar } from "react-icons/fa";

const Navbar = () => {

    const [openProfileMenu, setOpenProfileMenu] = useState(false);
    const wrapperRef = useRef(null);
    const buttonRef = useRef(null)

    const toggleProfileMenu = () => {
        setOpenProfileMenu((prev) => !prev);
    };

    // Hide profile menu when clicked outside
    const handleClickOutside = (event) => {
        if (
            openProfileMenu && // Only check if menu is already open
            wrapperRef.current &&
            !wrapperRef.current.contains(event.target) &&
            buttonRef.current &&
            !buttonRef.current.contains(event.target) // Ensure click is not on the button
        ) {
            setOpenProfileMenu(false);
        }
    };

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [openProfileMenu]); // Depend on `openProfileMenu` to correctly track its state

    return (
        <div className='h-16 w-full px-4 md:px-8 bg-white border-b border-zinc-300 flex justify-between items-center fixed top-0 left-0 right-0 z-50'>

            {/* logo */}
            <Link href={'/'} className='text-2xl font-semibold text-blue-500 flex gap-1 items-center'>
                <FaStar />
                RateIt
            </Link>

            {/* links */}
            <div className='hidden md:flex gap-8 text-zinc-500 items-center'>

                <Link href={'/'} className='hover:text-zinc-800 transition-all duration-300'>
                    Home
                </Link>
                <Link href={'/'} className='font-semibold text-blue-500 border-b-2 border-blue-500'>
                    Stores
                </Link>
                <Link href={'/'} className='hover:text-zinc-800 transition-all duration-300'>
                    My Ratings
                </Link>

            </div>

            {/* profile icon */}
            <button ref={buttonRef} onClick={toggleProfileMenu} className='h-9 w-9 text-white bg-blue-500 rounded-full cursor-pointer'>
                TS
            </button>

            {/* profile modal */}
            {openProfileMenu && (
                <div ref={wrapperRef} className='z-50 w-full md:w-64 h-fit px-2 absolute top-20 left-0 right-0 md:right-6 md:left-auto flex justify-center items-center'>

                    <div className='w-full h-fit mt-2 p-4 bg-white border border-zinc-200 rounded-lg shadow'>

                        {/* user name */}
                        <h4 className='text-lg font-semibold mb-2 pl-2'>Lorem ipsum</h4>

                        {/* devider */}
                        <div className='w-full h-[0.5px] bg-zinc-200'></div>

                        {/* links */}
                        <div className='mt-2 mb-2 flex flex-col'>

                            <Link href={'/admin'} className='text-zinc-500 py-2 px-2 flex gap-3 items-center hover:text-blue-500 hover:bg-blue-50 rounded transition-all duration-200'>
                                <LuLayoutDashboard className='text-xl' />
                                Dashboard
                            </Link>

                            <Link href={'/admin/addstore'} className='text-zinc-500 py-2 px-2 flex gap-3 items-center hover:text-blue-500 hover:bg-blue-50 rounded transition-all duration-200'>
                                <GrShop className='text-xl' />
                                Add Store
                            </Link>

                            <Link href={'/admin/adduser'} className='text-zinc-500 py-2 px-2 flex gap-3 items-center hover:text-blue-500 hover:bg-blue-50 rounded transition-all duration-200'>
                                <TbUsers className='text-xl' />
                                Add User
                            </Link>

                            <Link href={'/admin/settings'} className='text-zinc-500 py-2 px-2 flex gap-3 items-center hover:text-blue-500 hover:bg-blue-50 rounded transition-all duration-200'>
                                <LuSettings className='text-xl' />
                                Settings
                            </Link>

                        </div>

                        {/* devider */}
                        <div className='w-full h-[0.5px] bg-zinc-200'></div>

                        <Link href={'/'} className='text-zinc-500 mt-1 py-2 px-2 flex gap-3 items-center hover:text-blue-500 hover:bg-blue-50 rounded transition-all duration-200'>
                            <TbLogout2 className='text-xl' />
                            Log Out
                        </Link>

                    </div>

                </div>
            )}

        </div>
    )
}

export default Navbar