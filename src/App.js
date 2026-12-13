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
          <p className="message">
            {step}: {messages[step - 1]};
          </p>
          <div className="buttons">
            <button
              onClick={handlePrevious}
              style={{ backgroundColor: "#7950f2", color: "#fff" }}
            >
              previous
            </button>
            <button
              onClick={handleNext}
              style={{ backgroundColor: "#7950f2", color: "#fff" }}
            >
              next
            </button>
          </div>
        </div>
      )}
    </>
  );
}
