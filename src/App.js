import { useState } from "react";
const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];

export default function App() {
  const [step, setStep] = useState(1);

  function handlePrevious() {
    if (step > 1) setStep((curr) => curr - 1);
  }

  function handleNext() {
    if (step < 3) setStep((curr) => curr + 1);
  }

  const [modalIsOpen, setModalIsOpen] = useState(true);

  return (
    <>
      <button className="close" onClick={() => setModalIsOpen((curr) => !curr)}>
        &times;
      </button>
      {modalIsOpen && (
        <div className="steps">
          <div className="numbers">
            <div className={step >= 1 ? "active" : ""}> 1 </div>
            <div className={step >= 2 ? "active" : ""}> 2 </div>
            <div className={step >= 3 ? "active" : ""}> 3 </div>
          </div>

          <StepMessage step={step}> {messages[step - 1]}</StepMessage>
          <div className="buttons">
            <Button
              onClick={handlePrevious}
              backGroundColor={"#7950f2"}
              color={"#fff"}
            >
              👈 previous
            </Button>
            <Button
              onClick={handleNext}
              backGroundColor={"#7950f2"}
              color={"#fff"}
            >
              next 👉{" "}
            </Button>
          </div>
        </div>
      )}
    </>
  );
}

function StepMessage({ step, children }) {
  return (
    <div className="message">
      <h3> Step: {step} </h3>
      {children}
    </div>
  );
}
function Button({ onClick, backGroundColor, color, text, emoji, children }) {
  return (
    <button
      onClick={onClick}
      style={{ backgroundColor: backGroundColor, color: color }}
    >
      <span>{children}</span>
    </button>
  );
}
