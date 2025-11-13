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

  await Question.create({
    title: "What is Node.js?",
    body: "Explain Node.js in simple terms.",
    author: alice._id,
    tags: ["nodejs", "javascript"],
  });
  await Question.create({
    title: "How to use MongoDB with Mongoose?",
    body: "I need examples",
    author: bob._id,
    tags: ["mongodb", "mongoose"],
  });

  console.log("Seeded sample users and questions");
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
