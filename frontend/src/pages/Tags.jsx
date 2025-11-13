import React from "react";
import { Link } from "react-router-dom";
import { tags as mockTags } from "../data/tags";

export default function Tags() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Popular Tags</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockTags.map((tag) => (
          <div
            key={tag.id}
            className="border rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center mb-2">
              <span className="text-2xl mr-2">{tag.icon}</span>
              <h2 className="text-xl font-semibold">
                <Link
                  to={`/questions/tagged/${tag.name}`}
                  className="text-blue-600 hover:text-blue-800"
                >
                  {tag.name}
                </Link>
              </h2>
            </div>

            <p className="text-gray-600 mb-4">{tag.description}</p>

            <div className="flex items-center text-sm text-gray-500">
              <div className="mr-4">
                <span className="font-medium">{tag.questionsCount}</span>{" "}
                questions
              </div>
              <div>
                <span className="font-medium">{tag.followersCount}</span>{" "}
                followers
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
