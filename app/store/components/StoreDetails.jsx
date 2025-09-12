
"use client";
import React, { useState, useEffect } from "react";
import { listenToReviews } from "@/lib/reviewService";
import Link from 'next/link';
import { FaStar } from "react-icons/fa";
import { LuDot } from "react-icons/lu";
import Review from './Review';
import StoreCard from "./StoreCard";
import WriteReview from "./WriteReview";

const StoreDetails = ({ storeId, storeDetails }) => {

  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [ratingCounts, setRatingCounts] = useState({ 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 });

  // 🔹 listen for reviews in realtime
  useEffect(() => {
    if (!storeId) return;

    const unsubscribe = listenToReviews(storeId, (fetchedReviews) => {
      setReviews(fetchedReviews);

      // calculate avg rating
      if (fetchedReviews.length > 0) {
        const total = fetchedReviews.reduce((acc, r) => acc + r.rating, 0);
        setAverageRating((total / fetchedReviews.length).toFixed(1));

        // rating distribution
        const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        fetchedReviews.forEach(r => {
          counts[r.rating] = (counts[r.rating] || 0) + 1;
        });
        setRatingCounts(counts);
      } else {
        setAverageRating(0);
        setRatingCounts({ 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 });
      }
    });

    return () => unsubscribe();
  }, [storeId]);

  return (
    <div className='mt-16 min-h-screen h-fit w-full px-4 md:px-20 py-12 flex flex-col gap-6 md:gap-10'>

      {/* store details */}
      <StoreCard storeDetails={storeDetails} />

      {/* rating section */}
      <div className='mt-6 md:mt-12 pt-8 md:border-t border-zinc-200 flex flex-col md:flex-row gap-10 md:gap-20'>

        {/* rating header */}
        <div className='flex items-center gap-1'>
          <h2 className='text-2xl flex gap-2 items-center font-semibold'>
            <FaStar /> {averageRating || "0.0"}
          </h2>
          <LuDot className='text-4xl' />
          <Link href={"#reviews"} className='text-2xl underline font-semibold'>
            {reviews.length} reviews
          </Link>
        </div>

        {/* distribution bars */}
        <div>
          <h4 className='font-semibold'>Overall rating</h4>
          <div className="flex flex-col gap-1 mt-2">
            {[5, 4, 3, 2, 1].map((num) => {
              const count = ratingCounts[num];
              const percent = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
              return (
                <div key={num} className='flex gap-2 items-center'>
                  <h4>{num}</h4>
                  <div className='w-80 h-2 bg-zinc-200 rounded-xl overflow-hidden'>
                    <div
                      style={{ width: `${percent}%` }}
                      className='h-2 bg-black rounded-xl'
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Write Review Section */}
      <WriteReview storeId={storeId} />

      {/* review list */}
      <div id="reviews" className='mt-5 md:mt-0 w-full grid grid-cols-1 md:grid-cols-2 gap-12'>
        {reviews.length === 0 ? (
          <p>No reviews yet. Be the first to write one!</p>
        ) : (
          reviews.map((review) => (
            <Review key={review.id} review={review} />
          ))
        )}
      </div>

    </div>
  )
}

export default StoreDetails