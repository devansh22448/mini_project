import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import Spinner from "../components/Spinner";
import DOMPurify from "dompurify";

export default function Question() {
  const { id } = useParams();
  const [question, setQuestion] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [answerBody, setAnswerBody] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Try to fetch real data, fallback to mock data
    setLoading(true);
    setError("");
    api
      .get(`/questions/${id}`)
      .then((res) => setQuestion(res.data.question))
      .catch((e) => setError(e?.response?.data?.message || "Failed to load question"));

    api
      .get(`/${id}/answers`)
      .then((res) => setAnswers(res.data.answers))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  // Notifications via socket can be wired here later

  const submitAnswer = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post(`/${id}/answers`, {
        body: answerBody,
      });
      setAnswers((s) => [res.data.answer, ...s]);
      setAnswerBody("");
    } catch (err) {
      console.error(err);
      setError("Failed to post answer");
    }
  };

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-[40vh]">
        <Spinner size={2} />
      </div>
    );
  if (error)
    return (
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-askit-dark-cream border border-askit-red text-askit-text rounded-xl p-4">{error}</div>
      </div>
    );
  if (!question) return null;

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl border border-askit-dark-cream shadow-subtle">
      <h1 className="text-2xl font-bold text-askit-text">{question.title}</h1>
      <div
        className="mt-4 text-askit-light-text"
        dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize((question.body || '').replace(/<span[^>]*class=["']ql-cursor["'][^>]*><\/span>/gi, '')) }}
      />

      <div className="mt-4 flex items-center">
        <img
          src={question.author?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=AskIt"}
          alt={question.author?.name}
          className="w-8 h-8 rounded-full mr-2"
        />
        <div>
          <div className="text-sm font-medium text-askit-text">{question.author?.name}</div>
          <div className="text-xs text-askit-light-text">
            {new Date(question.createdAt).toLocaleDateString()}
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <button onClick={async () => { try { await api.post(`/questions/${question._id}/vote`, { type: 'up' }); } catch (e) {} }} className="px-3 py-1 rounded bg-askit-dark-cream hover:bg-askit-red hover:text-white">▲ Upvote</button>
        <button onClick={async () => { try { await api.post(`/questions/${question._id}/vote`, { type: 'down' }); } catch (e) {} }} className="px-3 py-1 rounded bg-askit-dark-cream hover:bg-askit-red hover:text-white">▼ Downvote</button>
        {(() => { try { const uid = localStorage.getItem('userId'); return uid && String(question.author?._id) === String(uid); } catch (e) { return false; } })() && (
          <button onClick={async () => { if (!confirm('Delete this question?')) return; try { await api.delete(`/questions/${question._id}`); window.location.href = '/home'; } catch (e) {} }} className="px-3 py-1 rounded bg-red-100 text-red-700 hover:bg-red-200">Delete</button>
        )}
      </div>

      <section className="mt-6">
        <h2 className="text-lg font-semibold mb-2">Answers</h2>
        <form onSubmit={submitAnswer} className="mb-4">
          <textarea
            value={answerBody}
            onChange={(e) => setAnswerBody(e.target.value)}
            rows={6}
            className="w-full p-3 border border-askit-dark-cream rounded-xl bg-askit-dark-cream text-askit-text placeholder-askit-light-text focus:ring-2 focus:ring-askit-red"
            placeholder="Write your answer..."
          />
          <button className="mt-2 bg-askit-red text-white px-4 py-2 rounded-xl hover:bg-red-600 transition">
            Submit Answer
          </button>
        </form>

        <div className="space-y-4">
          {answers.map((a) => (
            <div key={a._id} className="p-4 bg-white rounded-xl border border-askit-dark-cream">
              <div
                className="text-askit-text"
                dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize((a.body || '').replace(/<span[^>]*class=["']ql-cursor["'][^>]*><\/span>/gi, '')) }}
              />
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center">
                  <img
                    src={a.author?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=AskIt"}
                    alt={a.author?.name}
                    className="w-6 h-6 rounded-full mr-2"
                  />
                  <div>
                    <div className="text-sm font-medium text-askit-text">{a.author?.name}</div>
                    <div className="text-xs text-askit-light-text">
                      {new Date(a.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-askit-light-text">{Array.isArray(a.upvotes) ? a.upvotes.length : 0} votes</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
