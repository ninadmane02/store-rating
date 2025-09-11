import React from 'react'
import Image from 'next/image'
import Link from 'next/link';
import { FaStar, FaRegStar } from "react-icons/fa";
import { LuDot } from "react-icons/lu";
import Review from './Review';

const StoreDetails = () => {
  return (
    <div className='mt-16 min-h-screen h-fit w-full px-4 md:px-20 py-12 flex flex-col gap-6 md:gap-10'>

      {/* shop name */}
      <h1 className='text-2xl md:text-3xl font-semibold'>Villa del Arte Batroun Luxury Escape 5min to Beach</h1>

      <div className='flex flex-col md:flex-row gap-6'>
        {/* shop image */}
        <Image src={'/store.jpg'} alt="shop image" height={800} width={800} className='h-96 md:w-[60%] w-full object-center object-cover rounded-xl' />

        {/* shop discreption */}
        <div className='mt-2 md:mt-6 flex flex-col gap-4 md:gap-6'>

          {/* title */}
          <h4 className='text-3xl font-semibold'>About this store</h4>

          <p className='text-lg text-zinc-600'>
            Welcome to Villa Del Arte, your ultimate getaway in the charming Wajh El Hajar! We're just a quick 5-minute drive from the renowned beaches of Batroun and its historic old town, making our Airbnb listing the perfect spot for travelers looking for a relaxing and one-of-a-kind vacation.
            Welcome to Villa Del Arte, your ultimate getaway in the charming Wajh El Hajar!
          </p>

          {/* owner name */}
          <div className='py-4 border-t border-b border-zinc-300 flex gap-4 items-center'>

            {/* profile image */}
            <button className='h-10 w-10 text-white bg-blue-500 rounded-full '>
              NM
            </button>

            <div>
              <h4 className='text-xl font-semibold'>Hosted By Ninad</h4>
              <p className='text-zinc-400'>6 years hosting</p>
            </div>

          </div>

        </div>

      </div>

      {/* rating section */}
      <div className='mt-6 md:mt-12 pt-8 md:border-t border-zinc-200 flex flex-col md:flex-row gap-10 md:gap-20'>

        {/* rating */}
        <div className='flex items-center gap-1'>
          <h2 className='text-2xl flex gap-2 items-center font-semibold'>
            <FaStar /> 4.5
          </h2>

          {/* dot icon */}
          <LuDot className='text-4xl' />

          <Link href={'#reviews'} className='text-2xl underline font-semibold'>
            128 reviews
          </Link>

        </div>

        <div>

          {/* title */}
          <h4 className='font-semibold'>Overall rating</h4>

          {/* rating bars */}
          <div>

            <div className='flex gap-2 items-center'>
              <h4>5</h4>
              <div className='w-80 h-2 bg-black rounded-xl'></div>
            </div>
            <div className='flex gap-2 items-center'>
              <h4>4</h4>
              <div className='w-72 h-2 bg-black rounded-xl'></div>
            </div>
            <div className='flex gap-2 items-center'>
              <h4>3</h4>
              <div className='w-64 h-2 bg-black rounded-xl'></div>
            </div>
            <div className='flex gap-2 items-center'>
              <h4>2</h4>
              <div className='w-52 h-2 bg-black rounded-xl'></div>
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

      </div>

      {/* write review section */}
      <div className='mt-8 py-12 border-t border-b border-zinc-200 flex flex-col gap-8 md:gap-16'>

        <div className='flex flex-col md:flex-row gap-6 md:gap-20'>
          {/* heading */}
          <h4 className='text-xl font-semibold'>How Was your Experience?</h4>

          {/* rating button */}
          <div className='flex gap-4'>
            <button className='text-3xl cursor-pointer hover:scale-95 transition-all duration-200'>
              <FaRegStar />
            </button>
            <button className='text-3xl cursor-pointer hover:scale-95 transition-all duration-200'>
              <FaRegStar />
            </button>
            <button className='text-3xl cursor-pointer hover:scale-95 transition-all duration-200'>
              <FaRegStar />
            </button>
            <button className='text-3xl cursor-pointer hover:scale-95 transition-all duration-200'>
              <FaRegStar />
            </button>
            <button className='text-3xl cursor-pointer hover:scale-95 transition-all duration-200'>
              <FaRegStar />
            </button>
          </div>
        </div>

        <div>

          {/* heading */}
          <h4 className='text-xl font-semibold mb-2'>Share your feedback</h4>

          {/* input box */}
          <textarea name="feedback" id="feedback" rows={6} cols={20} className='w-full p-4 border border-zinc-200 outline-none hover:ring-2 hover:ring-zinc-300 rounded-lg'></textarea>

        </div>

      </div>

      {/* review section */}
      <div className='mt-5 md:mt-0 w-full grid grid-cols-1 md:grid-cols-2 gap-12'>
        <Review />
        <Review />
        <Review />
        <Review />
      </div>

      {/* show all ratings button */}
      <button className='w-fit px-4 py-3 md:text-lg font-semibold text-zinc-800 bg-zinc-200 rounded-xl cursor-pointer'>
        Show all 100 reviews
      </button>

    </div>
  )
}

export default StoreDetails