'use client'
import React, { useState, useEffect } from 'react'
import { collection, onSnapshot, query } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { FiSearch } from "react-icons/fi";
import { MdOutlineRestaurant, MdLightbulbOutline } from "react-icons/md"; //restaurant, bulb icon
import { RiShoppingBasketFill } from "react-icons/ri"; //grocery
import { GiClothes } from "react-icons/gi"; //cloth icon
import StoreCard from './StoreCard';

const Hero = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const q = query(collection(db, "stores"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const storesArray = [];
      querySnapshot.forEach((doc) => {
        storesArray.push({ id: doc.id, ...doc.data() });
      });

      // For each store, listen to its reviews
      storesArray.forEach((store, index) => {
        const reviewsRef = collection(db, "stores", store.id, "reviews");
        onSnapshot(reviewsRef, (reviewSnap) => {
          let total = 0;
          let count = reviewSnap.size;

          reviewSnap.forEach((r) => {
            total += r.data().rating;
          });

          const avg = count > 0 ? (total / count).toFixed(1) : 0;

          storesArray[index].reviewCount = count;
          storesArray[index].avgRating = avg;

          // trigger re-render
          setStores([...storesArray]);
          setLoading(false);
        });
      });
    });

    return () => unsubscribe();
  }, []);

  // Filter logic
  const filteredStores = stores.filter(store => {
    const matchesCategory = activeCategory === 'All' || store.category === activeCategory;
    const matchesSearch = store.storeName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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
                <input
                    type="text"
                    placeholder='Search for store'
                    className='h-12 w-full px-2 rounded-r-3xl outline-none placeholder:text-sm'
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            {/* quick search section */}
            <div className='w-full md:w-[50%] flex justify-start md:justify-center gap-2 overflow-x-scroll md:overflow-x-visible scroll-smooth'>
                {/* all */}
                <button
                    onClick={() => setActiveCategory('All')}
                    className={`px-4 py-1 rounded-3xl cursor-pointer ${activeCategory === 'All' ? 'text-white bg-blue-500' : 'text-zinc-500 bg-zinc-100'}`}
                >
                    All
                </button>
                {/* Restaurant */}
                <button
                    onClick={() => setActiveCategory('Restaurant')}
                    className={`px-4 py-1 rounded-3xl cursor-pointer flex gap-2 items-center ${activeCategory === 'Restaurant' ? 'text-white bg-blue-500' : 'text-zinc-500 bg-zinc-100'}`}
                >
                    <MdOutlineRestaurant />
                    Restaurant
                </button>
                {/* clothing */}
                <button
                    onClick={() => setActiveCategory('Clothing')}
                    className={`px-4 py-1 rounded-3xl cursor-pointer flex gap-2 items-center ${activeCategory === 'Clothing' ? 'text-white bg-blue-500' : 'text-zinc-500 bg-zinc-100'}`}
                >
                    <GiClothes />
                    Clothing
                </button>
                {/* electronics */}
                <button
                    onClick={() => setActiveCategory('Electronics')}
                    className={`px-4 py-1 rounded-3xl cursor-pointer flex gap-2 items-center ${activeCategory === 'Electronics' ? 'text-white bg-blue-500' : 'text-zinc-500 bg-zinc-100'}`}
                >
                    <MdLightbulbOutline />
                    Electronics
                </button>
                {/* Grocery */}
                <button
                    onClick={() => setActiveCategory('Grocery')}
                    className={`px-4 py-1 rounded-3xl cursor-pointer flex gap-2 items-center ${activeCategory === 'Grocery' ? 'text-white bg-blue-500' : 'text-zinc-500 bg-zinc-100'}`}
                >
                    <RiShoppingBasketFill />
                    Grocery
                </button>
            </div>

            {/* stores list section */}
            <div className='w-full md:w-[90%] flex flex-col gap-6 items-start'>
                {/* heading */}
                <h2 className='text-2xl font-semibold text-start'>Featured stores</h2>
                {/* store cards section */}
                {loading ? (
                    <div className='w-full flex justify-center items-center'>
                        <p className='text-zinc-500'>Loading stores...</p>
                    </div>
                ) : (
                    <div className='grid grid-cols-2 justify-center items-center lg:grid-cols-4 gap-5 md:gap-10'>
                        {filteredStores.map(store => (
                            <StoreCard key={store.id} store={store} />
                        ))}
                    </div>
                )}
            </div>
        </section>
    )
}

export default Hero;
