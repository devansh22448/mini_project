import React from "react";
import { Link } from "react-router-dom";
import { users as mockUsers } from "../data/users";

export default function QuestionCard({ question }) {
  const author =
    mockUsers.find((u) => u.id === question.userId) || question.author;

  return (
    <div className="bg-white p-4 rounded shadow hover:shadow-md transition-shadow">
      <Link
        to={`/questions/${question.id || question._id}`}
        className="text-lg font-semibold hover:text-blue-600"
      >
        {question.title}
      </Link>

      <div className="flex flex-wrap gap-2 mt-2">
        {question.tags?.map((tag) => (
          <Link
            key={tag}
            to={`/questions/tagged/${tag}`}
            className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200"
          >
            {tag}
          </Link>
        ))}
      </div>

      <div className="mt-3 text-sm text-gray-800">
        {question.body?.slice(0, 200)}
        {question.body && question.body.length > 200 ? "..." : ""}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center">
          <img
            src={author?.avatar}
            alt={author?.name}
            className="w-6 h-6 rounded-full mr-2"
          />
          <div>
            <div className="text-sm font-medium">{author?.name}</div>
            <div className="text-xs text-gray-500">
              {new Date(question.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4 text-sm text-gray-500">
          <span>{question.votes} votes</span>
          <span>{question.answerCount} answers</span>
          <span>{question.viewCount} views</span>
        </div>
      </div>
    </div>
  );
}
