"use client";
import React, { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";

const Review = ({ review }) => {
  const [user, setUser] = useState(null);

  // fetch user details from Firestore
  useEffect(() => {
    const fetchUser = async () => {
      if (!review?.userId) return;
      try {
        const userRef = doc(db, "users", review.userId);
        const userSnap = await getDoc(userRef);
        if (userSnap.exists()) {
          setUser(userSnap.data());
        }
      } catch (err) {
        console.error("Error fetching user:", err);
      }
    };
    fetchUser();
  }, [review?.userId]);

  // safer formatter
  const formatDate = (timestamp) => {
    if (!timestamp?.toDate) return ""; // avoid crashing if undefined or not Firestore Timestamp
    const date = timestamp.toDate();
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="w-full flex flex-col gap-2">
      {/* user info */}
      <div className="flex gap-3 items-center">
        <button className="h-11 w-11 rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold">
          {user?.firstName?.[0] ?? "?"}
          {user?.lastName?.[0] ?? ""}
        </button>
        <div>
          <h5 className="font-semibold">
            {user ? `${user.firstName} ${user.lastName}` : "Loading..."}
          </h5>
          <p className="text-zinc-600 text-sm">{formatDate(review.createdAt)}</p>
        </div>
      </div>

      {/* rating */}
      <div className="flex gap-1 text-yellow-500">
        {[...Array(review.rating)].map((_, i) => (
          <FaStar key={i} />
        ))}
      </div>

      {/* comment */}
      <p className="text-zinc-800">{review.comment}</p>
    </div>
  );
};

export default Review;
