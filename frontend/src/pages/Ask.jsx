import React, { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import dynamic from "react-quill";

export default function Ask() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tags, setTags] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/questions", {
        title,
        body,
        tags: tags.split(",").map((t) => t.trim()),
      });
      navigate(`/questions/${res.data.question._id}`);
    } catch (err) {
      console.error(err);
      alert("Failed to post question");
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Ask a question</h2>
      <form onSubmit={submit} className="space-y-3">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="w-full p-2 border rounded"
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Details"
          rows={8}
          className="w-full p-2 border rounded"
        />
        <input
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="tags (comma separated)"
          className="w-full p-2 border rounded"
        />
        <button className="bg-indigo-600 text-white px-4 py-2 rounded">
          Post
        </button>
      </form>
    </div>
  );
}
