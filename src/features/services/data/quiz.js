export const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: 'How has your mood been over the past week?',
    options: [
      { label: 'Mostly good and steady', score: 0 },
      { label: 'Some ups and downs', score: 1 },
      { label: 'More low than usual', score: 2 },
      { label: 'Struggling most days', score: 3 },
    ],
  },
  {
    id: 2,
    question: 'How well have you been sleeping lately?',
    options: [
      { label: 'Sleeping well and refreshed', score: 0 },
      { label: 'A little restless some nights', score: 1 },
      { label: 'Often finding it hard to sleep', score: 2 },
      { label: 'Barely sleeping properly', score: 3 },
    ],
  },
  {
    id: 3,
    question: 'How often do you feel stressed or overwhelmed?',
    options: [
      { label: 'Rarely', score: 0 },
      { label: 'Occasionally', score: 1 },
      { label: 'Fairly often', score: 2 },
      { label: 'Almost every day', score: 3 },
    ],
  },
  {
    id: 4,
    question: 'How connected do you feel to people around you?',
    options: [
      { label: 'Well connected and supported', score: 0 },
      { label: 'Somewhat connected', score: 1 },
      { label: 'A bit isolated lately', score: 2 },
      { label: 'Quite alone', score: 3 },
    ],
  },
  {
    id: 5,
    question: 'How much energy do you have for things you enjoy?',
    options: [
      { label: 'Plenty of energy', score: 0 },
      { label: 'Enough, most days', score: 1 },
      { label: 'Less than I used to', score: 2 },
      { label: 'Very little these days', score: 3 },
    ],
  },
];

export const QUIZ_RESULTS = [
  {
    min: 0,
    max: 3,
    title: 'Balanced and steady',
    message: 'Your responses suggest a healthy emotional balance right now. Keep nurturing the habits that work for you — sleep, movement and connection.',
  },
  {
    min: 4,
    max: 7,
    title: 'Manageable, but worth attention',
    message: 'You may be carrying a bit more than usual. Small changes like a consistent sleep routine, a daily walk, or talking to someone you trust can help.',
  },
  {
    min: 8,
    max: 11,
    title: 'Time for some support',
    message: 'Your responses suggest you could benefit from support. A confidential conversation with a therapist can help you work through things — our Therapy service can connect you with licensed professionals.',
  },
  {
    min: 12,
    max: 15,
    title: 'Please reach out',
    message: 'Your responses suggest you are going through a difficult time. Please consider talking to a mental health professional soon. Our Therapy and Doctor Consultation services can connect you with help, or reach out to a local helpline today.',
  },
];
