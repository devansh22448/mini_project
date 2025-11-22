// src/pages/QuestionDetail.jsx
import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getQuestionById, upvoteQuestion, downvoteQuestion, addAnswer } from '../firebase.js/firestore';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';

export default function QuestionDetail() {
  const { id } = useParams();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [question, setQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [answer, setAnswer] = useState('');
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    const loadQuestion = async () => {
      try {
        setLoading(true);
        const questionData = await getQuestionById(id);
        if (questionData) {
          setQuestion(questionData);
        } else {
          toast.error('Question not found');
          navigate('/');
        }
      } catch (error) {
        console.error('Error loading question:', error);
        toast.error('Failed to load question');
      } finally {
        setLoading(false);
      }
    };

    loadQuestion();
  }, [id, navigate]);

  const handleVote = async (type) => {
    if (!currentUser) {
      toast.error('Please log in to vote');
      return;
    }

    try {
      if (type === 'upvote') {
        await upvoteQuestion(id, currentUser.uid);
        toast.success('Upvoted!');
      } else {
        await downvoteQuestion(id, currentUser.uid);
        toast.success('Downvoted!');
      }
      // Refresh question data
      const updatedQuestion = await getQuestionById(id);
      setQuestion(updatedQuestion);
    } catch (error) {
      console.error('Error voting:', error);
      toast.error('Failed to process your vote');
    }
  };

  const handleSubmitAnswer = async (e) => {
    e.preventDefault();
    if (!answer.trim()) return;

    try {
      await addAnswer(id, { content: answer }, currentUser.uid);
      toast.success('Answer submitted!');
      setAnswer('');
      // Refresh answers
      // Note: You'll need to implement getAnswersForQuestion in your firestore.js
      // const answers = await getAnswersForQuestion(id);
      // setAnswers(answers);
    } catch (error) {
      console.error('Error submitting answer:', error);
      toast.error('Failed to submit answer');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-askit-red"></div>
      </div>
    );
  }

  if (!question) {
    return <div className="p-4">Question not found</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h1 className="text-2xl font-bold mb-4">{question.title}</h1>
        <div className="text-gray-600 mb-4" dangerouslySetInnerHTML={{ __html: question.content }} />
        
        <div className="flex items-center justify-between mt-6 pt-4 border-t">
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => handleVote('upvote')}
              className="text-gray-500 hover:text-green-500"
              disabled={!currentUser}
            >
              ▲ {question.upvotes?.length || 0}
            </button>
            <button 
              onClick={() => handleVote('downvote')}
              className="text-gray-500 hover:text-red-500 ml-2"
              disabled={!currentUser}
            >
              ▼ {question.downvotes?.length || 0}
            </button>
          </div>
          <div className="text-sm text-gray-500">
            Asked by {question.userId} • {new Date(question.createdAt?.toDate()).toLocaleDateString()}
          </div>
        </div>
      </div>

      {/* Answers Section */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Answers ({answers.length})</h2>
        {answers.length === 0 ? (
          <p className="text-gray-500">No answers yet. Be the first to answer!</p>
        ) : (
          <div className="space-y-4">
            {answers.map((ans) => (
              <div key={ans.id} className="bg-gray-50 p-4 rounded-lg">
                <div dangerouslySetInnerHTML={{ __html: ans.content }} />
                <div className="text-sm text-gray-500 mt-2">
                  Answered by {ans.userId} • {new Date(ans.createdAt?.toDate()).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Answer Form */}
      {currentUser ? (
        <form onSubmit={handleSubmitAnswer} className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Your Answer</h2>
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            className="w-full p-3 border rounded-lg mb-4 min-h-[150px]"
            placeholder="Write your answer here..."
          />
          <button
            type="submit"
            className="bg-askit-red text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
            disabled={!answer.trim()}
          >
            Post Your Answer
          </button>
        </form>
      ) : (
        <div className="text-center py-8">
          <p className="mb-4">Please <Link to="/login" className="text-askit-red hover:underline">log in</Link> to post an answer.</p>
        </div>
      )}
    </div>
  );
}