import React from "react";
import { questions } from "../data/questions";
import QuestionCard from "./QuestionCard";

export default function Feed({ filter }) {
  const filteredQuestions = filter ? questions.filter(filter) : questions;

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <div className="space-y-6">
        {filteredQuestions.map((question) => (
          <QuestionCard key={question.id} question={question} />
        ))}
      </div>
    </div>
  );
}
