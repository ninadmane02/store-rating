import Review from '@/app/store/components/Review';
import Image from 'next/image'
import React from 'react'
import { FaStar } from "react-icons/fa";

const Hero = () => {
    return (
        <section className='min-h-screen h-fit w-full mt-16 px-4 py-10 md:p-10 bg-zinc-100/50 flex flex-col gap-4 md:gap-6'>

            {/* heading */}
            <div>
                <h2 className='text-xl font-semibold'>Store Owner Dashboard</h2>
                <p className='text-zinc-500 text-sm md:text-base'>Welcome back!</p>
            </div>

            {/* store card */}
            <div className='w-full h-fit p-4 bg-white border border-zinc-200 rounded-2xl flex gap-6 justify-start items-center relative'>

                {/* store image */}
                <Image src={'/store.jpg'} alt='store image' height={500} width={500} className='h-32 w-32 object-center object-cover rounded-2xl' />

                {/* store info */}
                <div className='w-[60%] flex flex-col gap-2'>

                    {/* store name */}
                    <h4 className='text-xl font-semibold'>Lorem ipsum dolor</h4>

                    {/* category */}
                    <button className='text-sm w-fit px-3 py-1 rounded-3xl text-white bg-black'>
                        Grocery
                    </button>

                    {/* store info */}
                    <p className='text-sm md:text-base text-zinc-500'>Your neighborhood grocery store with fresh produce and quality ingredients.Downtown Plaza</p>

                    {/* store adress */}
                    <p className='text-sm md:text-base text-zinc-600'>Down plaza</p>

                </div>

                {/* rating */}
                <div className='md:flex flex-col gap-2 hidden md:absolute md:right-4'>

                    <button className='flex items-center gap-2'>
                        <FaStar className='text-xl' />
                        4.5
                    </button>

                    {/* total reviews */}
                    <button className='text-sm md:text-base text-zinc-800 cursor-pointer'>
                        <span className='underline'>See Reviews</span> (128)
                    </button>

                </div>


            </div>

            {/* store rating stats */}
            <div className='w-full h-fit p-5 bg-white rounded-2xl border border-zinc-200'>

                {/* title */}
                <h4 className='text-2xl font-semibold'>Overall rating</h4>

                <p className='text-zinc-400 mb-5'>See how customers rate your store</p>

                {/* rating bars */}
                <div>

                    <div className='flex gap-2 items-center'>
                        <h4>5</h4>
                        <div className='w-full h-2 bg-black rounded-xl'></div>
                    </div>
                    <div className='flex gap-2 items-center'>
                        <h4>4</h4>
                        <div className='w-[70%] h-2 bg-black rounded-xl'></div>
                    </div>
                    <div className='flex gap-2 items-center'>
                        <h4>3</h4>
                        <div className='w-[60%] h-2 bg-black rounded-xl'></div>
                    </div>
                    <div className='flex gap-2 items-center'>
                        <h4>2</h4>
                        <div className='w-[50%] h-2 bg-black rounded-xl'></div>
                    </div>
                    <div className='flex gap-2 items-center'>
                        <h4>1</h4>
                        <div className='w-80 h-2 bg-zinc-200 rounded-xl'>
                            <div className='w-32 h-2 bg-black rounded-xl'>
                            </div>
                        </div>

                    </div>

                </div>

            </div>

            {/* store reviews */}
            <div className='mt-5 md:mt-0 w-full p-6 bg-white rounded-2xl border border-zinc-200'>

                {/* title */}
                <h4 className='text-2xl font-semibold'>Recent Reviews</h4>

                <p className='text-zinc-400 mb-8'>Latest feedback from your customers</p>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-12'>
                    <Review />
                    <Review />
                    <Review />
                    <Review />

                </div>
            </div>

        </section>
    )
}

export default Hero