import React from 'react'
import { FiSearch } from "react-icons/fi"; //search icon
import { MdOutlineRestaurant, MdLightbulbOutline } from "react-icons/md"; //restaurant, bulb icon
import { GiClothes } from "react-icons/gi"; //cloth icon
import { RiShoppingBasketFill } from "react-icons/ri"; //grocery
import StoreCard from './StoreCard';

const Hero = () => {
    return (
        <section className='mt-16 h-fit min-h-screen w-full py-20 px-4 flex flex-col gap-8 items-center'>

            <div className='flex flex-col gap-4 items-center'>
                {/* heading */}
                <h1 className='text-5xl font-semibold'>Explore Stores</h1>

                {/* sub heading */}
                <p className='text-zinc-400'>Discover and rate stores in your area</p>
            </div>

            {/* search shop section */}
            <div className='h-12 w-full md:w-[50%] border border-zinc-300 rounded-3xl shadow-sm flex items-center'>

                {/* search icon */}
                <button className='h-10 w-12 text-xl rounded-full flex justify-center items-center'>
                    <FiSearch />
                </button>

                {/* search input */}
                <input type="text" placeholder='Search for store' className='h-12 w-full px-2 rounded-r-3xl outline-none placeholder:text-sm' />

            </div>

            {/* quick search section */}
            <div className='w-full md:w-[50%] flex justify-start md:justify-center gap-2 overflow-x-scroll md:overflow-x-visible scroll-smooth'>

                {/* all */}
                <button className='px-4 py-1 rounded-3xl text-white bg-blue-500 cursor-pointer'>
                    All
                </button>

                {/* Restaurant */}
                <button className='px-4 py-1 rounded-3xl text-zinc-500 bg-zinc-100 cursor-pointer flex gap-2 items-center'>
                    <MdOutlineRestaurant />
                    Restaurant
                </button>

                {/* clothing */}
                <button className='px-4 py-1 rounded-3xl text-zinc-500 bg-zinc-100 cursor-pointer flex gap-2 items-center'>
                    <GiClothes />
                    Clothing
                </button>

                {/* electronics */}
                <button className='px-4 py-1 rounded-3xl text-zinc-500 bg-zinc-100 cursor-pointer flex gap-2 items-center'>
                    <MdLightbulbOutline />
                    Electronics
                </button>

                {/* Grocery */}
                <button className='px-4 py-1 rounded-3xl text-zinc-500 bg-zinc-100 cursor-pointer flex gap-2 items-center'>
                    <RiShoppingBasketFill />
                    Grocery
                </button>

            </div>

            {/* stores list section */}
            <div className='w-full md:w-[90%] flex flex-col gap-6 items-start'>
                {/* heading */}
                <h2 className='text-2xl font-semibold text-start'>Featured stores</h2>

                {/* store cards section */}
                <div className='grid grid-cols-2 justify-center items-center lg:grid-cols-4 gap-4 md:gap-10'>
                    <StoreCard />
                    <StoreCard />
                    <StoreCard />
                    <StoreCard />
                    <StoreCard />
                    <StoreCard />
                </div>

            </div>

        </section>
    )
}

export default Hero