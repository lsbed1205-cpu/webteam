import { useState } from "react";
import "./App.css";

function QuestionBox({ question }) {
  return (
    <div className="question-box">
      <p>☀ {question}</p>
    </div>
  );
}

function AnswerInput({ index, userAnswers, setUserAnswers }) {
  const handleChange = (e) => {
    const newAnswers = [...userAnswers];
    newAnswers[index] = e.target.value;
    setUserAnswers(newAnswers);
  };

  return (
    <div className="answer-box">
      <span>답변: </span>
      <input
        type="text"
        value={userAnswers[index]}
        onChange={handleChange}
      />
    </div>
  );
}

function ResultBox({ result }) {
  return <div className="result-box">{result}</div>;
}

function App() {
  const questions = [
    "오늘은 무슨 요일인가요?",
    "지금은 어떤 계절에 속하나요?",
    "오늘 아침에는 무엇을 드셨나요?",
    "일어나서 제일 먼저 한 일은 무엇인가요?"
  ];

  const answers = ["월요일", "봄", "밥", "세수"];

  const [userAnswers, setUserAnswers] = useState(["", "", "", ""]);
  const [result, setResult] = useState("");

  const checkAnswer = () => {
    let isCorrect = true;

    for (let i = 0; i < answers.length; i++) {
      if (userAnswers[i].trim() !== answers[i]) {
        isCorrect = false;
        break;
      }
    }

    if (isCorrect) {
      setResult("정답입니다");
    } else {
      setResult("다시 입력하세요");
    }
  };

  return (
    <div className="container">
      <h1>오늘의 기억 확인하기</h1>

      {questions.map((question, index) => (
        <div className="question-area" key={index}>
          <QuestionBox question={question} />
          <AnswerInput
            index={index}
            userAnswers={userAnswers}
            setUserAnswers={setUserAnswers}
          />
        </div>
      ))}

      <button onClick={checkAnswer}>결과 확인</button>

      <ResultBox result={result} />
    </div>
  );
}

export default App;