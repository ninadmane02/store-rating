import React from 'react'
import { FaStar } from "react-icons/fa";

const Review = () => {
    return (
        <div className='w-full flex flex-col gap-2'>

            <div className='flex gap-3 items-center'>

                {/* user image */}
                <button className='h-11 w-11 rounded-full bg-blue-500'></button>
                <div>
                    {/* user name */}
                    <h5 className='font-semibold'>Lorem ipsum</h5>
                    {/* review date */}
                    <p className='text-zinc-600 text-sm'>1 month ago</p>
                </div>

            </div>

            {/* rating */}
            <div>
                <h2 className='text-xs text-yellow-500 flex gap-1 items-center font-semibold'>
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                </h2>
            </div>

            <p className='text-zinc-800'>One of the best places I have stayed at in Batroun! The villa was huge, spacious and clean with beautiful landscape surrounding it. Chris was super responsive and attentive to Lorem ipsum dolor sit amet, consectetur adipisicing elit. Lorem ipsum dolor sit.</p>

            {/* show more comment */}
            <button className='w-fit underline font-semibold cursor-pointer'>Show More</button>

        </div>
    )
}

export default Review