import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { Tag, Send } from 'lucide-react';

export default function Ask() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [tags, setTags] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/questions', {
        title,
        body,
        tags: tags.split(',').map((t) => t.trim()),
      });
      navigate(`/questions/${res.data.question._id}`);
    } catch (err) {
      console.error(err);
      alert('Failed to post question');
    }
  };

  const tagList = tags
    .split(',')
    .map((t) => t.trim())
    .filter((t) => t.length > 0);

  return (
    <div className="min-h-screen bg-askit-cream py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white shadow-subtle rounded-2xl p-8 border border-askit-dark-cream">
        <h1 className="text-3xl font-bold text-askit-text mb-2 text-center">Add a Question</h1>
        <p className="text-askit-light-text text-center mb-8">
          Clearly describe your question and include relevant details to get the best answers.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title Input */}
          <div>
            <label className="block text-sm font-semibold text-askit-text mb-2">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="E.g. How do I integrate React with Express?"
              className="w-full p-3 rounded-xl border border-askit-dark-cream focus:ring-2 focus:ring-askit-red focus:outline-none transition bg-askit-dark-cream text-askit-text placeholder-askit-light-text"
              required
            />
          </div>

          {/* Body Input (React Quill) */}
          <div>
            <label className="block text-sm font-semibold text-askit-text mb-2">Description</label>
            <div className="bg-white rounded-xl border border-askit-dark-cream">
              <ReactQuill
                theme="snow"
                value={body}
                onChange={setBody}
                placeholder="Explain your question in detail..."
                className="rounded-xl"
                modules={{
                  toolbar: [
                    ['bold', 'italic', 'underline'],
                    [{ 'header': [1, 2, 3, false] }],
                    [{ list: 'ordered' }, { list: 'bullet' }],
                    ['clean'],
                  ],
                }}
              />
            </div>
          </div>

          {/* Tags Input */}
          <div>
            <label className="block text-sm font-semibold text-askit-text mb-2 flex items-center gap-2">
              <Tag className="w-4 h-4 text-askit-red" /> Tags
            </label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="e.g. react, javascript, api"
              className="w-full p-3 rounded-xl border border-askit-dark-cream focus:ring-2 focus:ring-askit-red focus:outline-none transition bg-askit-dark-cream text-askit-text placeholder-askit-light-text"
            />
            {tagList.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {tagList.map((tag, idx) => (
                  <span
                    key={idx}
                    className="bg-askit-dark-cream text-askit-text text-sm px-3 py-1 rounded-full"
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
              className="flex items-center gap-2 bg-askit-red hover:bg-red-600 text-white font-semibold px-6 py-3 rounded-xl shadow-md transition transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-askit-red focus:ring-offset-2 focus:ring-offset-askit-cream"
            >
              <Send className="w-5 h-5" /> Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
