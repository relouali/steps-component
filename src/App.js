import { useState } from "react";
const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];

export default function App() {
  const [step, setStep] = useState(1);

  function handlePrevious() {
    if (step > 1) setStep(step - 1);
  }

  function handleNext() {
    if (step < 3) setStep(step + 1);
  }

  const [modalIsOpen, setModalIsOpen] = useState(true);

  return (
    <>
      <button className="close" onClick={() => setModalIsOpen(!modalIsOpen)}>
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

function Profile({ user, isLoading }: Props) 
{  // 1. Whole component changes: early return  if (isLoading) return <Spinner />;  if (!user) return <p>User not found</p>;  return (    <div>      <h1>{user.name}</h1>      {/* 2. A or B: ternary */}      {user.isOnline ? <span>Online</span> : <span>Offline</span>}      {/* 3. A or nothing: && */}      {user.isAdmin && <AdminBadge />}    </div>  );}