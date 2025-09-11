import React from 'react'
import { BiStoreAlt } from "react-icons/bi";
import StatCard from './StatCard';
import { FaStar, FaChartBar } from "react-icons/fa";
import { FiUsers } from "react-icons/fi";
import Image from 'next/image';
import { RiDeleteBin6Line } from "react-icons/ri";
import { IoAdd } from "react-icons/io5";

const Hero = () => {
    return (
        <section className='min-h-screen h-fit w-full mt-16 px-4 py-10 md:p-10 bg-zinc-100/50 flex flex-col gap-4 md:gap-6'>

            {/* heading */}
            <div>
                <h2 className='text-xl font-semibold'>Admin Dashboard</h2>
                <p className='text-zinc-500 text-sm md:text-base'>Manage stores, monitor ratings, and view platform statistics</p>
            </div>

            {/* stats */}
            <div className='flex gap-2 flex-wrap justify-between'>

                <StatCard title={'Total Stores'} count={'28'} discreption={'Registered on platform'} icon={<BiStoreAlt />} />
                <StatCard title={'Total Ratings'} count={'28'} discreption={'Submitted by users'} icon={<FaStar />} />
                <StatCard title={'Avg. Rating'} count={'28'} discreption={'Platform average'} icon={<FaChartBar />} />
                <StatCard title={'Active Users'} count={'28'} discreption={'Who have rated stores'} icon={<FiUsers />} />


            </div>

            {/* stores/users table switch */}
            <div className='flex gap-2'>

                {/* stores */}
                <button className='px-4 py-2 bg-white border border-zinc-200 rounded-3xl flex items-center gap-1 cursor-pointer'>
                    <BiStoreAlt className='text-lg' />
                    Stores
                </button>
                {/* users */}
                <button className='px-4 py-2 border border-zinc-200 rounded-3xl flex items-center gap-1 cursor-pointer'>
                    <FiUsers className='text-lg' />
                    Users
                </button>

            </div>


            {/* heading */}
            <div className='flex justify-between items-center'>
                <div>
                    <h4 className='text-lg font-semibold'>Store Management</h4>
                </div>

                <button className='px-3 md:px-4 py-2 text-sm border border-zinc-300 rounded-3xl flex gap-1 items-center bg-white hover:bg-zinc-50 cursor-pointer transition-all duration-200'>
                    <IoAdd className='text-xl' />
                    Add Store
                </button>
            </div>

            {/* table */}
            <div className='w-full h-fit p-4 md:p-6 bg-white border border-zinc-200 rounded-2xl overflow-x-scroll'>

                <table className="mt-4 w-full table text-left text-sm text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase">
                        <tr className='border-b border-zinc-200'>
                            <th scope="col" className="px-6 py-3 rounded-tl-lg w-[24%]">Product Name</th>
                            <th scope="col" className="px-6 py-3">Owner</th>
                            <th scope="col" className="px-6 py-3">Category</th>
                            <th scope="col" className="px-6 py-3">Location</th>
                            <th scope="col" className="px-6 py-3">Ratings</th>
                            <th scope="col" className="px-6 py-3 rounded-tr-lg">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="">
                            <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap flex items-center gap-2 mr-3">
                                <Image src={'/store.jpg'} alt='store img' height={400} width={400} className='h-10 w-10 object-center object-cover rounded-lg' />
                                <div>
                                    <p>Fresh Market Grocery</p>
                                    <p className='text-sm text-zinc-400'>Jan 15, 2024</p>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-zinc-800 font-semibold">
                                Lorem ipsum
                            </td>
                            <td className="px-6 py-4">
                                Furniture
                            </td>
                            <td className="px-6 py-4">
                                Downtown Plaza
                            </td>
                            <td className="px-6 py-4">
                                <h2 className='flex gap-2 items-center'>
                                    <FaStar className='text-zinc-800' />
                                    4.5
                                </h2>
                            </td>
                            <td className="px-6 py-4">
                                <div>
                                    <button className='h-8 w-8 text-zinc-800 border border-zinc-300 rounded-lg cursor-pointer flex justify-center items-center'>
                                        <RiDeleteBin6Line />
                                    </button>
                                </div>
                            </td>
                        </tr>
                        <tr className="">
                            <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap flex items-center gap-2">
                                <Image src={'/store.jpg'} alt='store img' height={400} width={400} className='h-10 w-10 object-center object-cover rounded-lg' />
                                <div>
                                    <p>Fresh Market Grocery</p>
                                    <p className='text-sm text-zinc-400'>Jan 15, 2024</p>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-zinc-800 font-semibold">
                                Lorem ipsum
                            </td>
                            <td className="px-6 py-4">
                                Furniture
                            </td>
                            <td className="px-6 py-4">
                                Downtown Plaza
                            </td>
                            <td className="px-6 py-4">
                                <h2 className='flex gap-2 items-center'>
                                    <FaStar className='text-zinc-800' />
                                    4.5
                                </h2>
                            </td>
                            <td className="px-6 py-4">
                                <div>
                                    <button className='h-8 w-8 text-zinc-800 border border-zinc-300 rounded-lg cursor-pointer flex justify-center items-center'>
                                        <RiDeleteBin6Line />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>

            </div>

        </section>
    )
}

export default Hero