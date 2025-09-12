'use client'
import React from 'react'
import { FaStar } from "react-icons/fa";
import { RiDeleteBin6Line } from "react-icons/ri";

const UserTable = ({ users }) => {
    return (
        <div className='w-full h-fit p-4 bg-white border border-zinc-200 rounded-2xl overflow-x-scroll'>
            <table className="mt-4 w-full table text-left text-sm text-gray-500">
                <thead className="text-xs text-gray-700 uppercase">
                    <tr className='border-b border-zinc-200'>
                        <th scope="col" className="px-6 py-3 rounded-tl-lg w-[24%]">User Name</th>
                        <th scope="col" className="px-6 py-3">Email</th>
                        <th scope="col" className="px-6 py-3">Role</th>
                        <th scope="col" className="px-6 py-3">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.length > 0 ? (
                        users.map((user) => (
                            <tr key={user.id}>
                                <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap flex items-center gap-2">
                                    <p>{user.firstName} {user.lastName}</p>
                                </td>
                                <td className="px-6 py-4 text-zinc-800">
                                    {user.email}
                                </td>
                                <td className="px-6 py-4">
                                    {user.role}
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
                            <td colSpan="4" className="px-6 py-4 text-center text-gray-500">
                                No users found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}

export default UserTable
