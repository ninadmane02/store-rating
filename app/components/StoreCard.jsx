import React from 'react'
import Image from 'next/image';
import { FaStar } from "react-icons/fa";//star icon
import Link from 'next/link';
import { FaLocationDot } from "react-icons/fa6";

const StoreCard = ({ store }) => {
    return (
        <div className='w-40 md:w-64 h-fit flex flex-col gap-2 relative'>

            {/* store rating */}
            <button className='px-2 md:px-3 text-sm md:text-base text-white bg-white/40 rounded-3xl flex gap-1 items-center absolute top-2 right-2'>
                <FaStar className='text-yellow-300' />
                {store.avgRating}
            </button>

            {/* shop image */}
            <Link href={`/store/${store.id}`}>
                <Image src={'/store.jpg'} alt='store image' height={400} width={400} className='w-40 h-40 md:w-64 md:h-64 object-center object-cover rounded-3xl' />
            </Link>

            <div>
                {/* shop name */}
                <h4 className='md:text-lg font-semibold'>
                    {store.storeName}
                </h4>

                {/* store adress */}
                <p className='text-zinc-500 text-sm md:text-base flex gap-1 items-center'>
                    <FaLocationDot className='text-black' />
                    {store.location}
                </p>

                {/* total reviews */}
                <Link href={`/store/${store.id}#reviews`} className='text-sm md:text-base text-zinc-800 cursor-pointer'>
                    <span className='underline'>See Reviews</span> ({store.reviewCount})
                </Link>

            </div>

        </div>
    )
}

export default StoreCard