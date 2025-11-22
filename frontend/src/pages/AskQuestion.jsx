import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { Tag, Send } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { addQuestion } from "../firebase.js/firestore";
import { toast } from "react-hot-toast";

export default function AskQuestion() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tags, setTags] = useState("");
  const [loading, setLoading] = useState(false);
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) return toast.error("Please enter a title");
    if (!body.trim()) return toast.error("Please enter description");

    const tagArray = tags
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    try {
      setLoading(true);

      const question = await addQuestion(
        {
          title,
          content: body,
          tags: tagArray,
        },
        currentUser.uid
      );

      toast.success("Question posted successfully!");
      navigate(`/questions/${question.id}`);
    } catch (error) {
      console.error(error);
      toast.error("Failed to post question");
    } finally {
      setLoading(false);
    }
  };

  const tagList = tags
    .split(",")
    .map((t) => t.trim())
    .filter((t) => t.length > 0);

  return (
    <div className="w-full px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8 mx-auto max-w-4xl">
      <div className="bg-white shadow-subtle rounded-2xl p-4 sm:p-6 md:p-8 border border-askit-dark-cream">
        <h1 className="text-2xl sm:text-3xl font-bold text-askit-text mb-2 text-center">
          Ask a Question
        </h1>
        <p className="text-sm sm:text-base text-askit-light-text text-center mb-6 sm:mb-8">
          Clearly describe your question to get the best answers.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label className="font-semibold text-sm sm:text-base text-askit-text mb-2 block">
              Question Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. How do I use Firebase with React?"
              className="w-full p-3 sm:p-4 rounded-xl border bg-askit-dark-cream text-sm sm:text-base"
            />
          </div>

          {/* Body Input */}
          <div>
            <label className="font-semibold text-sm sm:text-base text-askit-text mb-2 block">
              Description *
            </label>
            <div className="text-sm sm:text-base">
              <style>{`
                .ql-container {
                  font-size: inherit;
                }
                .ql-toolbar {
                  border-radius: 0.75rem 0.75rem 0 0;
                }
                .ql-container {
                  border-radius: 0 0 0.75rem 0.75rem;
                }
                @media (max-width: 640px) {
                  .ql-toolbar .ql-formats {
                    margin-right: 4px;
                  }
                  .ql-toolbar button {
                    width: 28px;
                    height: 28px;
                  }
                }
              `}</style>
              <ReactQuill
                theme="snow"
                value={body}
                onChange={setBody}
                placeholder="Explain your question in detail..."
                modules={{
                  toolbar: [
                    ["bold", "italic", "underline"],
                    [{ list: "ordered" }, { list: "bullet" }],
                    ["link"],
                    ["clean"],
                  ],
                }}
                style={{ minHeight: "180px", fontSize: "inherit" }}
              />
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="flex items-center gap-2 font-semibold mb-2">
              <Tag className="w-4 h-4 text-askit-red" />
              Tags
            </label>

            <input
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="e.g. react, firebase, api"
              className="w-full p-3 sm:p-4 border rounded-xl bg-askit-dark-cream text-sm sm:text-base"
            />

            {tagList.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {tagList.map((tag, i) => (
                  <span
                    key={i}
                    className="bg-askit-red text-white text-xs px-3 py-1.5 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex justify-center">
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-askit-red hover:bg-red-600 text-white font-semibold px-6 sm:px-8 py-2.5 sm:py-3 rounded-xl text-sm sm:text-base transition"
            >
              <Send className="w-4 h-4 sm:w-5 sm:h-5" />
              {loading ? "Posting..." : "Post Question"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
