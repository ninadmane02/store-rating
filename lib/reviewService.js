// lib/reviewService.js
import { db } from "./firebase";
import { collection, addDoc, serverTimestamp, onSnapshot, query } from "firebase/firestore";

export const addReview = async (storeId, userId, rating, comment) => {
  if (!storeId || !userId) throw new Error("Missing storeId or userId");

  const reviewRef = collection(db, "stores", storeId, "reviews");

  await addDoc(reviewRef, {
    userId,
    rating,
    comment,
    createdAt: serverTimestamp(),
  });
};

export const listenToReviews = (storeId, callback) => {
  const reviewsRef = collection(db, "stores", storeId, "reviews");
  const q = query(reviewsRef);

  const unsubscribe = onSnapshot(q, (snapshot) => {
    const reviews = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    callback(reviews);
  });

  return unsubscribe;
};