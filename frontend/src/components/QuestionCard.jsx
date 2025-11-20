import React from 'react';
import { Link } from 'react-router-dom';
import { users as mockUsers } from '../data/users';

export default function QuestionCard({ question }) {
  const author = mockUsers.find((u) => u.id === question.userId) || question.author;

  return (
    <div className="bg-white p-6 rounded-xl shadow-subtle hover:shadow-md transition-shadow border border-askit-dark-cream">
      <Link
        to={`/questions/${question.id || question._id}`}
        className="text-xl font-semibold text-askit-text hover:text-askit-red transition-colors"
      >
        {question.title}
      </Link>

      <div className="flex flex-wrap gap-2 mt-3">
        {question.tags?.map((tag) => (
          <Link
            key={tag}
            to={`/questions/tagged/${tag}`}
            className="px-3 py-1 text-xs bg-askit-dark-cream text-askit-text rounded-full hover:bg-askit-red hover:text-white transition-colors"
          >
            {tag}
          </Link>
        ))}
      </div>

      <div className="mt-4 text-base text-askit-light-text">
        {question.body?.slice(0, 200)}
        {question.body && question.body.length > 200 ? '...' : ''}
      </div>

      <div className="mt-5 flex items-center justify-between">
        <div className="flex items-center">
          <img
            src={author?.avatar}
            alt={author?.name}
            className="w-8 h-8 rounded-full mr-3 ring-2 ring-askit-red shadow-subtle"
          />
          <div>
            <div className="text-sm font-medium text-askit-text">{author?.name}</div>
            <div className="text-xs text-askit-light-text">
              {new Date(question.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4 text-sm text-askit-light-text">
          <span>{question.votes} votes</span>
          <span>{question.answerCount} answers</span>
          <span>{question.viewCount} views</span>
        </div>
      </div>
    </div>
  );
}
