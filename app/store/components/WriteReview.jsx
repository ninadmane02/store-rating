"use client";
import React, { useState } from "react";
import { FaStar } from "react-icons/fa";
import { addReview } from "@/lib/reviewService";
import { useAuth } from "@/lib/useAuth";

const WriteReview = ({ storeId }) => {
    const { user } = useAuth(); // logged-in user
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');

    const handleSubmit = async () => {
        if (!user) {
            alert("Please login to add a review!");
            return;
        }
        if (!rating || !comment.trim()) {
            alert("Please provide both rating and comment");
            return;
        }

        setLoading(true);
        try {
            await addReview(storeId, user.uid, rating, comment);
            setSuccessMessage("Review submitted!");
            setRating(0);
            setComment("");
        } catch (err) {
            console.error(err);
            alert("Failed to submit review");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mt-8 py-12 border-t border-b border-zinc-200 flex flex-col gap-8 md:gap-16">
            {/* rating section */}
            <div className="flex flex-col md:flex-row gap-6 md:gap-20">
                <h4 className="text-xl font-semibold">How was your experience?</h4>
                <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((num) => (
                        <button
                            key={num}
                            onClick={() => setRating(num)}
                            className={`text-3xl cursor-pointer transition-all duration-200 ${rating >= num ? "text-yellow-500" : "text-gray-400"
                                }`}
                        >
                            <FaStar />
                        </button>
                    ))}
                </div>
            </div>

            {/* feedback box */}
            <div>
                <h4 className="text-xl font-semibold mb-2">Share your feedback</h4>
                <textarea
                    rows={6}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full p-4 border border-zinc-200 outline-none hover:ring-2 hover:ring-zinc-300 rounded-lg"
                ></textarea>

                <button
                    onClick={handleSubmit}
                    disabled={loading || !user}
                    className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
                >
                    {loading ? "Submitting..." : "Submit Review"}
                </button>

                {successMessage && (
                    <p className="text-green-500">
                        {successMessage}
                    </p>
                )}

            </div>
        </div>
    );
};

export default WriteReview;
