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
  arrayRemove,
  increment as firestoreIncrement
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
        answersCount: 0,
        questionsCount: 0,
        reputation: 0,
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
    if (userDoc.exists()) {
      const userData = { id: userDoc.id, ...userDoc.data() };
      // Ensure count fields exist, initialize to 0 if they don't
      if (userData.answersCount === undefined || userData.answersCount === null) {
        userData.answersCount = 0;
      }
      if (userData.questionsCount === undefined || userData.questionsCount === null) {
        userData.questionsCount = 0;
      }
      if (userData.reputation === undefined || userData.reputation === null) {
        userData.reputation = 0;
      }
      return userData;
    }
    return null;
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
    // Get all questions without server-side sorting (we'll sort on client)
    const snapshot = await getDocs(questionsRef);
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
    if (docSnap.exists()) {
      const questionData = { id: docSnap.id, ...docSnap.data() };
      // Ensure upvotes and downvotes arrays exist
      if (!Array.isArray(questionData.upvotes)) {
        questionData.upvotes = [];
      }
      if (!Array.isArray(questionData.downvotes)) {
        questionData.downvotes = [];
      }
      return questionData;
    }
    return null;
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
  
  try {
    console.log("🔥 Upvoting question:", { questionId, userId });
    
    // Get current question data to check vote status
    const questionDoc = await getDoc(questionRef);
    if (!questionDoc.exists()) {
      throw new Error("Question not found");
    }
    
    const questionData = questionDoc.data();
    let upvotes = Array.isArray(questionData.upvotes) ? questionData.upvotes : [];
    let downvotes = Array.isArray(questionData.downvotes) ? questionData.downvotes : [];
    
    console.log("🔥 Current vote status:", { upvotes, downvotes, userId });
    
    // Ensure arrays exist - initialize if they don't
    const needsInit = !Array.isArray(questionData.upvotes) || !Array.isArray(questionData.downvotes);
    if (needsInit) {
      const initData = {};
      if (!Array.isArray(questionData.upvotes)) {
        initData.upvotes = [];
      }
      if (!Array.isArray(questionData.downvotes)) {
        initData.downvotes = [];
      }
      await updateDoc(questionRef, initData);
      // Re-fetch to get updated data
      const updatedDoc = await getDoc(questionRef);
      const updatedData = updatedDoc.data();
      upvotes = Array.isArray(updatedData.upvotes) ? updatedData.upvotes : [];
      downvotes = Array.isArray(updatedData.downvotes) ? updatedData.downvotes : [];
    }
    
    // Check if user already upvoted (toggle off)
    if (upvotes.includes(userId)) {
      // Remove upvote (toggle)
      console.log("🔥 Removing upvote");
      await updateDoc(questionRef, {
        upvotes: arrayRemove(userId),
      });
    } else {
      // Add upvote and remove from downvotes if present
      const updates = {
        upvotes: arrayUnion(userId),
      };
      if (downvotes.includes(userId)) {
        updates.downvotes = arrayRemove(userId);
        console.log("🔥 Adding upvote and removing downvote");
      } else {
        console.log("🔥 Adding upvote");
      }
      await updateDoc(questionRef, updates);
    }
    
    console.log("🔥 Upvote successful");
  } catch (error) {
    console.error("🔥 Error upvoting question:", error);
    console.error("🔥 Error details:", error.message, error.code, error.stack);
    throw error;
  }
};

export const downvoteQuestion = async (questionId, userId) => {
  const questionRef = doc(db, "questions", questionId);
  
  try {
    console.log("🔥 Downvoting question:", { questionId, userId });
    
    // Get current question data to check vote status
    const questionDoc = await getDoc(questionRef);
    if (!questionDoc.exists()) {
      throw new Error("Question not found");
    }
    
    const questionData = questionDoc.data();
    let upvotes = Array.isArray(questionData.upvotes) ? questionData.upvotes : [];
    let downvotes = Array.isArray(questionData.downvotes) ? questionData.downvotes : [];
    
    console.log("🔥 Current vote status:", { upvotes, downvotes, userId });
    
    // Ensure arrays exist - initialize if they don't
    const needsInit = !Array.isArray(questionData.upvotes) || !Array.isArray(questionData.downvotes);
    if (needsInit) {
      const initData = {};
      if (!Array.isArray(questionData.upvotes)) {
        initData.upvotes = [];
      }
      if (!Array.isArray(questionData.downvotes)) {
        initData.downvotes = [];
      }
      await updateDoc(questionRef, initData);
      // Re-fetch to get updated data
      const updatedDoc = await getDoc(questionRef);
      const updatedData = updatedDoc.data();
      upvotes = Array.isArray(updatedData.upvotes) ? updatedData.upvotes : [];
      downvotes = Array.isArray(updatedData.downvotes) ? updatedData.downvotes : [];
    }
    
    // Check if user already downvoted (toggle off)
    if (downvotes.includes(userId)) {
      // Remove downvote (toggle)
      console.log("🔥 Removing downvote");
      await updateDoc(questionRef, {
        downvotes: arrayRemove(userId),
      });
    } else {
      // Add downvote and remove from upvotes if present
      const updates = {
        downvotes: arrayUnion(userId),
      };
      if (upvotes.includes(userId)) {
        updates.upvotes = arrayRemove(userId);
        console.log("🔥 Adding downvote and removing upvote");
      } else {
        console.log("🔥 Adding downvote");
      }
      await updateDoc(questionRef, updates);
    }
    
    console.log("🔥 Downvote successful");
  } catch (error) {
    console.error("🔥 Error downvoting question:", error);
    console.error("🔥 Error details:", error.message, error.code, error.stack);
    throw error;
  }
};


// =========================
// ANSWERS COLLECTION
// =========================

export const addAnswer = async (questionId, answerData, userId) => {
  const answersRef = collection(db, "questions", questionId, "answers");
  const questionRef = doc(db, "questions", questionId);
  const userRef = doc(db, "users", userId);

  const answer = {
    ...answerData,
    userId,
    createdAt: serverTimestamp(),
  };

  const answerDoc = doc(answersRef);

  // Use batch write to ensure atomic updates
  await setDoc(answerDoc, answer);
  
  // Increment question's answer count
  await updateDoc(questionRef, {
    answers: firestoreIncrement(1)
  });
  
  // Increment user's answer count
  // Firestore increment will create the field if it doesn't exist
  try {
    const userDoc = await getDoc(userRef);
    if (!userDoc.exists()) {
      // User document doesn't exist, create it with initial counts
      console.warn(`User document doesn't exist for ${userId}, creating it`);
      await setDoc(userRef, {
        answersCount: 1,
        questionsCount: 0,
        reputation: 0
      }, { merge: true });
    } else {
      // Use increment which will create the field if it doesn't exist
      // or increment if it does
      await updateDoc(userRef, {
        answersCount: firestoreIncrement(1)
      });
    }
    console.log(`✅ Successfully incremented answer count for user ${userId}`);
  } catch (error) {
    console.error("🔥 Error updating user answer count:", error);
    // Try one more time with merge option
    try {
      await updateDoc(userRef, {
        answersCount: firestoreIncrement(1)
      }, { merge: true });
      console.log(`✅ Successfully incremented answer count (retry) for user ${userId}`);
    } catch (retryError) {
      console.error("🔥 Retry also failed:", retryError);
      // Don't throw - allow the answer to be saved even if count update fails
    }
  }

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
export const updateUserStats = async (userId, field, incrementValue = 1) => {
  const userRef = doc(db, "users", userId);
  await updateDoc(userRef, {
    [field]: firestoreIncrement(incrementValue)
  }, { merge: true });
};

// =========================
// TAGS COLLECTION
// =========================

// Get all tags with counts from questions
export const getTags = async () => {
  try {
    const questions = await getQuestions();
    const tagCounts = {};
    const tagNames = {}; // Store original casing
    
    // Count tags from all questions
    questions.forEach((question) => {
      if (question.tags && Array.isArray(question.tags)) {
        question.tags.forEach((tag) => {
          if (tag) {
            const tagName = tag.toLowerCase();
            // Use first occurrence to preserve original casing
            if (!tagNames[tagName]) {
              tagNames[tagName] = tag;
            }
            tagCounts[tagName] = (tagCounts[tagName] || 0) + 1;
          }
        });
      }
    });
    
    // Convert to array format with original casing
    const tags = Object.entries(tagCounts)
      .map(([tagKey, count]) => ({
        tag: tagNames[tagKey] || tagKey, // Use original casing
        count: count
      }))
      .sort((a, b) => b.count - a.count); // Sort by count descending
    
    return tags;
  } catch (error) {
    console.error("🔥 Error loading tags:", error);
    return [];
  }
};