import React from 'react'
import StatCard from '../../components/StatCard';
import { BiStoreAlt } from "react-icons/bi";
import { FaStar, FaChartBar } from "react-icons/fa";
import { FiUsers } from "react-icons/fi";
import AddStoreForm from './AddStoreForm';

const Hero = () => {
    return (
        <section className='min-h-screen h-fit w-full mt-16 px-4 py-10 md:p-10 bg-zinc-100/50 flex flex-col gap-4 md:gap-6 relative'>

            {/* heading */}
            <div>
                <h2 className='text-xl font-semibold'>Admin Dashboard</h2>
                <p className='text-zinc-500 text-sm md:text-base'>Manage stores, monitor ratings, and view platform statistics</p>
            </div>

            {/* stats */}
            <div className='flex gap-2 flex-wrap'>

                <StatCard title={'Total Stores'} count={'28'} discreption={'Registered on platform'} icon={<BiStoreAlt />} />
                <StatCard title={'Total Ratings'} count={'28'} discreption={'Submitted by users'} icon={<FaStar />} />
                <StatCard title={'Avg. Rating'} count={'28'} discreption={'Platform average'} icon={<FaChartBar />} />
                <StatCard title={'Active Users'} count={'28'} discreption={'Who have rated stores'} icon={<FiUsers />} />

            </div>

            {/* add user form */}
            <div className='w-full py-14 px-4 bg-white rounded-2xl border border-zinc-200 flex flex-col gap-6 justify-center items-center'>

                {/* heading */}
                <h2 className='text-2xl font-semibold'>Add Store</h2>

                {/* add store form */}
                <AddStoreForm />

            </div>

           

        </section>
    )
}

export default Hero