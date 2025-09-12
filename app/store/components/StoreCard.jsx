import React from 'react'
import Image from 'next/image'
import { FaLocationDot } from "react-icons/fa6";

const StoreCard = ({ storeDetails }) => {
    return (
        <>

            {/* shop name */}
            <h1 className='text-2xl md:text-3xl font-semibold'>{storeDetails.storeName}</h1>

            <div className='flex flex-col md:flex-row gap-6'>
                {/* shop image */}
                <Image src={'/store.jpg'} alt="shop image" height={800} width={800} className='h-96 md:w-[60%] w-full object-center object-cover rounded-xl' />

                {/* shop discreption */}
                <div className='mt-2 md:mt-6 flex flex-col gap-4 md:gap-6'>

                    {/* title */}
                    <h4 className='text-3xl font-semibold'>About this store</h4>

                    {/* store info */}
                    <p className='text-lg text-zinc-600'>
                        {storeDetails.about}
                    </p>

                    {/* store location */}
                    <p className='text-zinc-600 text-xl flex gap-2 items-center'>
                        <FaLocationDot className='text-black' />
                        {storeDetails.location}
                    </p>

                    {/* owner name */}
                    <div className='py-4 border-t border-b border-zinc-300 flex gap-4 items-center'>

                        {/* profile image */}
                        <button className='h-10 w-10 text-white bg-blue-500 rounded-full uppercase'>
                            {storeDetails?.ownerFirstName?.[0]}
                            {storeDetails?.ownerLastName?.[0]}
                        </button>

                        <div>
                            <h4 className='text-xl font-semibold'>Hosted By {storeDetails.ownerFirstName}</h4>
                        </div>

                    </div>

                </div>

            </div>
        </>
    )
}

export default StoreCard