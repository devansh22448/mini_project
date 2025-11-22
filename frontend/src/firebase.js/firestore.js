// src/firebase/firestore.js

import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp,
  updateDoc,
  arrayUnion,
  arrayRemove
} from "firebase/firestore";

import { db } from "./config";


// =========================
// USERS COLLECTION
// =========================

export const createUserDocument = async (user, additionalData = {}) => {
  if (!user) return;

  const userRef = doc(db, "users", user.uid);
  const snapshot = await getDoc(userRef);

  if (!snapshot.exists()) {
    const { email, displayName, photoURL } = user;
    const createdAt = new Date();

    try {
      await setDoc(userRef, {
        displayName,
        email,
        photoURL,
        createdAt,
        ...additionalData,
      });
    } catch (error) {
      console.error("🔥 Error creating user document:", error);
    }
  }

  return getUserDocument(user.uid);
};

export const getUserDocument = async (uid) => {
  if (!uid) return null;

  try {
    const userDoc = await getDoc(doc(db, "users", uid));
    return userDoc.exists() ? { id: userDoc.id, ...userDoc.data() } : null;
  } catch (error) {
    console.error("🔥 Error fetching user:", error);
    return null;
  }
};


// =========================
// QUESTIONS COLLECTION
// =========================

const questionsRef = collection(db, "questions");

// Create question
export const addQuestion = async (questionData, userId) => {
  try {
    const newQuestionRef = doc(questionsRef);
    const question = {
      ...questionData,
      id: newQuestionRef.id,
      userId,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      upvotes: [],
      downvotes: [],
      views: 0,
      answers: 0,
    };

    await setDoc(newQuestionRef, question);
    return { id: newQuestionRef.id, ...question };
  } catch (error) {
    console.error("🔥 Error adding question:", error);
    throw error;
  }
};

// Get all questions
export const getQuestions = async () => {
  try {
    const q = query(questionsRef, orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("🔥 Error loading questions:", error);
    return [];
  }
};

// Get single question
export const getQuestionById = async (id) => {
  try {
    const docSnap = await getDoc(doc(db, "questions", id));
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
  } catch (error) {
    console.error("🔥 Error fetching question:", error);
    return null;
  }
};


// =========================
// VOTING SYSTEM
// =========================

export const upvoteQuestion = async (questionId, userId) => {
  const questionRef = doc(db, "questions", questionId);

  await updateDoc(questionRef, {
    upvotes: arrayUnion(userId),
    downvotes: arrayRemove(userId),
  });
};

export const downvoteQuestion = async (questionId, userId) => {
  const questionRef = doc(db, "questions", questionId);

  await updateDoc(questionRef, {
    downvotes: arrayUnion(userId),
    upvotes: arrayRemove(userId),
  });
};


// =========================
// ANSWERS COLLECTION
// =========================

export const addAnswer = async (questionId, answerData, userId) => {
  const answersRef = collection(db, "questions", questionId, "answers");

  const answer = {
    ...answerData,
    userId,
    createdAt: serverTimestamp(),
  };

  const answerDoc = doc(answersRef);

  await setDoc(answerDoc, answer);

  return { id: answerDoc.id, ...answer };
};
// Add these functions to your existing firestore.js

// Get answers for a question
export const getAnswersForQuestion = async (questionId) => {
  try {
    const answersRef = collection(db, "questions", questionId, "answers");
    const q = query(answersRef, orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error getting answers:", error);
    return [];
  }
};

// Update user stats
export const updateUserStats = async (userId, field, increment = 1) => {
  const userRef = doc(db, "users", userId);
  await updateDoc(userRef, {
    [field]: increment(1)
  }, { merge: true });
};