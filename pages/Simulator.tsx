
import React, { useState, useEffect, useCallback } from 'react';
import { 
  BrainCircuit, 
  Timer, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight, 
  RotateCcw,
  BookOpen,
  Trophy,
  Loader2
} from 'lucide-react';
import { Question } from '../types';
import { generatePracticeQuestions } from '../services/geminiService';

const Simulator: React.FC = () => {
  const [step, setStep] = useState<'setup' | 'loading' | 'testing' | 'results'>('setup');
  const [subject, setSubject] = useState('');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [timer, setTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  const subjects = [
    { id: 'math', name: 'General Mathematics', icon: '➗' },
    { id: 'english', name: 'English Communication', icon: '📝' },
    { id: 'science', name: 'General Science', icon: '🧪' },
    { id: 'logic', name: 'Logical Reasoning', icon: '💡' }
  ];

  useEffect(() => {
    let interval: any;
    if (isTimerRunning) {
      interval = setInterval(() => setTimer(t => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const startTest = async (selectedSubject: string) => {
    setSubject(selectedSubject);
    setStep('loading');
    
    try {
      const generated = await generatePracticeQuestions(selectedSubject);
      setQuestions(generated);
      setStep('testing');
      setTimer(0);
      setIsTimerRunning(true);
      setCurrentIndex(0);
      setUserAnswers({});
    } catch (error) {
      console.error(error);
      setStep('setup');
      alert("Failed to load questions. Please check your API key.");
    }
  };

  const handleAnswer = (optionIndex: number) => {
    setUserAnswers(prev => ({
      ...prev,
      [questions[currentIndex].id || currentIndex]: optionIndex
    }));
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      finishTest();
    }
  };

  const finishTest = () => {
    setIsTimerRunning(false);
    setStep('results');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach((q, idx) => {
      if (userAnswers[q.id || idx] === q.correctAnswer) {
        correct++;
      }
    });
    return {
      correct,
      total: questions.length,
      percentage: Math.round((correct / questions.length) * 100)
    };
  };

  if (step === 'setup') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-emerald-50 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
            <BrainCircuit size={32} />
          </div>
          <h1 className="text-3xl font-poppins font-bold text-indigo-900 mb-4">E-Test Simulator</h1>
          <p className="text-gray-600">Select a subject to begin your practice session. Questions are AI-generated based on standard freshman curriculum.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {subjects.map((sub) => (
            <button
              key={sub.id}
              onClick={() => startTest(sub.name)}
              className="bg-white p-6 rounded-2xl border border-gray-200 hover:border-primary hover:shadow-lg transition-all text-left flex items-center group"
            >
              <div className="w-14 h-14 rounded-xl bg-gray-50 flex items-center justify-center text-2xl group-hover:bg-emerald-50 transition-colors mr-6">
                {sub.icon}
              </div>
              <div className="flex-grow">
                <h3 className="font-bold text-indigo-900 text-lg">{sub.name}</h3>
                <p className="text-gray-500 text-sm">5 Practice Questions</p>
              </div>
              <ChevronRight size={20} className="text-gray-300 group-hover:text-primary" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (step === 'loading') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-primary mb-6" size={48} />
        <h2 className="text-2xl font-bold text-indigo-900">Generating Questions...</h2>
        <p className="text-gray-500 mt-2">Using AI to craft specialized questions for {subject}</p>
      </div>
    );
  }

  if (step === 'testing') {
    const q = questions[currentIndex];
    const isAnswered = userAnswers[q.id || currentIndex] !== undefined;

    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <span className="text-xs font-bold text-primary uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full">Question {currentIndex + 1} of {questions.length}</span>
            <h2 className="text-xl font-bold text-indigo-900 mt-2">{subject}</h2>
          </div>
          <div className="flex items-center text-gray-500 bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
            <Timer size={18} className="mr-2 text-primary" />
            <span className="font-mono text-lg">{formatTime(timer)}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-100 h-2 rounded-full mb-12 overflow-hidden">
          <div 
            className="bg-primary h-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          ></div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-xl shadow-emerald-50 border border-gray-50 mb-8">
          <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-8 leading-relaxed">
            {q.text}
          </h3>
          <div className="space-y-4">
            {q.options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                className={`w-full p-5 rounded-2xl text-left border-2 transition-all flex items-center group ${
                  userAnswers[q.id || currentIndex] === idx
                  ? 'border-primary bg-emerald-50/50'
                  : 'border-gray-100 hover:border-emerald-200 bg-gray-50'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold mr-4 transition-colors ${
                  userAnswers[q.id || currentIndex] === idx
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-400 group-hover:text-primary'
                }`}>
                  {String.fromCharCode(65 + idx)}
                </div>
                <span className={`text-lg ${userAnswers[q.id || currentIndex] === idx ? 'text-indigo-900 font-bold' : 'text-gray-700'}`}>
                  {opt}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={nextQuestion}
            disabled={!isAnswered}
            className={`flex items-center px-10 py-4 rounded-full font-bold transition-all ${
              isAnswered 
              ? 'bg-primary text-white hover:opacity-90 shadow-lg shadow-emerald-100' 
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            {currentIndex === questions.length - 1 ? 'Finish Test' : 'Next Question'}
            <ChevronRight size={20} className="ml-2" />
          </button>
        </div>
      </div>
    );
  }

  if (step === 'results') {
    const score = calculateScore();
    return (
      <div className="max-w-3xl mx-auto px-4 py-16">
        <div className="bg-white p-12 rounded-[3rem] shadow-2xl text-center relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-2 bg-primary"></div>
          
          <div className="w-24 h-24 bg-yellow-50 text-yellow-500 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce shadow-inner border border-yellow-100">
            <Trophy size={48} />
          </div>
          
          <h2 className="text-3xl font-poppins font-bold text-indigo-900 mb-2">Simulation Complete!</h2>
          <p className="text-gray-500 mb-10">You've successfully finished the {subject} test.</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
              <div className="text-3xl font-bold text-primary">{score.percentage}%</div>
              <div className="text-xs text-emerald-600 font-bold uppercase tracking-wider mt-1">Score</div>
            </div>
            <div className="bg-green-50 p-6 rounded-2xl border border-green-100">
              <div className="text-3xl font-bold text-green-600">{score.correct}/{score.total}</div>
              <div className="text-xs text-green-600 font-bold uppercase tracking-wider mt-1">Correct</div>
            </div>
            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
              <div className="text-3xl font-bold text-blue-600">{formatTime(timer)}</div>
              <div className="text-xs text-blue-600 font-bold uppercase tracking-wider mt-1">Time</div>
            </div>
            <div className="bg-purple-50 p-6 rounded-2xl border border-purple-100">
              <div className="text-3xl font-bold text-purple-600">{Math.round(timer/questions.length)}s</div>
              <div className="text-xs text-purple-600 font-bold uppercase tracking-wider mt-1">Per Q.</div>
            </div>
          </div>

          <div className="text-left space-y-6 mb-12">
            <h3 className="font-bold text-indigo-900 flex items-center border-b border-gray-100 pb-2"><BookOpen size={20} className="mr-2 text-primary" /> Detailed Review</h3>
            {questions.map((q, idx) => {
              const isCorrect = userAnswers[q.id || idx] === q.correctAnswer;
              return (
                <div key={idx} className={`p-6 rounded-2xl border-l-4 ${isCorrect ? 'border-green-500 bg-green-50/30' : 'border-red-500 bg-red-50/30'}`}>
                   <p className="font-semibold text-gray-800 mb-2">{idx + 1}. {q.text}</p>
                   <p className="text-sm mb-2">
                     Your answer: <span className={isCorrect ? 'text-green-600 font-bold' : 'text-red-600 font-bold'}>{q.options[userAnswers[q.id || idx]]}</span>
                   </p>
                   {!isCorrect && (
                     <p className="text-sm text-gray-600 mb-2">
                       Correct answer: <span className="text-green-600 font-bold">{q.options[q.correctAnswer]}</span>
                     </p>
                   )}
                   <div className="mt-4 text-sm text-gray-500 bg-white/50 p-4 rounded-xl italic border border-gray-100 shadow-inner">
                     <span className="font-bold block mb-1 text-gray-700">AI Explanation:</span>
                     {q.explanation}
                   </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setStep('setup')}
              className="flex items-center justify-center bg-primary text-white px-8 py-4 rounded-full font-bold hover:opacity-90 transition-all shadow-xl shadow-emerald-900/10"
            >
              <RotateCcw size={20} className="mr-2" /> Try Another Subject
            </button>
            <button
              onClick={() => startTest(subject)}
              className="flex items-center justify-center border border-emerald-200 text-primary px-8 py-4 rounded-full font-bold hover:bg-emerald-50 transition-all"
            >
              Retake Same Test
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default Simulator;
