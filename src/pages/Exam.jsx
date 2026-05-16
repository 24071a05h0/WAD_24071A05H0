import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Pages.css';

const questions = [
  {
    id: 1,
    text: "Which property is used to change the background color of an element?",
    options: ["color", "bg-color", "background-color", "element-bg"],
    correct: "background-color"
  },
  {
    id: 2,
    text: "What does the 'flex-direction' property do in CSS?",
    options: ["Changes text size", "Sets the alignment of flex items", "Specifies the direction of the flex container", "Adds a border to elements"],
    correct: "Specifies the direction of the flex container"
  }
];

const Exam = () => {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const navigate = useNavigate();

  const handleSelect = (opt) => {
    setAnswers({ ...answers, [questions[current].id]: opt });
  };

  const handleNext = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      let score = 0;
      questions.forEach(q => {
        if (answers[q.id] === q.correct) score++;
      });
      navigate('/result', { state: { score, total: questions.length } });
    }
  };

  return (
    <div className="container page-content">
      <div className="exam-box beautiful-card">
        <div className="exam-meta-bar">
          <span>Question {current + 1} / {questions.length}</span>
          <span>ID: 24071a05h0</span>
        </div>

        <h3 className="question-text-big">{questions[current].text}</h3>
        
        <div className="option-list">
          {questions[current].options.map((opt, i) => (
            <div 
              key={i} 
              className={`option-v2 ${answers[questions[current].id] === opt ? 'active' : ''}`}
              onClick={() => handleSelect(opt)}
            >
              <span className="option-bullet-v2">{String.fromCharCode(65 + i)}</span>
              <span>{opt}</span>
            </div>
          ))}
        </div>

        <div className="exam-actions">
          <button className="btn btn-primary" onClick={handleNext} disabled={!answers[questions[current].id]}>
            {current === questions.length - 1 ? 'Complete Assessment' : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Exam;
