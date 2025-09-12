'use client'

import React, { useState, useEffect } from 'react';
import { BiStoreAlt } from "react-icons/bi";
import StatCard from './StatCard';
import { FaStar, FaChartBar } from "react-icons/fa";
import { FiUsers } from "react-icons/fi";
import { IoAdd } from "react-icons/io5";
import StoreTable from './StoreTable';
import Link from 'next/link';
import UserTable from './UserTable';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';

const Hero = () => {

    const [openStoreTable, setOpenStoreTable] = useState(true);
    const [openUserTable, setOpenUserTable] = useState(false);
    const [storesData, setStoresData] = useState([]);
    const [usersData, setUsersData] = useState([]);

    // Listen for real-time updates on the 'stores' collection
    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, "stores"), (snapshot) => {
            const stores = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setStoresData(stores);
        });
        // Cleanup the listener when the component unmounts
        return () => unsubscribe();
    }, []);

    // Listen for real-time updates on the 'users' collection
    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, "users"), (snapshot) => {
            const users = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setUsersData(users);
        });
        // Cleanup the listener when the component unmounts
        return () => unsubscribe();
    }, []);

    const toogleOpenStoreTable = () => {
        setOpenStoreTable(true);
        setOpenUserTable(false);
    }

    const toogleOpenUserTable = () => {
        setOpenUserTable(true);
        setOpenStoreTable(false);
    }

    return (
        <section className='min-h-screen h-fit w-full mt-16 px-4 py-10 md:p-10 bg-zinc-100/50 flex flex-col gap-4 md:gap-6'>

            {/* heading */}
            <div>
                <h2 className='text-xl font-semibold'>Admin Dashboard</h2>
                <p className='text-zinc-500 text-sm md:text-base'>Manage stores, monitor ratings, and view platform statistics</p>
            </div>

            {/* stats */}
            <div className='flex gap-2 flex-wrap justify-between'>
                {/* Dynamically display the total number of stores */}
                <StatCard title={'Total Stores'} count={storesData.length} discreption={'Registered on platform'} icon={<BiStoreAlt />} />
                <StatCard title={'Total Ratings'} count={'28'} discreption={'Submitted by users'} icon={<FaStar />} />
                <StatCard title={'Avg. Rating'} count={'28'} discreption={'Platform average'} icon={<FaChartBar />} />
                {/* Dynamically display the total number of users */}
                <StatCard title={'Active Users'} count={usersData.length} discreption={'Who have rated stores'} icon={<FiUsers />} />
            </div>

            {/* stores/users table switch */}
            <div className='flex gap-2 mt-6'>
                {/* stores */}
                <button
                    onClick={toogleOpenStoreTable}
                    className={`px-4 py-2 border border-zinc-200 rounded-3xl flex items-center gap-1 cursor-pointer ${openStoreTable ? 'bg-white' : ''}`}>
                    <BiStoreAlt className='text-lg' />
                    Stores
                </button>
                {/* users */}
                <button
                    onClick={toogleOpenUserTable}
                    className={`px-4 py-2 border border-zinc-200 rounded-3xl flex items-center gap-1 cursor-pointer ${openUserTable ? 'bg-white' : ''}`}>
                    <FiUsers className='text-lg' />
                    Users
                </button>
            </div>

            {/* heading */}
            <div className='flex justify-between items-center relative'>
                <div>
                    <h4 className='text-lg font-semibold'>
                        {openStoreTable ? 'Store ' : 'User '}
                        Management
                    </h4>
                </div>
                {openStoreTable ?
                    <Link href={'/admin/addstore'} className='px-3 md:px-4 py-2 text-sm border border-zinc-300 rounded-3xl flex gap-1 items-center bg-white hover:bg-zinc-50 cursor-pointer transition-all duration-200'>
                        <IoAdd className='text-xl' />
                        Add Store
                    </Link>
                    :
                    <Link href={'/admin/adduser'} className='px-3 md:px-4 py-2 text-sm border border-zinc-300 rounded-3xl flex gap-1 items-center bg-white hover:bg-zinc-50 cursor-pointer transition-all duration-200'>
                        <IoAdd className='text-xl' />
                        Add User
                    </Link>
                }
            </div>

            {/* table */}
            {openStoreTable && (
                <StoreTable stores={storesData} />
            )}

            {openUserTable && (
                <UserTable users={usersData} />
            )}
        </section>
    )
}

export default Hero
