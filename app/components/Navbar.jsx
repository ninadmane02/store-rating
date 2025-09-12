'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation';
import React, { useRef, useState, useEffect } from 'react'
import { LuLayoutDashboard, LuSettings } from "react-icons/lu";
import { BiStoreAlt } from "react-icons/bi";
import { TbUsers, TbLogout2 } from "react-icons/tb";
import { FaStar } from "react-icons/fa";
import { onAuthStateChanged, signOut } from 'firebase/auth'; // Import Firebase Auth methods
import { doc, getDoc } from 'firebase/firestore'; // Import Firestore methods
import { auth, db } from '@/lib/firebase'; // Adjust the import path as needed

const Navbar = () => {
    const [openProfileMenu, setOpenProfileMenu] = useState(false);
    const [user, setUser] = useState(null); // State to hold user data
    const wrapperRef = useRef(null);
    const buttonRef = useRef(null)
    const router = useRouter();

    // Listen for auth state changes
    useEffect(() => {

        const unsubscribe = onAuthStateChanged(auth, async (authUser) => {
            if (authUser) {
                // If a user is logged in, fetch their details from Firestore
                const userDoc = await getDoc(doc(db, "users", authUser.uid));
                if (userDoc.exists()) {
                    setUser(userDoc.data()); // Set the user state with Firestore data
                }
            } else {
                // User is signed out
                setUser(null);
            }
        });

        // Clean up the listener on component unmount
        return () => unsubscribe();
    }, []);

    const toggleProfileMenu = () => {
        setOpenProfileMenu((prev) => !prev);
    };

    // Hide profile menu when clicked outside
    const handleClickOutside = (event) => {
        if (
            openProfileMenu &&
            wrapperRef.current &&
            !wrapperRef.current.contains(event.target) &&
            buttonRef.current &&
            !buttonRef.current.contains(event.target)
        ) {
            setOpenProfileMenu(false);
        }
    };

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [openProfileMenu]);

    // Function to handle logout
    const handleLogout = async () => {
        try {
            await signOut(auth);
            // On successful login, redirect the user to the home page
            router.push('/');

        } catch (error) {
            console.error("Error logging out:", error);
        }
    };

    // Helper function to get initials
    const getInitials = () => {
        if (user && user.firstName && user.lastName) {
            return `${user.firstName.charAt(0).toUpperCase()}${user.lastName.charAt(0).toUpperCase()}`;
        }
        return 'Guest'; // Fallback for no user
    };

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

            {user ? (
                <>
                    <div className=''>
                        <button ref={buttonRef} onClick={toggleProfileMenu} className='h-9 w-9 text-white bg-blue-500 rounded-full cursor-pointer uppercase'>
                            {getInitials()}
                        </button>
                        {openProfileMenu && (
                            <div ref={wrapperRef} className='z-50 w-full md:w-64 h-fit px-2 absolute top-20 left-0 right-0 md:right-6 md:left-auto flex justify-center items-center'>
                                <div className='w-full h-fit mt-2 p-4 bg-white border border-zinc-200 rounded-lg shadow'>
                                    {/* user name */}
                                    <h4 className='text-lg font-semibold mb-2 pl-2'>
                                        {user.firstName} {user.lastName}
                                    </h4>
                                    {/* divider */}
                                    <div className='w-full h-[0.5px] bg-zinc-200'></div>

                                    {/* conditional links */}
                                    <div className='mt-2 mb-2 flex flex-col'>
                                        {/* These links are only for 'admin' users */}
                                        {user.role === 'admin' && (
                                            <>
                                                <Link href={'/admin'} className='text-zinc-500 py-2 px-2 flex gap-3 items-center hover:text-blue-500 hover:bg-blue-50 rounded transition-all duration-200'>
                                                    <LuLayoutDashboard className='text-xl' />
                                                    Dashboard
                                                </Link>
                                                <Link href={'/admin/addstore'} className='text-zinc-500 py-2 px-2 flex gap-3 items-center hover:text-blue-500 hover:bg-blue-50 rounded transition-all duration-200'>
                                                    <BiStoreAlt className='text-xl' />
                                                    Add Store
                                                </Link>
                                                <Link href={'/admin/adduser'} className='text-zinc-500 py-2 px-2 flex gap-3 items-center hover:text-blue-500 hover:bg-blue-50 rounded transition-all duration-200'>
                                                    <TbUsers className='text-xl' />
                                                    Add User
                                                </Link>
                                                {/* All users get a settings link */}
                                                <Link href={'/admin/settings'} className='text-zinc-500 py-2 px-2 flex gap-3 items-center hover:text-blue-500 hover:bg-blue-50 rounded transition-all duration-200'>
                                                    <LuSettings className='text-xl' />
                                                    Settings
                                                </Link>
                                            </>
                                        )}

                                    </div>

                                    {/* Logout button */}
                                    <button
                                        onClick={handleLogout}
                                        className='w-full text-left text-zinc-500 mt-1 py-2 px-2 flex gap-3 items-center hover:text-blue-500 hover:bg-blue-50 rounded transition-all duration-200 cursor-pointer'
                                    >
                                        <TbLogout2 className='text-xl' />
                                        Log Out
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </>
            ) : (
                <div className='flex gap-4'>
                    <Link href={'/signin'} className='py-1 px-3 text-zinc-700 font-medium hover:text-black transition-all duration-300 hover:bg-zinc-100 rounded-2xl'>
                        Sign In
                    </Link>
                    <Link href={'/signup'} className='py-1 px-3 text-white bg-blue-500 rounded-2xl hover:bg-blue-600 transition-all duration-300'>
                        Sign Up
                    </Link>
                </div>
            )}

        </div>
    )
}

export default Navbar