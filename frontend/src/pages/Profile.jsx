import React from "react";

function Profile() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex items-center space-x-6 mb-4">
          <img
            className="h-24 w-24 rounded-full"
            src="https://via.placeholder.com/96"
            alt="Profile"
          />
          <div>
            <h2 className="text-2xl font-bold text-gray-900">User Name</h2>
            <p className="text-gray-600">user@example.com</p>
          </div>
        </div>

        <div className="border-t pt-4">
          <h3 className="text-xl font-semibold mb-4">Your Questions</h3>
          <div className="space-y-4">
            {/* Questions will be mapped here */}
            <p className="text-gray-600">No questions asked yet.</p>
          </div>
        </div>

        <div className="border-t mt-6 pt-4">
          <h3 className="text-xl font-semibold mb-4">Your Answers</h3>
          <div className="space-y-4">
            {/* Answers will be mapped here */}
            <p className="text-gray-600">No answers provided yet.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
