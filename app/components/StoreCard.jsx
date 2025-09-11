import React from 'react'
import Image from 'next/image';
import { FaStar } from "react-icons/fa";//star icon

const StoreCard = () => {
    return (
        <div className='w-44 md:w-64 h-fit flex flex-col gap-2 relative'>

            {/* store rating */}
            <button className='px-2 md:px-3 text-sm md:text-base text-white bg-white/40 rounded-3xl flex gap-1 items-center absolute top-2 right-2'>
                <FaStar className='text-yellow-300' />
                4.5
            </button>

            {/* shop image */}
            <Image src={'/store.jpg'} alt='store image' height={400} width={400} className='w-44 h-44 md:w-64 md:h-64 object-center object-cover rounded-3xl' />

            <div>
                {/* shop name */}
                <h4 className='md:text-lg font-semibold'>
                    Lorem, ipsum dolor.
                </h4>

                {/* store adress */}
                <p className='text-zinc-500 text-sm md:text-base'>Lorem ipsum elit...</p>

                {/* total reviews */}
                <button className='text-sm md:text-base text-zinc-800 cursor-pointer group'>
                    <span className='group-hover:underline'>See Reviews</span> (128)
                </button>

            </div>

        </div>
    )
}

export default StoreCard