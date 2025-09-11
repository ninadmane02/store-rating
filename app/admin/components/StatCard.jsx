import React from 'react'
import { BiStoreAlt } from "react-icons/bi";

const StatCard = ({ title, count, discreption, icon }) => {
    return (
        <div className='w-[10rem] md:w-72 h-fit p-4 md:p-6 border border-zinc-200 bg-white rounded-xl flex flex-col gap-3 md:gap-6'>

            {/* heading */}
            <div className='flex justify-between items-center'>
                <h4 className='font-semibold'>{title}</h4>
                <h4 className='text-xl'>{icon}</h4>
            </div>

            {/* count */}
            <div>
                <h2 className='text-2xl font-semibold'>{count}</h2>
                <p className='text-zinc-400 text-xs'>{discreption}</p>
            </div>

        </div>
    )
}

export default StatCard