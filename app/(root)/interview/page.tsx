import React, { useState, useEffect } from 'react';
import { RotateCcw, LogOut, Mic, MicOff } from 'lucide-react';

import { useApp } from '../../context/AppContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export const InterviewPage: React.FC = () => {
  const { currentInterview, user, setCurrentPage, setCurrentInterview } = useApp();
  const [isRecording, setIsRecording] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [userResponse, setUserResponse] = useState('');
  const [questionIndex, setQuestionIndex] = useState(0);

  const questions = [
    "Tell me about yourself and your experience.",
    "What interests you about this position?",
    "Describe a challenging project you've worked on.",
    "How do you handle working under pressure?",
    "Where do you see yourself in 5 years?"
  ];

  useEffect(() => {
    if (questions[questionIndex]) {
      setCurrentQuestion(questions[questionIndex]);
    }
  }, [questionIndex]);

  const handleNextQuestion = () => {
    if (questionIndex < questions.length - 1) {
      setQuestionIndex(questionIndex + 1);
      setUserResponse('');
    } else {
      // Interview complete, go to feedback
      setCurrentPage('feedback');
    }
  };

  const handleLeaveInterview = () => {
    setCurrentInterview(null);
    setCurrentPage('dashboard');
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
  };

  if (!currentInterview || !user) return null;

  return (
    <div className="min-h-screen bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <h1 className="text-2xl font-bold text-white">{currentInterview.jobTitle}</h1>
            <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">
              {currentInterview.category} Interview
            </span>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-gray-400">Question {questionIndex + 1} of {questions.length}</span>
          </div>
        </div>

        {/* Main Interview Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* AI Interviewer */}
          <Card className="h-96 flex flex-col items-center justify-center" glow>
            <div className="relative mb-6">
              <div className="w-32 h-32 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full"></div>
                  </div>
                </div>
              </div>
              {isRecording && (
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full animate-pulse flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
              )}
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">AI Interviewer</h3>
            <p className="text-gray-400 text-center">Listening and analyzing your responses</p>
          </Card>

          {/* Candidate Profile */}
          <Card className="h-96 flex flex-col items-center justify-center">
            <img
              src={user.profilePicture || `https://images.pexels.com/photos/3771837/pexels-photo-3771837.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop`}
              alt={user.fullName}
              className="w-32 h-32 rounded-full object-cover mb-6 border-4 border-purple-500/50"
            />
            <h3 className="text-xl font-semibold text-white mb-2">{user.fullName} (You)</h3>
            <p className="text-gray-400">Candidate</p>
          </Card>
        </div>

        {/* Question and Controls */}
        <div className="space-y-6">
          <Card glow>
            <h3 className="text-lg font-semibold text-white mb-4">Current Question:</h3>
            <p className="text-xl text-gray-300 leading-relaxed">{currentQuestion}</p>
          </Card>

          {/* Recording Controls */}
          <div className="flex items-center justify-center space-x-4">
            <Button
              variant="secondary"
              icon={RotateCcw}
              onClick={() => setCurrentQuestion(questions[questionIndex])}
              size="lg"
            >
              Repeat
            </Button>
            
            <Button
              variant={isRecording ? "danger" : "primary"}
              icon={isRecording ? MicOff : Mic}
              onClick={toggleRecording}
              size="lg"
              className="min-w-[150px]"
            >
              {isRecording ? 'Stop Recording' : 'Start Recording'}
            </Button>

            <Button
              variant="ghost"
              icon={LogOut}
              onClick={handleLeaveInterview}
              size="lg"
            >
              Leave Interview
            </Button>
          </div>

          {/* Response Area */}
          <Card>
            <h4 className="text-white font-medium mb-3">Your Response (Optional - for practice):</h4>
            <textarea
              value={userResponse}
              onChange={(e) => setUserResponse(e.target.value)}
              placeholder="Type your response here..."
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-200 resize-none"
              rows={4}
            />
            <div className="mt-4 flex justify-end">
              <Button onClick={handleNextQuestion}>
                {questionIndex < questions.length - 1 ? 'Next Question' : 'Finish Interview'}
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};