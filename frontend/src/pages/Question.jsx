import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import { io } from "socket.io-client";
import { questions as mockQuestions } from "../data/questions";
import { answers as mockAnswers } from "../data/answers";
import { users as mockUsers } from "../data/users";

export default function Question() {
  const { id } = useParams();
  const [question, setQuestion] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [answerBody, setAnswerBody] = useState("");

  useEffect(() => {
    // Try to fetch real data, fallback to mock data
    api
      .get(`/questions/${id}`)
      .then((res) => setQuestion(res.data.question))
      .catch(() => {
        const mockQuestion = mockQuestions.find((q) => q.id === parseInt(id));
        if (mockQuestion) {
          // Enhance question with user data
          const user = mockUsers.find((u) => u.id === mockQuestion.userId);
          setQuestion({ ...mockQuestion, user });
        }
      });

    api
      .get(`/questions/${id}/answers`)
      .then((res) => setAnswers(res.data.answers))
      .catch(() => {
        // Get mock answers for this question and enhance with user data
        const questionAnswers = mockAnswers
          .filter((a) => a.questionId === parseInt(id))
          .map((a) => ({
            ...a,
            user: mockUsers.find((u) => u.id === a.userId),
          }));
        setAnswers(questionAnswers);
      });
  }, [id]);

  useEffect(() => {
    const socket = io();
    const token = localStorage.getItem("accessToken");
    if (token) socket.emit("identify", localStorage.getItem("userId") || null);
    socket.on("notification", (n) => {
      console.log("notification", n);
    });
    return () => socket.disconnect();
  }, []);

  const submitAnswer = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post(`/questions/${id}/answers`, {
        body: answerBody,
      });
      setAnswers((s) => [res.data.answer, ...s]);
      setAnswerBody("");
    } catch (err) {
      console.error(err);
      alert("Failed to post answer");
    }
  };

  if (!question) return <div>Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold">{question.title}</h1>
      <div
        className="mt-4"
        dangerouslySetInnerHTML={{ __html: question.body }}
      />

      <div className="mt-4 flex items-center">
        <img
          src={question.user?.avatar}
          alt={question.user?.name}
          className="w-8 h-8 rounded-full mr-2"
        />
        <div>
          <div className="text-sm font-medium">{question.user?.name}</div>
          <div className="text-xs text-gray-500">
            {new Date(question.createdAt).toLocaleDateString()}
          </div>
        </div>
      </div>

      <section className="mt-6">
        <h2 className="text-lg font-semibold mb-2">Answers</h2>
        <form onSubmit={submitAnswer} className="mb-4">
          <textarea
            value={answerBody}
            onChange={(e) => setAnswerBody(e.target.value)}
            rows={6}
            className="w-full p-2 border rounded"
            placeholder="Write your answer..."
          />
          <button className="mt-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
            Post Answer
          </button>
        </form>

        <div className="space-y-4">
          {answers.map((a) => (
            <div key={a.id} className="p-4 bg-gray-50 rounded">
              <div
                className="markdown prose"
                dangerouslySetInnerHTML={{ __html: a.body }}
              />
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center">
                  <img
                    src={a.user?.avatar}
                    alt={a.user?.name}
                    className="w-6 h-6 rounded-full mr-2"
                  />
                  <div>
                    <div className="text-sm font-medium">{a.user?.name}</div>
                    <div className="text-xs text-gray-500">
                      {new Date(a.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500">{a.votes} votes</span>
                  {a.isAccepted && (
                    <span className="text-green-600 text-sm">✓ Accepted</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
