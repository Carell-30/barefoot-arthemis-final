import { addDoc, collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase";

// Add a review
export const addReview = async (review) => {
  try {
    const docRef = await addDoc(collection(db, "reviews"), {
      ...review,
      createdAt: new Date().toISOString(),
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding review:', error);
    throw error;
  }
};

// Get reviews for a product
export const getProductReviews = async (productId) => {
  try {
    const q = query(collection(db, "reviews"), where("productId", "==", productId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error fetching reviews:', error);
    throw error;
  }
};

// Get average rating for a product
export const getAverageRating = async (productId) => {
  try {
    const reviews = await getProductReviews(productId);
    if (reviews.length === 0) return 0;
    
    const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
    return (totalRating / reviews.length).toFixed(1);
  } catch (error) {
    console.error('Error calculating average rating:', error);
    return 0;
  }
};
