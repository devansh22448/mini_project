import React, { useEffect, useState } from "react";
import api from "../services/api";
import QuestionCard from "../components/QuestionCard";

function Profile() {
  const [user, setUser] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    try {
      const u = JSON.parse(localStorage.getItem("user") || "{}");
      setUser(u);
      const uid = u.id || u._id || localStorage.getItem("userId");
      if (!uid) return;
      api.get("/questions").then((res) => {
        const all = res.data.questions || [];
        setQuestions(all.filter((q) => String(q.author?._id) === String(uid)));
      });
      api.get(`/answers/user/${uid}`).then((res) => setAnswers(res.data.answers || []));
    } catch (e) {}
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex items-center space-x-6 mb-4">
          <img
            className="h-24 w-24 rounded-full"
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=AskIt"
            alt="Profile"
          />
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{user?.name || "User"}</h2>
            <p className="text-gray-600">{user?.email || ""}</p>
            <p className="text-gray-500 text-sm mt-1">Joined: {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "—"}</p>
            <p className="text-gray-500 text-sm mt-1">Questions: {questions.length} · Answers: {answers.length}</p>
          </div>
        </div>

        <div className="border-t pt-4">
          <h3 className="text-xl font-semibold mb-4">Your Questions</h3>
          <div className="space-y-4">
            {questions.length === 0 && <p className="text-gray-600">No questions asked yet.</p>}
            {questions.map((q) => (
              <QuestionCard key={q._id} question={q} />
            ))}
          </div>
        </div>

        <div className="border-t mt-6 pt-4">
          <h3 className="text-xl font-semibold mb-4">Your Answers</h3>
          <div className="space-y-4">
            {answers.length === 0 && <p className="text-gray-600">No answers provided yet.</p>}
            {answers.map((a) => (
              <div key={a._id} className="p-4 bg-gray-50 rounded">
                <div className="text-sm text-gray-800">On: {a.question?.title}</div>
                <div className="text-gray-700 mt-2" dangerouslySetInnerHTML={{ __html: a.body }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
