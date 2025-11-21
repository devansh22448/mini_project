require("dotenv").config();
const mongoose = require("mongoose");
const { connectDB } = require("../config/db");
const User = require("../models/User");
const Question = require("../models/Question");

const run = async () => {
  await connectDB();
  await User.deleteMany();
  await Question.deleteMany();

  const alice = await User.create({
    name: "Alice",
    email: "alice@example.com",
    password: "password123",
  });
  const bob = await User.create({
    name: "Bob",
    email: "bob@example.com",
    password: "password123",
  });

  const topics = [
    { title: "What is normalization in DBMS?", tags: ["dbms", "normalization"] },
    { title: "ACID properties explained", tags: ["dbms", "transactions"] },
    { title: "What is overfitting in ML?", tags: ["ml", "modeling"] },
    { title: "Bias vs variance trade-off", tags: ["ml", "theory"] },
    { title: "How does backpropagation work?", tags: ["ml", "neural-networks"] },
    { title: "What are transformers in AI?", tags: ["ai", "nlp"] },
    { title: "Prompt engineering best practices", tags: ["ai", "prompting"] },
    { title: "Building a MERN app: where to start?", tags: ["mern", "webdev"] },
    { title: "State management in React", tags: ["react", "redux"] },
    { title: "Optimizing MongoDB queries", tags: ["mongodb", "performance"] },
    { title: "Process scheduling in OS", tags: ["operating-systems", "scheduling"] },
    { title: "Deadlock prevention strategies", tags: ["operating-systems", "deadlock"] },
    { title: "Stacks vs queues in DSA", tags: ["dsa", "data-structures"] },
    { title: "Binary search tree complexities", tags: ["dsa", "algorithms"] },
    { title: "Cloud deployment models compared", tags: ["cloud", "architecture"] },
    { title: "What is container orchestration?", tags: ["cloud", "kubernetes"] },
    { title: "Networking: OSI vs TCP/IP", tags: ["networking", "protocols"] },
    { title: "DNS resolution explained", tags: ["networking", "dns"] },
    { title: "CAP theorem basics", tags: ["distributed-systems", "theory"] },
    { title: "Event-driven architecture benefits", tags: ["architecture", "eda"] },
    { title: "Indexing strategies in SQL", tags: ["sql", "performance"] },
    { title: "JWT vs session cookies", tags: ["security", "auth"] },
    { title: "Rate limiting techniques", tags: ["security", "api"] },
    { title: "Graph databases: when to use?", tags: ["database", "neo4j"] },
  ];

  const authors = [alice._id, bob._id];
  const bodies = [
    "Looking for a concise explanation with examples and best practices.",
    "Please share a simple breakdown with pros/cons and use cases.",
    "What are real-world scenarios and common pitfalls?",
  ];

  for (let i = 0; i < topics.length; i++) {
    const t = topics[i];
    await Question.create({
      title: t.title,
      body: bodies[i % bodies.length],
      author: authors[i % authors.length],
      tags: t.tags,
    });
  }

  console.log("Seeded sample users and questions");
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
