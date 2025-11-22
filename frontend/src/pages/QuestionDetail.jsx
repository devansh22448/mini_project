// src/pages/QuestionDetail.jsx
import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getQuestionById, upvoteQuestion, downvoteQuestion, addAnswer, getAnswersForQuestion, getUserDocument } from '../firebase.js/firestore';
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
  const [answerUsers, setAnswerUsers] = useState({}); // Store user data for answers
  const [questionAuthor, setQuestionAuthor] = useState(null); // Store question author data

  useEffect(() => {
    const loadQuestionAndAnswers = async () => {
      try {
        setLoading(true);
        const questionData = await getQuestionById(id);
        if (questionData) {
          setQuestion(questionData);
          
          // Fetch question author data
          if (questionData.userId) {
            const authorData = await getUserDocument(questionData.userId);
            if (authorData) {
              setQuestionAuthor(authorData);
            }
          }
        } else {
          toast.error('Question not found');
          navigate('/');
          return;
        }
        
        // Load answers for this question
        const answersData = await getAnswersForQuestion(id);
        setAnswers(answersData);
        
        // Fetch user data for each answer
        const userIds = [...new Set(answersData.map(ans => ans.userId))];
        const usersMap = {};
        await Promise.all(
          userIds.map(async (userId) => {
            if (userId) {
              const userData = await getUserDocument(userId);
              if (userData) {
                usersMap[userId] = userData;
              }
            }
          })
        );
        setAnswerUsers(usersMap);
      } catch (error) {
        console.error('Error loading question:', error);
        toast.error('Failed to load question');
      } finally {
        setLoading(false);
      }
    };

    loadQuestionAndAnswers();
  }, [id, navigate]);

  const handleVote = async (type) => {
    if (!currentUser) {
      toast.error('Please log in to vote');
      return;
    }

    if (!question) {
      toast.error('Question not loaded');
      return;
    }

    try {
      console.log('Voting:', { type, questionId: id, userId: currentUser.uid });
      console.log('Current question data:', { 
        upvotes: question.upvotes, 
        downvotes: question.downvotes 
      });
      
      const isUpvote = type === 'upvote';
      const currentUpvotes = Array.isArray(question.upvotes) ? question.upvotes : [];
      const currentDownvotes = Array.isArray(question.downvotes) ? question.downvotes : [];
      
      // Check if user is toggling their vote
      const isToggling = isUpvote 
        ? currentUpvotes.includes(currentUser.uid)
        : currentDownvotes.includes(currentUser.uid);
      
      console.log('Vote status:', { isUpvote, isToggling, currentUpvotes, currentDownvotes });
      
      if (isUpvote) {
        await upvoteQuestion(id, currentUser.uid);
        toast.success(isToggling ? 'Upvote removed!' : 'Upvoted!');
      } else {
        await downvoteQuestion(id, currentUser.uid);
        toast.success(isToggling ? 'Downvote removed!' : 'Downvoted!');
      }
      
      // Wait a bit before refreshing to ensure Firestore has updated
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Refresh question data
      const updatedQuestion = await getQuestionById(id);
      console.log('Updated question data:', { 
        upvotes: updatedQuestion.upvotes, 
        downvotes: updatedQuestion.downvotes 
      });
      setQuestion(updatedQuestion);
    } catch (error) {
      console.error('Error voting:', error);
      console.error('Error details:', error.message, error.stack);
      toast.error(`Failed to process your vote: ${error.message}`);
    }
  };

  const handleSubmitAnswer = async (e) => {
    e.preventDefault();
    if (!answer.trim()) return;

    try {
      await addAnswer(id, { content: answer }, currentUser.uid);
      toast.success('Answer submitted!');
      setAnswer('');
      
      // Refresh answers and question to show updated counts
      const updatedAnswers = await getAnswersForQuestion(id);
      setAnswers(updatedAnswers);
      
      // Fetch user data for the new answer
      const newUserIds = updatedAnswers.map(ans => ans.userId).filter(id => id && !answerUsers[id]);
      const newUsersMap = { ...answerUsers };
      await Promise.all(
        newUserIds.map(async (userId) => {
          if (userId) {
            const userData = await getUserDocument(userId);
            if (userData) {
              newUsersMap[userId] = userData;
            }
          }
        })
      );
      setAnswerUsers(newUsersMap);
      
      const updatedQuestion = await getQuestionById(id);
      setQuestion(updatedQuestion);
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
    <div className="max-w-4xl mx-auto px-3 sm:px-4 md:p-4">
      <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 mb-4 sm:mb-6">
        <h1 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 break-words">{question.title}</h1>
        <div className="text-gray-600 mb-4" dangerouslySetInnerHTML={{ __html: question.content }} />
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 mt-4 sm:mt-6 pt-4 border-t">
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => handleVote('upvote')}
              className={`px-3 sm:px-4 py-2 rounded-lg transition text-sm sm:text-base min-w-[60px] ${
                currentUser && Array.isArray(question.upvotes) && question.upvotes.includes(currentUser.uid)
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-100 text-gray-500 hover:bg-green-500 hover:text-white'
              }`}
              disabled={!currentUser}
              title={currentUser && Array.isArray(question.upvotes) && question.upvotes.includes(currentUser.uid) ? 'Remove upvote' : 'Upvote'}
            >
              ▲ {Array.isArray(question.upvotes) ? question.upvotes.length : 0}
            </button>
            <button 
              onClick={() => handleVote('downvote')}
              className={`px-3 sm:px-4 py-2 rounded-lg transition text-sm sm:text-base min-w-[60px] ${
                currentUser && Array.isArray(question.downvotes) && question.downvotes.includes(currentUser.uid)
                  ? 'bg-red-500 text-white'
                  : 'bg-gray-100 text-gray-500 hover:bg-red-500 hover:text-white'
              }`}
              disabled={!currentUser}
              title={currentUser && Array.isArray(question.downvotes) && question.downvotes.includes(currentUser.uid) ? 'Remove downvote' : 'Downvote'}
            >
              ▼ {Array.isArray(question.downvotes) ? question.downvotes.length : 0}
            </button>
          </div>
          <div className="text-xs sm:text-sm text-gray-500 break-words">
            Asked by{' '}
            <Link 
              to={`/profile/${question.userId}`} 
              className="text-askit-red hover:underline"
            >
              {questionAuthor?.displayName || question.userId || 'Anonymous'}
            </Link>
            {' • '}
            {question.createdAt?.toDate 
              ? new Date(question.createdAt.toDate()).toLocaleDateString()
              : question.createdAt 
              ? new Date(question.createdAt).toLocaleDateString()
              : 'N/A'}
          </div>
        </div>
      </div>

      {/* Answers Section */}
      <div className="mb-6 sm:mb-8">
        <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Answers ({answers.length})</h2>
        {answers.length === 0 ? (
          <p className="text-gray-500 text-sm sm:text-base">No answers yet. Be the first to answer!</p>
        ) : (
          <div className="space-y-3 sm:space-y-4">
            {answers.map((ans) => {
              const answerUser = answerUsers[ans.userId];
              const userName = answerUser?.displayName || 'Anonymous';
              return (
                <div key={ans.id} className="bg-gray-50 p-3 sm:p-4 rounded-lg">
                  <div className="text-sm sm:text-base" dangerouslySetInnerHTML={{ __html: ans.content }} />
                  <div className="text-xs sm:text-sm text-gray-500 mt-2 break-words">
                    Answered by{' '}
                    <Link 
                      to={`/profile/${ans.userId}`} 
                      className="text-askit-red hover:underline"
                    >
                      {userName}
                    </Link>
                    {' • '}
                    {ans.createdAt?.toDate 
                      ? new Date(ans.createdAt.toDate()).toLocaleDateString()
                      : ans.createdAt 
                      ? new Date(ans.createdAt).toLocaleDateString()
                      : 'N/A'}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Answer Form */}
      {currentUser ? (
        <form onSubmit={handleSubmitAnswer} className="bg-white rounded-lg shadow-md p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Your Answer</h2>
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            className="w-full p-3 border rounded-lg mb-4 min-h-[120px] sm:min-h-[150px] text-sm sm:text-base"
            placeholder="Write your answer here..."
          />
          <button
            type="submit"
            className="w-full sm:w-auto bg-askit-red text-white px-6 py-2.5 rounded-lg hover:bg-red-600 transition text-sm sm:text-base font-medium"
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