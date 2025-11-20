import React from 'react';
import { questions } from '../data/questions';
import QuestionCard from './QuestionCard';

export default function Feed({ filter }) {
  const filteredQuestions = filter ? questions.filter(filter) : questions;

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <div className="space-y-8">
        {filteredQuestions.map((question) => (
          <QuestionCard key={question.id} question={question} />
        ))}
      </div>
    </div>
  );
}
