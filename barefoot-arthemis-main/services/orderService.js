import { addDoc, collection, deleteDoc, doc, getDocs, query, updateDoc, where } from "firebase/firestore";
import { db } from "../firebase";

// Create an order
export const createOrder = async (order) => {
  const orderRef = await addDoc(collection(db, "orders"), {
    ...order,
    createdAt: new Date().toISOString(),
    status: "pending"
  });
  return orderRef.id;
};

// Get all orders
export const getAllOrders = async () => {
  const snapshot = await getDocs(collection(db, "orders"));
  const orders = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  
  // Sort by createdAt on client side
  return orders.sort((a, b) => {
    const dateA = new Date(a.createdAt);
    const dateB = new Date(b.createdAt);
    return dateB - dateA; // Descending order (newest first)
  });
};

// Get orders by user
export const getOrdersByUser = async (userId) => {
  const q = query(
    collection(db, "orders"), 
    where("userId", "==", userId)
  );
  const snapshot = await getDocs(q);
  const orders = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  
  // Sort by createdAt on client side to avoid needing a composite index
  return orders.sort((a, b) => {
    const dateA = new Date(a.createdAt);
    const dateB = new Date(b.createdAt);
    return dateB - dateA; // Descending order (newest first)
  });
};

// Update order status
export const updateOrderStatus = async (orderId, status) => {
  const orderRef = doc(db, "orders", orderId);
  await updateDoc(orderRef, { 
    status,
    updatedAt: new Date().toISOString()
  });
};

// Update entire order
export const updateOrder = async (orderId, orderData) => {
  const orderRef = doc(db, "orders", orderId);
  await updateDoc(orderRef, {
    ...orderData,
    updatedAt: new Date().toISOString()
  });
};

// Delete/Cancel an order
export const deleteOrder = async (orderId) => {
  const orderRef = doc(db, "orders", orderId);
  await deleteDoc(orderRef);
};

// Cancel order (soft delete - just update status)
export const cancelOrder = async (orderId) => {
  await updateOrderStatus(orderId, "cancelled");
};
