import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Brain, ArrowRight, ArrowLeft, RotateCcw, Sparkles, HeartHandshake, Info } from 'lucide-react';
import { QUIZ_QUESTIONS, QUIZ_RESULTS } from '@/features/services/data/quiz';
import { ROUTES } from '@/constants/routes';

export default function MentalWellnessPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [started, setStarted] = useState(false);

  const total = QUIZ_QUESTIONS.length;
  const current = QUIZ_QUESTIONS[step];
  const score = answers.reduce((sum, a) => sum + a.score, 0);
  const result = QUIZ_RESULTS.find((r) => score >= r.min && score <= r.max);
  const progress = started ? (step / total) * 100 : 0;

  const start = () => { setStarted(true); setStep(0); setAnswers([]); };

  const answer = (option) => {
    setAnswers((a) => [...a.slice(0, step), option]);
    if (step + 1 < total) setStep(step + 1);
    else setStep(total);
  };

  return (
    <div className="container-app py-10">
      <div className="mx-auto max-w-2xl">
        {!started ? (
          <div className="rounded-3xl bg-navy-900 p-8 text-center sm:p-14">
            <span className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-primary-600/20 text-primary-400">
              <Brain className="h-9 w-9" />
            </span>
            <h1 className="mb-4 text-3xl font-extrabold text-white sm:text-4xl">Check in with yourself.</h1>
            <p className="mx-auto mb-8 max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
              Take a quick mental wellness quiz. Explore your emotions and begin your wellness journey — five gentle questions, about two minutes.
            </p>
            <button
              onClick={start}
              className="inline-flex h-13 items-center gap-2 rounded-xl bg-primary-600 px-8 py-3.5 text-sm font-bold text-white transition hover:bg-primary-700"
            >
              <Sparkles className="h-4 w-4" /> Begin Now <ArrowRight className="h-4 w-4" />
            </button>
            <p className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-500">
              <Info className="h-3.5 w-3.5" /> This is a self-reflection tool, not a medical diagnosis.
            </p>
          </div>
        ) : step < total ? (
          <div>
            <div className="mb-8">
              <div className="mb-2 flex items-center justify-between text-xs font-semibold text-subtle">
                <span>Question {step + 1} of {total}</span>
                <button onClick={() => setStarted(false)} className="flex items-center gap-1 text-subtle hover:text-error-500">
                  <RotateCcw className="h-3 w-3" /> Restart
                </button>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                <div className="h-full rounded-full bg-primary-600 transition-all duration-300" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <h2 className="mb-8 text-2xl font-extrabold leading-snug text-navy-900">{current.question}</h2>
            <div className="space-y-3">
              {current.options.map((option) => (
                <button
                  key={option.label}
                  onClick={() => answer(option)}
                  className="flex w-full items-center justify-between rounded-2xl border border-hairline bg-white p-5 text-left text-sm font-medium text-body shadow-card transition hover:border-primary-600 hover:bg-primary-50/40"
                >
                  {option.label}
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-300" />
                </button>
              ))}
            </div>

            {step > 0 && (
              <button onClick={() => setStep(step - 1)} className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-subtle hover:text-primary-600">
                <ArrowLeft className="h-4 w-4" /> Previous question
              </button>
            )}
          </div>
        ) : (
          <div className="rounded-3xl border border-hairline bg-white p-8 text-center shadow-card sm:p-12">
            <span className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-success-50 text-success-500">
              <HeartHandshake className="h-9 w-9" />
            </span>
            <h2 className="mb-3 text-2xl font-extrabold text-navy-900 sm:text-3xl">{result.title}</h2>
            <p className="mx-auto mb-8 max-w-md text-sm leading-relaxed text-subtle sm:text-base">{result.message}</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to={ROUTES.service('therapy')}
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary-600 px-7 text-sm font-bold text-white transition hover:bg-primary-700"
              >
                <HeartHandshake className="h-4 w-4" /> Explore Therapy
              </Link>
              <button
                onClick={() => setStarted(false)}
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-hairline px-7 text-sm font-bold text-body transition hover:border-primary-600 hover:text-primary-600"
              >
                <RotateCcw className="h-4 w-4" /> Retake Quiz
              </button>
            </div>
            <p className="mt-8 text-xs text-slate-400">
              This quiz is an informational self-check, not a diagnosis. If you're in distress, please reach out to a mental health professional or a local helpline.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
