// Sample questions for seeding the database
export const seedQuestions = [
  {
    title: "How do I get started with React hooks?",
    content: "I'm new to React and I've heard about hooks. Can someone explain the basics of useState and useEffect? What are some common use cases?",
    tags: ["react", "javascript", "hooks", "beginner"],
    userId: "seed-user-1",
    upvotes: ["user1", "user2", "user3"],
    downvotes: [],
    views: 45,
    answers: 3,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
  },
  {
    title: "What's the difference between let, const, and var in JavaScript?",
    content: "I'm confused about when to use let, const, or var in JavaScript. Can someone explain the differences and best practices?",
    tags: ["javascript", "es6", "variables"],
    userId: "seed-user-2",
    upvotes: ["user1", "user2", "user3", "user4", "user5"],
    downvotes: [],
    views: 89,
    answers: 5,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
  },
  {
    title: "How to handle authentication in Firebase?",
    content: "I'm building an app with Firebase and need to implement user authentication. What's the best approach for email/password and Google sign-in?",
    tags: ["firebase", "authentication", "security"],
    userId: "seed-user-3",
    upvotes: ["user1", "user2"],
    downvotes: [],
    views: 67,
    answers: 2,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
  },
  {
    title: "Best practices for API error handling in React?",
    content: "What are some good patterns for handling API errors in React applications? Should I use try-catch, error boundaries, or both?",
    tags: ["react", "api", "error-handling", "best-practices"],
    userId: "seed-user-4",
    upvotes: ["user1", "user2", "user3", "user4"],
    downvotes: ["user5"],
    views: 123,
    answers: 4,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
  },
  {
    title: "How to optimize images in a web application?",
    content: "My website is loading slowly because of large images. What are the best strategies for optimizing images for web? Should I use WebP, lazy loading, or CDN?",
    tags: ["web-development", "performance", "images", "optimization"],
    userId: "seed-user-5",
    upvotes: ["user1", "user2"],
    downvotes: [],
    views: 56,
    answers: 3,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
  },
  {
    title: "What is the difference between SQL and NoSQL databases?",
    content: "I'm trying to decide between SQL and NoSQL for my project. Can someone explain the key differences and when to use each?",
    tags: ["database", "sql", "nosql", "mongodb"],
    userId: "seed-user-6",
    upvotes: ["user1", "user2", "user3", "user4", "user5", "user6"],
    downvotes: [],
    views: 234,
    answers: 8,
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), // 10 days ago
  },
  {
    title: "How to implement dark mode in a React app?",
    content: "I want to add a dark mode toggle to my React application. What's the best way to implement this? Should I use Context API or a library?",
    tags: ["react", "dark-mode", "ui", "context"],
    userId: "seed-user-7",
    upvotes: ["user1", "user2", "user3"],
    downvotes: [],
    views: 78,
    answers: 2,
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
  },
  {
    title: "What are the benefits of using TypeScript over JavaScript?",
    content: "I've been using JavaScript but considering TypeScript. What are the main advantages? Is it worth the learning curve?",
    tags: ["typescript", "javascript", "programming"],
    userId: "seed-user-8",
    upvotes: ["user1", "user2", "user3", "user4"],
    downvotes: ["user5"],
    views: 145,
    answers: 6,
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), // 6 days ago
  },
  {
    title: "How to deploy a React app to production?",
    content: "I've finished my React app and want to deploy it. What are the best hosting options? Should I use Vercel, Netlify, or AWS?",
    tags: ["react", "deployment", "hosting", "production"],
    userId: "seed-user-9",
    upvotes: ["user1", "user2"],
    downvotes: [],
    views: 92,
    answers: 4,
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000), // 8 days ago
  },
  {
    title: "What is the difference between useEffect and useMemo?",
    content: "I'm confused about when to use useEffect vs useMemo in React. Can someone clarify the differences and provide examples?",
    tags: ["react", "hooks", "useeffect", "usememo"],
    userId: "seed-user-10",
    upvotes: ["user1", "user2", "user3", "user4", "user5"],
    downvotes: [],
    views: 167,
    answers: 5,
    createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000), // 9 days ago
  },
];

// Sample users for seeding
export const seedUsers = [
  {
    uid: "seed-user-1",
    displayName: "React Enthusiast",
    email: "react@example.com",
    photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=React",
  },
  {
    uid: "seed-user-2",
    displayName: "JavaScript Master",
    email: "js@example.com",
    photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=JavaScript",
  },
  {
    uid: "seed-user-3",
    displayName: "Firebase Expert",
    email: "firebase@example.com",
    photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=Firebase",
  },
  {
    uid: "seed-user-4",
    displayName: "Code Reviewer",
    email: "reviewer@example.com",
    photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=Reviewer",
  },
  {
    uid: "seed-user-5",
    displayName: "Performance Guru",
    email: "perf@example.com",
    photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=Performance",
  },
  {
    uid: "seed-user-6",
    displayName: "Database Admin",
    email: "db@example.com",
    photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=Database",
  },
  {
    uid: "seed-user-7",
    displayName: "UI Designer",
    email: "ui@example.com",
    photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=Designer",
  },
  {
    uid: "seed-user-8",
    displayName: "TypeScript Dev",
    email: "ts@example.com",
    photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=TypeScript",
  },
  {
    uid: "seed-user-9",
    displayName: "DevOps Engineer",
    email: "devops@example.com",
    photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=DevOps",
  },
  {
    uid: "seed-user-10",
    displayName: "React Hooks Expert",
    email: "hooks@example.com",
    photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=Hooks",
  },
];

