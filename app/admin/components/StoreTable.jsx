'use client'
import React from 'react'
import { FaStar } from "react-icons/fa";
import { RiDeleteBin6Line } from "react-icons/ri";

const StoreTable = ({ stores }) => {
    return (
        <div className='w-full h-fit p-4 bg-white border border-zinc-200 rounded-2xl overflow-x-scroll'>

            <table className="mt-4 w-full table text-left text-sm text-gray-500">
                <thead className="text-xs text-gray-700 uppercase">
                    <tr className='border-b border-zinc-200'>
                        <th scope="col" className="px-6 py-3 rounded-tl-lg w-[24%]">Store Name</th>
                        <th scope="col" className="px-6 py-3">Owner</th>
                        <th scope="col" className="px-6 py-3">Category</th>
                        <th scope="col" className="px-6 py-3">Location</th>
                        <th scope="col" className="px-6 py-3">Ratings</th>
                        <th scope="col" className="px-6 py-3 rounded-tr-lg">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {stores.length > 0 ? (
                        stores.map((store) => (
                            <tr key={store.id}>
                                <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                                    <p>{store.storeName}</p>
                                </td>
                                <td className="px-6 py-4 text-zinc-800 font-semibold">
                                    {store.ownerFirstName} {store.ownerLastName}
                                </td>
                                <td className="px-6 py-4">
                                    {store.category}
                                </td>
                                <td className="px-6 py-4">
                                    {store.location}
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
                        ))
                    ) : (
                        <tr>
                            <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                                No stores found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>

        </div>
    )
}

export default StoreTable
