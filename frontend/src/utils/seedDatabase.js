// Utility to seed the Firebase database with sample questions
import { seedQuestions, seedUsers } from "../data/seedQuestions";
import { collection, doc, setDoc, Timestamp } from "firebase/firestore";
import { db } from "../firebase.js/config";

/**
 * Seeds the database with sample questions
 * @returns {Promise<void>}
 */
export async function seedQuestionsToFirestore() {
  try {
    console.log("🌱 Starting to seed questions...");
    
    const questionsRef = [];
    const questionsCollection = collection(db, "questions");
    
    for (const question of seedQuestions) {
      try {
        // Convert Date to Firestore Timestamp
        const createdAt = question.createdAt instanceof Date 
          ? Timestamp.fromDate(question.createdAt)
          : Timestamp.now();
        
        // Create a new document reference
        const newQuestionRef = doc(questionsCollection);
        const questionId = newQuestionRef.id;
        
        // Create the question document with all fields
        const questionData = {
          id: questionId,
          title: question.title,
          content: question.content,
          tags: question.tags || [],
          userId: question.userId,
          upvotes: question.upvotes || [],
          downvotes: question.downvotes || [],
          views: question.views || 0,
          answers: question.answers || 0,
          createdAt: createdAt,
          updatedAt: createdAt,
        };
        
        await setDoc(newQuestionRef, questionData);
        
        questionsRef.push(questionId);
        console.log(`✅ Added question: "${question.title}"`);
      } catch (error) {
        console.error(`❌ Error adding question "${question.title}":`, error);
      }
    }
    
    console.log(`🎉 Successfully seeded ${questionsRef.length} questions!`);
    return questionsRef;
  } catch (error) {
    console.error("❌ Error seeding questions:", error);
    throw error;
  }
}

/**
 * Seeds the database with sample users
 * @returns {Promise<void>}
 */
export async function seedUsersToFirestore() {
  try {
    console.log("🌱 Starting to seed users...");
    
    const usersRef = [];
    
    for (const user of seedUsers) {
      try {
        const userRef = doc(db, "users", user.uid);
        await setDoc(userRef, {
          displayName: user.displayName,
          email: user.email,
          photoURL: user.photoURL,
          createdAt: Timestamp.now(),
        }, { merge: true });
        
        usersRef.push(user.uid);
        console.log(`✅ Added user: "${user.displayName}"`);
      } catch (error) {
        console.error(`❌ Error adding user "${user.displayName}":`, error);
      }
    }
    
    console.log(`🎉 Successfully seeded ${usersRef.length} users!`);
    return usersRef;
  } catch (error) {
    console.error("❌ Error seeding users:", error);
    throw error;
  }
}

/**
 * Seeds both questions and users
 * @returns {Promise<void>}
 */
export async function seedDatabase() {
  try {
    console.log("🌱 Starting database seeding...");
    
    await seedUsersToFirestore();
    await seedQuestionsToFirestore();
    
    console.log("🎉 Database seeding completed!");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  }
}

